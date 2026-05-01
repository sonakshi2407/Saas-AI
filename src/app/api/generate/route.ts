import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: Request) {
    try {
        const supabase = await createServerSupabaseClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { prompt } = await request.json();
        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }

        const txResult = await db.$transaction(async (tx: typeof db) => {
            const dbUser = await tx.user.findUnique({
                where: { email: user.email },
                select: { id: true, credits: true },
            });

            if (!dbUser) throw new Error("USER_NOT_FOUND");
            if (dbUser.credits <= 0) throw new Error("INSUFFICIENT_CREDITS");

            const updatedUser = await tx.user.update({
                where: { id: dbUser.id },
                data: { credits: dbUser.credits - 1 },
            });

            const usage = await tx.apiUsage.findFirst({
                where: { userId: dbUser.id },
            });

            if (usage) {
                await tx.apiUsage.update({
                    where: { id: usage.id },
                    data: { count: usage.count + 1 },
                });
            } else {
                await tx.apiUsage.create({
                    data: { userId: dbUser.id, count: 1 },
                });
            }

            return { updatedUser, userId: dbUser.id };
        });

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const aiResult = await model.generateContent(prompt);
        const responseText = await aiResult.response.text();

        await db.generation.create({
            data: {
                userId: txResult.userId,
                prompt,
                result: responseText,
            },
        });

        return NextResponse.json({
            text: responseText,
            remainingCredits: txResult.updatedUser.credits,
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";

        if (message === "USER_NOT_FOUND") {
            return NextResponse.json({ error: "User profile not found." }, { status: 404 });
        }
        if (message === "INSUFFICIENT_CREDITS") {
            return NextResponse.json(
                { error: "Credits exhausted. Please upgrade.", code: "NO_CREDITS" },
                { status: 403 }
            );
        }

        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

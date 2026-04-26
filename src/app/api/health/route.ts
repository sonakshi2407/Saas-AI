import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";

export async function GET() {
    const status: Record<string, unknown> = {
        supabase: "unknown",
        prisma: "unknown",
        env: {
            url: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
            key: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
            db: !!process.env.DATABASE_URL,
        },
    };

    try {
        const supabase = await createServerSupabaseClient();
        const { error } = await supabase.auth.getSession();
        if (error) throw error;
        status.supabase = "ok";
    } catch (e: unknown) {
        status.supabase = `error: ${e instanceof Error ? e.message : "unknown"}`;
    }

    try {
        await db.user.count();
        status.prisma = "ok";
    } catch (e: unknown) {
        status.prisma = `error: ${e instanceof Error ? e.message : "unknown"}`;
    }

    return NextResponse.json(status);
}

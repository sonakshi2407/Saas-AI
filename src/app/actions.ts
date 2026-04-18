"use server";

import { db } from "@/lib/db";
import { createServerSupabaseClient } from "@/lib/supabaseServer";

/**
 * Get the current user from the database.
 * First gets the authenticated user from Supabase, then finds them in Prisma.
 */
export async function getUser() {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    return await db.user.findUnique({
        where: { email: user.email },
        include: {
            usages: true,
            generations: {
                orderBy: { createdAt: "desc" }
            }
        }
    });
}

/**
 * Create a user record in Prisma if it doesn't already exist.
 * Uses 10 as default credits.
 */
export async function createUserIfNotExists(email: string, id: string) {
    const existingUser = await db.user.findUnique({
        where: { email }
    });

    if (existingUser) return existingUser;

    return await db.user.create({
        data: {
            id,
            email,
            credits: 10
        }
    });
}

/**
 * Increment the API usage count for the current user.
 * If no usage record exists, create one with count 1.
 */
export async function incrementUsage() {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    const existingUsage = await db.apiUsage.findFirst({
        where: { userId: user.id }
    });

    if (existingUsage) {
        return await db.apiUsage.update({
            where: { id: existingUsage.id },
            data: { count: existingUsage.count + 1 }
        });
    } else {
        return await db.apiUsage.create({
            data: {
                userId: user.id,
                count: 1
            }
        });
    }
}

/**
 * Update the user's credits.
 */
export async function updateCredits(newCredits: number) {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    return await db.user.update({
        where: { id: user.id },
        data: { credits: newCredits }
    });
}

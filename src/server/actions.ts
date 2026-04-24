"use server";

import { db } from "@/lib/db";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { DbUser } from "@/types";

export async function getUser(): Promise<DbUser | null> {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    return db.user.findUnique({
        where: { email: user.email },
        include: {
            usages: true,
            generations: { orderBy: { createdAt: "desc" } },
        },
    });
}

export async function updateCredits(newCredits: number) {
    const user = await getUser();
    if (!user) throw new Error("Unauthorized");

    return db.user.update({
        where: { id: user.id },
        data: { credits: newCredits },
    });
}

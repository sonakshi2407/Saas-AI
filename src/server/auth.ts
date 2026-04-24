import { createServerSupabaseClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";

export async function getSupabaseUser() {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
}

export async function ensureUserInDatabase(supabaseUser: {
    id: string;
    email?: string;
}) {
    const email = supabaseUser.email;
    if (!email) throw new Error("User email is required");

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) return existing;

    return db.user.create({
        data: { id: supabaseUser.id, email, credits: 10 },
    });
}

export async function signOut() {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
}

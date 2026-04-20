import { createServerSupabaseClient } from "./supabaseServer";
import { db } from "./db";

/**
 * Get the current authenticated user from Supabase.
 * Returns null if not authenticated.
 */
export async function getSupabaseUser() {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
}

/**
 * Ensure a Prisma User record exists for the given Supabase user.
 * On first login, auto-creates a record with 10 credits.
 * Returns the Prisma user record.
 */
export async function ensureUserInDatabase(supabaseUser: {
    id: string;
    email?: string;
}) {
    const email = supabaseUser.email;
    if (!email) throw new Error("User email is required");

    let user = await db.user.findUnique({ where: { email } });

    if (!user) {
        user = await db.user.create({
            data: {
                id: supabaseUser.id,
                email,
                credits: 10,
            },
        });
    }

    return user;
}

/**
 * Sign out the current user.
 */
export async function signOut() {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
}

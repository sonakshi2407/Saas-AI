import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ensureUserInDatabase } from "@/server/auth";
import { NextResponse } from "next/server";

export async function POST() {
    try {
        const supabase = await createServerSupabaseClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
        }

        const dbUser = await ensureUserInDatabase(user);
        return NextResponse.json({ user: dbUser });
    } catch {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

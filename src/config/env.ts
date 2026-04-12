import { z } from "zod";

const serverSchema = z.object({
    DATABASE_URL: z.string().url(),
    GEMINI_API_KEY: z.string().min(1),
    NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
});

const clientSchema = z.object({
    NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
});

export type ServerEnv = z.infer<typeof serverSchema>;
export type ClientEnv = z.infer<typeof clientSchema>;

function getServerEnv(): ServerEnv {
    const parsed = serverSchema.safeParse(process.env);
    if (!parsed.success) {
        throw new Error(
            `Missing server environment variables:\n${parsed.error.issues.map((i) => `  ${i.path}: ${i.message}`).join("\n")}`
        );
    }
    return parsed.data;
}

function getClientEnv(): ClientEnv {
    return {
        NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL!,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    };
}

export const serverEnv = getServerEnv();
export const clientEnv = getClientEnv();

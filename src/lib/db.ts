import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const adapter = new PrismaPg(pool);

export const db =
    globalForPrisma.prisma ??
    new (PrismaClient as unknown as new (opts: { adapter: PrismaPg }) => PrismaClient)({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

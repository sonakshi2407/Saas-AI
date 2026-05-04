import { PrismaClient } from "./src/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

async function testPrisma() {
    console.log('Testing Prisma Connection...');
    const connectionString = process.env.DATABASE_URL!;
    console.log('DATABASE_URL:', connectionString.split('@')[1]); // Log only host for safety

    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    const prisma = new (PrismaClient as any)({ adapter });

    try {
        const userCount = await prisma.user.count();
        console.log('Prisma Connection Successful. User count:', userCount);
    } catch (error: any) {
        console.error('Prisma Connection Error:', error.message);
    } finally {
        await pool.end();
    }
}

testPrisma();

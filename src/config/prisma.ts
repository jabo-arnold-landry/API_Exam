import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

if (existsSync(".env")) {
  loadEnvFile();
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

export const prismaInstance = new PrismaClient({ adapter });

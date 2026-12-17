import { loadEnvFile } from "node:process";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
loadEnvFile();
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

export const prismaInstance = new PrismaClient({ adapter });

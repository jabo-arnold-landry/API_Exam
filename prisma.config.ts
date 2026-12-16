import { defineConfig } from "prisma/config";
import { loadEnvFile } from "node:process";
loadEnvFile();
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/schema.prisma" },
  datasource: process.env.DATABASE_URL,
});

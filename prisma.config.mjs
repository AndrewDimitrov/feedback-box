import { defineConfig } from "prisma/config";

// Prisma doesn't read env files itself; reuse Next's .env.local when present.
try {
  process.loadEnvFile(".env.local");
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // Not env(): `prisma generate` must work without a database URL (e.g. on install).
  datasource: { url: process.env.DATABASE_URL ?? "" },
});

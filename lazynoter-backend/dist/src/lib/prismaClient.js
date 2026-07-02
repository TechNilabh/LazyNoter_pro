"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("../../generated/prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
// ---------------------------------------------------------------------------
// Prisma 7 — Uses @prisma/adapter-pg for direct TCP connection.
// DIRECT_DATABASE_URL: postgresql:// connection string to the local Postgres.
// DATABASE_URL (prisma+postgres://) is still used by the Prisma CLI for migrations.
// ---------------------------------------------------------------------------
const DIRECT_DATABASE_URL = process.env.DIRECT_DATABASE_URL;
if (!DIRECT_DATABASE_URL) {
    throw new Error("[Prisma] FATAL: DIRECT_DATABASE_URL is not set. " +
        "Add it to your .env file pointing to your PostgreSQL instance " +
        "(e.g., postgresql://postgres:postgres@localhost:51214/template1).");
}
function createPrismaClient() {
    const adapter = new adapter_pg_1.PrismaPg({ connectionString: DIRECT_DATABASE_URL });
    return new client_1.PrismaClient({
        adapter,
        log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
}
const prisma = global.__prisma ?? createPrismaClient();
if (process.env.NODE_ENV !== "production") {
    global.__prisma = prisma;
}
exports.default = prisma;
//# sourceMappingURL=prismaClient.js.map
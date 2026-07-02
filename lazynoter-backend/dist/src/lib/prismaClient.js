"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("../../generated/prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const DATABASE_URL = process.env.DATABASE_URL;
const DIRECT_DATABASE_URL = process.env.DIRECT_DATABASE_URL;
const NODE_ENV = process.env.NODE_ENV ?? "development";
if (NODE_ENV !== "production" && !DIRECT_DATABASE_URL) {
    throw new Error("[Prisma] FATAL: DIRECT_DATABASE_URL is not set. " +
        "Add it to your .env file pointing to your PostgreSQL instance " +
        "(e.g., postgresql://postgres:postgres@localhost:51214/template1).");
}
if (NODE_ENV === "production" && !DATABASE_URL) {
    throw new Error("[Prisma] FATAL: DATABASE_URL is not set in production.");
}
function createPrismaClient() {
    const connectionString = NODE_ENV === "production" ? DATABASE_URL : DIRECT_DATABASE_URL;
    const adapter = new adapter_pg_1.PrismaPg({ connectionString: connectionString });
    return new client_1.PrismaClient({
        adapter,
        log: NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
}
const prisma = global.__prisma ?? createPrismaClient();
if (NODE_ENV !== "production") {
    global.__prisma = prisma;
}
// Asynchronously verify database connection at startup without blocking or crashing the server thread
prisma.$connect()
    .then(() => {
    console.log("[Prisma] Database connection established successfully.");
})
    .catch((err) => {
    console.warn("[Prisma] Database connection warning (Neon cold-start retry pending):", err.message);
});
exports.default = prisma;
//# sourceMappingURL=prismaClient.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const passport_1 = __importDefault(require("./config/passport"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const rateLimiter_1 = require("./middleware/rateLimiter");
// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------
const PORT = parseInt(process.env.PORT ?? "8080", 10);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN?.trim() ?? "http://localhost:3000";
const NODE_ENV = process.env.NODE_ENV ?? "development";
const app = (0, express_1.default)();
// ============================================================================
// [1] CORE MIDDLEWARE
// ============================================================================
// JSON body parser — increased limit to 10mb for base64 image uploads
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "10mb" }));
// Cookie parser — required for reading HTTP-Only auth_token cookie
app.use((0, cookie_parser_1.default)());
// ============================================================================
// [2] CORS
// ============================================================================
const allowedOrigins = [
    "http://localhost:3000",
    ALLOWED_ORIGIN
].filter(Boolean);
const corsOptions = {
    origin: (origin, callback) => {
        // Allow internal server components, clean checks, or whitelisted domains
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("CORS Security Barrier: Origin unauthorized by configuration rules"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
    optionsSuccessStatus: 200, // Some legacy browsers choke on 204
};
app.use((0, cors_1.default)(corsOptions));
// ============================================================================
// [3] SECURITY HEADERS (manual — no helmet dependency needed)
// ============================================================================
app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    if (NODE_ENV === "production") {
        res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    }
    next();
});
// ============================================================================
// [4] PASSPORT INITIALIZATION (stateless — no session middleware)
// ============================================================================
app.use(passport_1.default.initialize());
// ============================================================================
// [5] ROUTES
// ============================================================================
// Health check — unauthenticated, not rate-limited
app.get("/health", (_req, res) => {
    res.status(200).json({
        status: "ok",
        service: "lazynoter-auth",
        timestamp: new Date().toISOString(),
        environment: NODE_ENV,
    });
});
// Auth routes — apply general rate limiter to the entire /api/v1/auth/* namespace
app.use("/api/v1/auth", rateLimiter_1.authLimiter, auth_routes_1.default);
// ============================================================================
// [6] 404 HANDLER
// ============================================================================
app.use((_req, res) => {
    res.status(404).json({ error: "Route not found." });
});
// ============================================================================
// [7] GLOBAL ERROR HANDLER
// ============================================================================
app.use((err, _req, res, _next) => {
    console.error("[GlobalError]", err.stack ?? err.message);
    // Don't leak internal error details in production
    const message = NODE_ENV === "production"
        ? "An unexpected error occurred. Please try again later."
        : err.message;
    res.status(500).json({ error: message });
});
// ============================================================================
// [8] START SERVER
// ============================================================================
app.listen(PORT, () => {
    console.log("╔═══════════════════════════════════════════════════╗");
    console.log("║         LazyNoter Auth Service — ONLINE           ║");
    console.log("╠═══════════════════════════════════════════════════╣");
    console.log(`║  Port        : ${String(PORT).padEnd(34)} ║`);
    console.log(`║  Environment : ${NODE_ENV.padEnd(34)} ║`);
    console.log(`║  CORS Origin : ${ALLOWED_ORIGIN.padEnd(34)} ║`);
    console.log("╚═══════════════════════════════════════════════════╝");
});
exports.default = app;
//# sourceMappingURL=server.js.map
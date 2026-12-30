import { allowedOrigins, NODE_ENV, oauth, PORT } from "./config/env";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import passport from "./config/passport";
import authRoutes from "./routes/auth.routes";
import { authLimiter } from "./middleware/rateLimiter";

const app = express();

// Render terminates connections before Express. Trust only the nearest hop
// for rate limiting, keeping direct local deployments on the socket address.
if (process.env.RENDER === "true") app.set("trust proxy", 1);

// ============================================================================
// [1] CORE MIDDLEWARE
// ============================================================================

// JSON body parser — increased limit to 10mb for base64 image uploads
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Cookie parser — required for reading HTTP-Only auth_token cookie
app.use(cookieParser());

// ============================================================================
// [2] CORS
// ============================================================================

const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Blocked by CORS: ${origin} is not allowed.`));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
  optionsSuccessStatus: 200,      // Some legacy browsers choke on 204
};

app.use(cors(corsOptions));

// ============================================================================
// [3] SECURITY HEADERS (manual — no helmet dependency needed)
// ============================================================================
app.use((_req: any, res: any, next?: any) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  if (NODE_ENV === "production") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }
  next();
});

// ============================================================================
// [4] PASSPORT INITIALIZATION (stateless — no session middleware)
// ============================================================================
app.use(passport.initialize());

// ============================================================================
// [5] ROUTES
// ============================================================================

// Health check — unauthenticated, not rate-limited
app.get("/health", (_req: any, res: any) => {
  res.status(200).json({
    status: "ok",
    service: "lazynoter-auth",
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
  });
});

// Auth routes — apply general rate limiter to the entire /api/v1/auth/* namespace
app.use("/api/v1/auth", authLimiter, authRoutes);

// ============================================================================
// [6] 404 HANDLER
// ============================================================================
app.use((_req: any, res: any) => {
  res.status(404).json({ error: "Route not found." });
});

// ============================================================================
// [7] GLOBAL ERROR HANDLER
// ============================================================================
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("[GlobalError]", err.stack ?? err.message);

    // Don't leak internal error details in production
    const message =
      NODE_ENV === "production"
        ? "An unexpected error occurred. Please try again later."
        : err.message;

    res.status(500).json({ error: message });
  }
);

// ============================================================================
// [8] START SERVER
// ============================================================================
app.listen(PORT, () => {
  console.log("LazyNoter auth", { NODE_ENV, PORT, allowedOrigins });
  for (const [provider, config] of Object.entries(oauth)) {
    console.log(provider, "callback", config?.callbackURL ?? "disabled");
  }
});

export default app;

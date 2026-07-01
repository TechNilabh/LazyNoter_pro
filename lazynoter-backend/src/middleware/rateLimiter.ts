import rateLimit, { ipKeyGenerator } from "express-rate-limit";

// ---------------------------------------------------------------------------
// authLimiter — General guard for all /api/v1/auth/* routes
// 100 requests per 15-minute window per IP
// ---------------------------------------------------------------------------
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,  // Return RateLimit-* headers
  legacyHeaders: false,   // Disable X-RateLimit-* headers
  message: {
    status: 429,
    error: "Too many requests. Please try again in 15 minutes.",
  },
  skipSuccessfulRequests: false,
});

// ---------------------------------------------------------------------------
// otpLimiter — Strict brute-force guard for OTP endpoints
// 5 requests per 15-minute window per IP
// ---------------------------------------------------------------------------
export const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    error:
      "Too many OTP attempts. For security reasons, please wait 15 minutes before trying again.",
  },
  skipSuccessfulRequests: false,
  // Use official ipKeyGenerator to handle IPv4-mapped IPv6 addresses (::ffff:x.x.x.x)
  keyGenerator: (req) => `${ipKeyGenerator(req.ip ?? "unknown")}:${req.path}`,
});

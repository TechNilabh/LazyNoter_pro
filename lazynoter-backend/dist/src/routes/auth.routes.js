"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const passport_1 = __importDefault(require("../config/passport"));
const otpService_1 = require("../services/otpService");
const jwt_1 = require("../utils/jwt");
const authMiddleware_1 = require("../middleware/authMiddleware");
const rateLimiter_1 = require("../middleware/rateLimiter");
const prismaClient_1 = __importDefault(require("../lib/prismaClient"));
const router = (0, express_1.Router)();
// ---------------------------------------------------------------------------
// Cookie configuration — HTTP-Only, Secure in production
// ---------------------------------------------------------------------------
const FRONTEND_URL = process.env.ALLOWED_ORIGIN?.trim() ?? "http://localhost:3000";
const IS_PRODUCTION = process.env.NODE_ENV === "production";
const cookieOptions = {
    httpOnly: true, // Inaccessible to JavaScript — XSS protection
    secure: IS_PRODUCTION, // HTTPS only in production
    sameSite: (IS_PRODUCTION ? "none" : "lax"),
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    path: "/",
};
// ---------------------------------------------------------------------------
// Helper — Issue JWT and set HTTP-Only cookie
// ---------------------------------------------------------------------------
function issueAuthCookie(res, userId, email, provider) {
    const token = (0, jwt_1.signToken)({ userId, email, provider });
    res.cookie("auth_token", token, cookieOptions);
    return token;
}
// ---------------------------------------------------------------------------
// Simple email format validator (no heavy dependency needed)
// ---------------------------------------------------------------------------
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
// ============================================================================
// [A] EMAIL / OTP FLOW
// ============================================================================
/**
 * POST /api/v1/auth/request-otp
 * Rate limited: otpLimiter (5/15min)
 *
 * Accepts: { email: string }
 * Generates a 6-digit OTP, hashes + stores it, dispatches via email/stdout.
 */
router.post("/request-otp", rateLimiter_1.otpLimiter, async (req, res) => {
    const { email } = req.body;
    if (!email || !isValidEmail(email)) {
        res.status(400).json({ error: "A valid email address is required." });
        return;
    }
    try {
        await (0, otpService_1.createOtpRecord)(email.toLowerCase().trim());
        res.status(200).json({
            message: "Verification code sent. Check your email — it expires in 10 minutes.",
        });
    }
    catch (err) {
        console.error("[RequestOtp] Error:", err);
        // Distinguish email delivery failures from other internal errors
        const isEmailError = err?.message?.includes("Email delivery failed") ||
            err?.message?.includes("SMTP") ||
            err?.message?.includes("unreachable");
        if (isEmailError) {
            res.status(503).json({
                error: "Email service temporarily unavailable. Please try again in a few minutes.",
            });
            return;
        }
        res.status(500).json({ error: "Failed to send verification code. Please try again." });
    }
});
/**
 * POST /api/v1/auth/verify-otp
 * Rate limited: otpLimiter (5/15min)
 *
 * Accepts: { email: string, code: string }
 * Verifies the OTP, creates/updates user, issues JWT in HTTP-Only cookie.
 */
router.post("/verify-otp", rateLimiter_1.otpLimiter, async (req, res) => {
    const { email, code } = req.body;
    if (!email || !isValidEmail(email)) {
        res.status(400).json({ error: "A valid email address is required." });
        return;
    }
    if (!code || !/^\d{6}$/.test(code.trim())) {
        res.status(400).json({ error: "A valid 6-digit verification code is required." });
        return;
    }
    const normalizedEmail = email.toLowerCase().trim();
    try {
        const result = await (0, otpService_1.verifyOtpCode)(normalizedEmail, code.trim());
        if (!result.valid) {
            res.status(400).json({ error: result.reason });
            return;
        }
        // Upsert user — create if first-time, just verify if returning
        const user = await prismaClient_1.default.user.upsert({
            where: { email: normalizedEmail },
            create: {
                email: normalizedEmail,
                provider: "EMAIL",
                isVerified: true,
            },
            update: {
                isVerified: true,
            },
        });
        issueAuthCookie(res, user.id, user.email, user.provider);
        res.status(200).json({
            message: "Email verified successfully. You are now logged in.",
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                avatarUrl: user.avatarUrl,
                isVerified: user.isVerified,
                provider: user.provider,
            },
        });
    }
    catch (err) {
        console.error("[VerifyOtp] Error:", err);
        res.status(500).json({ error: "Verification failed. Please try again." });
    }
});
// ============================================================================
// [B] PASSPORT.JS OAUTH FLOWS
// ============================================================================
// ---------------------------------------------------------------------------
// Helper — OAuth callback handler (shared pattern for all 3 providers)
// ---------------------------------------------------------------------------
function handleOAuthCallback(provider) {
    return (req, res, next) => {
        passport_1.default.authenticate(provider, { session: false, failureRedirect: `${FRONTEND_URL}/login?error=oauth_failed` }, (err, user) => {
            if (err || !user) {
                console.error(`[OAuth:${provider}] Authentication error:`, err?.message ?? "No user returned");
                res.redirect(`${FRONTEND_URL}/login?error=oauth_failed&provider=${provider}`);
                return;
            }
            // Set the JWT as an HTTP-Only cookie — token never exposed in the URL
            issueAuthCookie(res, user.id, user.email, user.provider);
            // Redirect the browser directly to the profile workspace
            // The cookie is already attached — no need to pass the token as a query param
            console.log(`[OAuth:${provider}] User ${user.email} authenticated — redirecting to /profile`);
            res.redirect(`${FRONTEND_URL}/profile`);
        })(req, res, next);
    };
}
// ── Google ────────────────────────────────────────────────────────────────
router.get("/google", passport_1.default.authenticate("google", { scope: ["profile", "email"], session: false }));
router.get("/google/callback", handleOAuthCallback("google"));
// ── GitHub ────────────────────────────────────────────────────────────────
router.get("/github", passport_1.default.authenticate("github", { scope: ["user:email"], session: false }));
router.get("/github/callback", handleOAuthCallback("github"));
// ── Facebook ──────────────────────────────────────────────────────────────
router.get("/facebook", passport_1.default.authenticate("facebook", { scope: ["email"], session: false }));
router.get("/facebook/callback", handleOAuthCallback("facebook"));
// ============================================================================
// [C] IDENTITY GATEWAY
// ============================================================================
/**
 * GET /api/v1/auth/me
 * Protected: requires valid JWT (cookie or Bearer header)
 *
 * Returns the authenticated user's full profile from the database.
 */
router.get("/me", authMiddleware_1.authMiddleware, async (req, res) => {
    try {
        const { userId } = req.currentUser;
        const user = await prismaClient_1.default.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                avatarUrl: true,
                role: true,
                notionUrl: true,
                focusMode: true,
                instantSync: true,
                selectedMascot: true,
                provider: true,
                isVerified: true,
                createdAt: true,
            },
        });
        if (!user) {
            res.status(404).json({ error: "User account not found." });
            return;
        }
        res.status(200).json({ user });
    }
    catch (err) {
        console.error("[Me] Error:", err);
        res.status(500).json({ error: "Failed to retrieve user profile." });
    }
});
/**
 * PUT /api/v1/auth/profile
 * Protected: requires valid JWT
 * Updates profile fields (name, role, notionUrl, focusMode, instantSync, selectedMascot, and base64 avatarUrl).
 */
router.put("/profile", authMiddleware_1.authMiddleware, async (req, res) => {
    try {
        const { userId } = req.currentUser;
        const { fullName, role, notionUrl, focusMode, instantSync, selectedMascot, avatar } = req.body;
        const updatedUser = await prismaClient_1.default.user.update({
            where: { id: userId },
            data: {
                ...(fullName !== undefined ? { name: fullName } : {}),
                ...(role !== undefined ? { role } : {}),
                ...(notionUrl !== undefined ? { notionUrl } : {}),
                ...(focusMode !== undefined ? { focusMode } : {}),
                ...(instantSync !== undefined ? { instantSync } : {}),
                ...(selectedMascot !== undefined ? { selectedMascot } : {}),
                ...(avatar !== undefined ? { avatarUrl: avatar } : {}),
            },
            select: {
                id: true,
                email: true,
                name: true,
                avatarUrl: true,
                role: true,
                notionUrl: true,
                focusMode: true,
                instantSync: true,
                selectedMascot: true,
                provider: true,
                isVerified: true,
            }
        });
        res.status(200).json({
            message: "Profile updated successfully.",
            user: updatedUser,
        });
    }
    catch (err) {
        console.error("[ProfileUpdate] Error:", err);
        res.status(500).json({ error: "Failed to update user profile." });
    }
});
/**
 * POST /api/v1/auth/logout
 * Clears the HTTP-Only auth_token cookie.
 */
router.post("/logout", (_req, res) => {
    // Must pass matching options so the browser honours the clear instruction
    res.clearCookie("auth_token", {
        httpOnly: true,
        secure: IS_PRODUCTION,
        sameSite: (IS_PRODUCTION ? "none" : "lax"),
        path: "/",
    });
    res.status(200).json({ message: "Logged out successfully." });
});
exports.default = router;
//# sourceMappingURL=auth.routes.js.map
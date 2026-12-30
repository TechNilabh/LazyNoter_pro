import { Router, Request, Response, NextFunction } from "express";
import { FRONTEND_URL, IS_PRODUCTION, oauth } from "../config/env";
import passport from "../config/passport";
import { createOtpRecord, verifyOtpCode } from "../services/otpService";
import { signToken } from "../utils/jwt";
import { authMiddleware } from "../middleware/authMiddleware";
import { otpLimiter } from "../middleware/rateLimiter";
import prisma from "../lib/prismaClient";

const router = Router();

// ---------------------------------------------------------------------------
// Cookie configuration — HTTP-Only, Secure in production
// ---------------------------------------------------------------------------

const cookieOptions = {
  httpOnly: true,                        // Inaccessible to JavaScript — XSS protection
  secure: IS_PRODUCTION,                 // HTTPS only in production
  sameSite: (IS_PRODUCTION ? "none" : "lax") as "none" | "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,     // 7 days in milliseconds
  path: "/",
};

// ---------------------------------------------------------------------------
// Helper — Issue JWT and set HTTP-Only cookie
// ---------------------------------------------------------------------------
function issueAuthCookie(res: Response, userId: string, email: string, provider: string): string {
  const token = signToken({ userId, email, provider });
  res.cookie("auth_token", token, cookieOptions);
  return token;
}

// ---------------------------------------------------------------------------
// Simple email format validator (no heavy dependency needed)
// ---------------------------------------------------------------------------
function isValidEmail(email: string): boolean {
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
router.post(
  "/request-otp",
  otpLimiter,
  async (req: Request, res: Response): Promise<void> => {
    const { email } = req.body as { email?: string };

    if (!email || !isValidEmail(email)) {
      res.status(400).json({ error: "A valid email address is required." });
      return;
    }

    try {
      await createOtpRecord(email.toLowerCase().trim());
      res.status(200).json({
        message: "Verification code sent. Check your email — it expires in 10 minutes.",
      });
    } catch (err: any) {
      console.error("[RequestOtp] Error:", err);

      // Distinguish email delivery failures from other internal errors
      const isEmailError =
        err?.message?.includes("Email delivery failed") ||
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
  }
);

/**
 * POST /api/v1/auth/verify-otp
 * Rate limited: otpLimiter (5/15min)
 *
 * Accepts: { email: string, code: string }
 * Verifies the OTP, creates/updates user, issues JWT in HTTP-Only cookie.
 */
router.post(
  "/verify-otp",
  otpLimiter,
  async (req: Request, res: Response): Promise<void> => {
    const { email, code } = req.body as { email?: string; code?: string };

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
      const result = await verifyOtpCode(normalizedEmail, code.trim());

      if (!result.valid) {
        res.status(400).json({ error: result.reason });
        return;
      }

      // Upsert user — create if first-time, just verify if returning
      const user = await prisma.user.upsert({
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
    } catch (err) {
      console.error("[VerifyOtp] Error:", err);
      res.status(500).json({ error: "Verification failed. Please try again." });
    }
  }
);

// ============================================================================
// [B] PASSPORT.JS OAUTH FLOWS
// ============================================================================

// ---------------------------------------------------------------------------
// Helper — OAuth callback handler (shared pattern for all 3 providers)
// ---------------------------------------------------------------------------
function handleOAuthCallback(provider: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    passport.authenticate(
      provider,
      { session: false, failureRedirect: `${FRONTEND_URL}/login?error=oauth_failed` },
      (err: Error | null, user: { id: string; email: string; provider: string } | false) => {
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
      }
    )(req, res, next);
  };
}

// ── Google ────────────────────────────────────────────────────────────────
if (oauth.google) {
  router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));
  router.get("/google/callback", handleOAuthCallback("google"));
}

// ── GitHub ────────────────────────────────────────────────────────────────
if (oauth.github) {
  router.get("/github", passport.authenticate("github", { scope: ["user:email"], session: false }));
  router.get("/github/callback", handleOAuthCallback("github"));
}

// ── Facebook ──────────────────────────────────────────────────────────────
if (oauth.facebook) {
  router.get("/facebook", passport.authenticate("facebook", { scope: ["email", "public_profile"], session: false }));
  router.get("/facebook/callback", handleOAuthCallback("facebook"));
}

// ============================================================================
// [C] IDENTITY GATEWAY
// ============================================================================

/**
 * GET /api/v1/auth/me
 * Protected: requires valid JWT (cookie or Bearer header)
 *
 * Returns the authenticated user's full profile from the database.
 */
router.get("/me", authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.currentUser!;

    const user = await prisma.user.findUnique({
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
  } catch (err) {
    console.error("[Me] Error:", err);
    res.status(500).json({ error: "Failed to retrieve user profile." });
  }
});

/**
 * PUT /api/v1/auth/profile
 * Protected: requires valid JWT
 * Updates profile fields (name, role, notionUrl, focusMode, instantSync, selectedMascot, and base64 avatarUrl).
 */
router.put("/profile", authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.currentUser!;
    const { fullName, role, notionUrl, focusMode, instantSync, selectedMascot, avatar } = req.body as {
      fullName?: string;
      role?: string;
      notionUrl?: string;
      focusMode?: boolean;
      instantSync?: boolean;
      selectedMascot?: string;
      avatar?: string; // Expect base64 data URL
    };

    const updatedUser = await prisma.user.update({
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
  } catch (err) {
    console.error("[ProfileUpdate] Error:", err);
    res.status(500).json({ error: "Failed to update user profile." });
  }
});

/**
 * POST /api/v1/auth/logout
 * Clears the HTTP-Only auth_token cookie.
 */
router.post("/logout", (_req: Request, res: Response): void => {
  // Must pass matching options so the browser honours the clear instruction
  res.clearCookie("auth_token", {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: (IS_PRODUCTION ? "none" : "lax") as "none" | "lax",
    path: "/",
  });
  res.status(200).json({ message: "Logged out successfully." });
});

export default router;

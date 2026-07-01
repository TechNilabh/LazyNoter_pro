import { Request, Response, NextFunction } from "express";
import { verifyToken, JwtPayload } from "../utils/jwt";

// ---------------------------------------------------------------------------
// Extend Express Request type to carry decoded user payload
// ---------------------------------------------------------------------------
declare global {
  namespace Express {
    interface Request {
      currentUser?: JwtPayload;
    }
  }
}

/**
 * authMiddleware
 *
 * Reads the JWT from either:
 *   1. HTTP-Only cookie: `auth_token`
 *   2. Authorization header: `Bearer <token>`
 *
 * Attaches the decoded payload to `req.currentUser`.
 * Returns 401 if token is absent, malformed, or expired.
 */
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  let token: string | undefined;

  // Priority 1 — HTTP-Only cookie (preferred, most secure)
  if (req.cookies?.auth_token) {
    token = req.cookies.auth_token as string;
  }

  // Priority 2 — Authorization Bearer header (for API / mobile clients)
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.slice(7);
    }
  }

  if (!token) {
    res.status(401).json({ error: "Authentication required. No token provided." });
    return;
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    res.status(401).json({ error: "Invalid or expired token. Please log in again." });
    return;
  }

  req.currentUser = decoded;
  next();
}

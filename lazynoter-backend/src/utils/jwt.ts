import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = "7d";

if (!JWT_SECRET) {
  throw new Error("[JWT] FATAL: JWT_SECRET environment variable is not set.");
}

// ---------------------------------------------------------------------------
// Payload shape attached to every token
// ---------------------------------------------------------------------------
export interface JwtPayload {
  userId: string;
  email: string;
  provider: string;
}

/**
 * Signs a JWT token with the application secret.
 * Expiry: 7 days.
 */
export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET as string, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * Verifies and decodes a JWT token.
 * Returns null if the token is invalid or expired — never throws.
 */
export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET as string) as JwtPayload;
  } catch {
    return null;
  }
}

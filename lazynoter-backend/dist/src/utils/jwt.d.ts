export interface JwtPayload {
    userId: string;
    email: string;
    provider: string;
}
/**
 * Signs a JWT token with the application secret.
 * Expiry: 7 days.
 */
export declare function signToken(payload: JwtPayload): string;
/**
 * Verifies and decodes a JWT token.
 * Returns null if the token is invalid or expired — never throws.
 */
export declare function verifyToken(token: string): JwtPayload | null;
//# sourceMappingURL=jwt.d.ts.map
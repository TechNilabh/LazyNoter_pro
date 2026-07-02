import { Request, Response, NextFunction } from "express";
import { JwtPayload } from "../utils/jwt";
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
export declare function authMiddleware(req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=authMiddleware.d.ts.map
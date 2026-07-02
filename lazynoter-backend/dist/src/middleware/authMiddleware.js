"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jwt_1 = require("../utils/jwt");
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
function authMiddleware(req, res, next) {
    let token;
    // Priority 1 — HTTP-Only cookie (preferred, most secure)
    if (req.cookies?.auth_token) {
        token = req.cookies.auth_token;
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
    const decoded = (0, jwt_1.verifyToken)(token);
    if (!decoded) {
        res.status(401).json({ error: "Invalid or expired token. Please log in again." });
        return;
    }
    req.currentUser = decoded;
    next();
}
//# sourceMappingURL=authMiddleware.js.map
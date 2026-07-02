"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.otpLimiter = exports.authLimiter = void 0;
const express_rate_limit_1 = __importStar(require("express-rate-limit"));
// ---------------------------------------------------------------------------
// authLimiter — General guard for all /api/v1/auth/* routes
// 100 requests per 15-minute window per IP
// ---------------------------------------------------------------------------
exports.authLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    standardHeaders: true, // Return RateLimit-* headers
    legacyHeaders: false, // Disable X-RateLimit-* headers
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
exports.otpLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: 429,
        error: "Too many OTP attempts. For security reasons, please wait 15 minutes before trying again.",
    },
    skipSuccessfulRequests: false,
    // Use official ipKeyGenerator to handle IPv4-mapped IPv6 addresses (::ffff:x.x.x.x)
    keyGenerator: (req) => `${(0, express_rate_limit_1.ipKeyGenerator)(req.ip ?? "unknown")}:${req.path}`,
});
//# sourceMappingURL=rateLimiter.js.map
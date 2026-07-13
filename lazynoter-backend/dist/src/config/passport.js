"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_1 = __importDefault(require("passport"));
const passport_google_oauth20_1 = require("passport-google-oauth20");
const passport_github2_1 = require("passport-github2");
const passport_facebook_1 = require("passport-facebook");
const prismaClient_1 = __importDefault(require("../lib/prismaClient"));
// ---------------------------------------------------------------------------
// Passport is used purely for OAuth handshake routing.
// We operate in STATELESS mode — sessions are NOT used.
// JWT tokens are issued after successful OAuth and sent via HTTP-Only cookie.
// serializeUser / deserializeUser are stubs to satisfy passport internals.
// ---------------------------------------------------------------------------
passport_1.default.serializeUser((user, done) => {
    done(null, user);
});
passport_1.default.deserializeUser((user, done) => {
    done(null, user);
});
// ---------------------------------------------------------------------------
// Helper — Upsert OAuth user in database
// Creates the user with isVerified: true if they don't exist yet
// ---------------------------------------------------------------------------
async function findOrCreateOAuthUser(provider, providerId, email, name, avatarUrl, done) {
    try {
        if (!email) {
            return done(new Error(`OAuth provider '${provider}' did not return an email address.`));
        }
        // Check if user exists by email (regardless of provider — email is canonical)
        let user = await prismaClient_1.default.user.findUnique({ where: { email } });
        if (!user) {
            // Create a new OAuth-authenticated user — auto-verified
            user = await prismaClient_1.default.user.create({
                data: {
                    email,
                    name: name ?? null,
                    avatarUrl: avatarUrl ?? null,
                    provider,
                    providerId,
                    isVerified: true, // OAuth providers already handle email verification
                },
            });
            console.log(`[Passport] New OAuth user created: ${email} via ${provider}`);
        }
        else if (user.provider !== provider) {
            // Existing user with different provider — link accounts
            user = await prismaClient_1.default.user.update({
                where: { email },
                data: {
                    providerId,
                    // Update avatar if they haven't set a custom one
                    ...(avatarUrl && !user.avatarUrl ? { avatarUrl } : {}),
                },
            });
            console.log(`[Passport] Existing user ${email} signed in via ${provider}`);
        }
        return done(null, user);
    }
    catch (err) {
        return done(err);
    }
}
const BACKEND_URL = process.env.BACKEND_URL?.trim() || "http://localhost:8080";
// ---------------------------------------------------------------------------
// Google OAuth 2.0 Strategy
// Hard-coded callback URLs are replaced by dynamic env callback URLs to prevent redirect_uri_mismatch.
// ---------------------------------------------------------------------------
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: process.env.GOOGLE_CLIENT_ID?.trim() ?? "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "",
    callbackURL: process.env.GOOGLE_CALLBACK_URL?.trim() || `${BACKEND_URL}/api/v1/auth/google/callback`,
    scope: ["profile", "email"],
    passReqToCallback: true,
}, async (_req, _accessToken, _refreshToken, profile, done) => {
    const email = profile.emails?.[0]?.value;
    const name = profile.displayName;
    const avatarUrl = profile.photos?.[0]?.value;
    await findOrCreateOAuthUser("GOOGLE", profile.id, email, name, avatarUrl, done);
}));
// ---------------------------------------------------------------------------
// GitHub OAuth 2.0 Strategy
// ---------------------------------------------------------------------------
const targetCallback = process.env.NODE_ENV === 'production'
    ? 'https://lazynoter-pro.onrender.com/api/v1/auth/github/callback'
    : 'http://localhost:8080/api/v1/auth/github/callback';
passport_1.default.use(new passport_github2_1.Strategy({
    clientID: process.env.GITHUB_CLIENT_ID?.trim() ?? "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET?.trim() ?? "",
    callbackURL: process.env.GITHUB_CALLBACK_URL?.trim() || targetCallback,
    scope: ["user:email"],
    passReqToCallback: true,
}, async (_req, _accessToken, _refreshToken, profile, done) => {
    const email = profile.emails?.[0]?.value;
    const name = profile.displayName ?? profile.username;
    const avatarUrl = profile.photos?.[0]?.value;
    await findOrCreateOAuthUser("GITHUB", profile.id, email, name, avatarUrl, done);
}));
// ---------------------------------------------------------------------------
// Facebook OAuth 2.0 Strategy
// ---------------------------------------------------------------------------
passport_1.default.use(new passport_facebook_1.Strategy({
    clientID: process.env.FACEBOOK_CLIENT_ID?.trim() ?? "",
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET?.trim() ?? "",
    callbackURL: process.env.FACEBOOK_CALLBACK_URL?.trim() || `${BACKEND_URL}/api/v1/auth/facebook/callback`,
    profileFields: ["id", "emails", "displayName", "photos"],
    scope: ["email"],
    passReqToCallback: true,
}, async (_req, _accessToken, _refreshToken, profile, done) => {
    const email = profile.emails?.[0]?.value;
    const name = profile.displayName;
    const avatarUrl = profile.photos?.[0]?.value;
    await findOrCreateOAuthUser("FACEBOOK", profile.id, email, name, avatarUrl, done);
}));
exports.default = passport_1.default;
//# sourceMappingURL=passport.js.map
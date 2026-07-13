import passport from "passport";
import {
  Strategy as GoogleStrategy,
  Profile as GoogleProfile,
} from "passport-google-oauth20";
import {
  Strategy as GitHubStrategy,
  Profile as GitHubProfile,
} from "passport-github2";
import {
  Strategy as FacebookStrategy,
  Profile as FacebookProfile,
} from "passport-facebook";
import { VerifyCallback } from "passport-oauth2";
import prisma from "../lib/prismaClient";

// ---------------------------------------------------------------------------
// Passport is used purely for OAuth handshake routing.
// We operate in STATELESS mode — sessions are NOT used.
// JWT tokens are issued after successful OAuth and sent via HTTP-Only cookie.
// serializeUser / deserializeUser are stubs to satisfy passport internals.
// ---------------------------------------------------------------------------
passport.serializeUser((user: Express.User, done) => {
  done(null, user);
});

passport.deserializeUser((user: Express.User, done) => {
  done(null, user);
});

// ---------------------------------------------------------------------------
// Helper — Upsert OAuth user in database
// Creates the user with isVerified: true if they don't exist yet
// ---------------------------------------------------------------------------
async function findOrCreateOAuthUser(
  provider: string,
  providerId: string,
  email: string | undefined,
  name: string | undefined,
  avatarUrl: string | undefined,
  done: VerifyCallback
): Promise<void> {
  try {
    if (!email) {
      return done(new Error(`OAuth provider '${provider}' did not return an email address.`));
    }

    // Check if user exists by email (regardless of provider — email is canonical)
    let user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      // Create a new OAuth-authenticated user — auto-verified
      user = await prisma.user.create({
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
    } else if (user.provider !== provider) {
      // Existing user with different provider — link accounts
      user = await prisma.user.update({
        where: { email },
        data: {
          providerId,
          // Update avatar if they haven't set a custom one
          ...(avatarUrl && !user.avatarUrl ? { avatarUrl } : {}),
        },
      });
      console.log(`[Passport] Existing user ${email} signed in via ${provider}`);
    }

    return done(null, user as unknown as Express.User);
  } catch (err) {
    return done(err as Error);
  }
}

const BACKEND_URL = process.env.BACKEND_URL?.trim() || "http://localhost:8080";

// ---------------------------------------------------------------------------
// Google OAuth 2.0 Strategy
// Hard-coded callback URLs are replaced by dynamic env callback URLs to prevent redirect_uri_mismatch.
// ---------------------------------------------------------------------------
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID?.trim() ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "",
      callbackURL: process.env.GOOGLE_CALLBACK_URL?.trim() || `${BACKEND_URL}/api/v1/auth/google/callback`,
      scope: ["profile", "email"],
      passReqToCallback: true,
    },
    async (
      _req: any,
      _accessToken: string,
      _refreshToken: string,
      profile: any,
      done: any
    ) => {
      const email = profile.emails?.[0]?.value;
      const name = profile.displayName;
      const avatarUrl = profile.photos?.[0]?.value;
      await findOrCreateOAuthUser("GOOGLE", profile.id, email, name, avatarUrl, done);
    }
  )
);

// ---------------------------------------------------------------------------
// GitHub OAuth 2.0 Strategy
// ---------------------------------------------------------------------------
const targetCallback = process.env.NODE_ENV === 'production' 
  ? 'https://lazynoter-pro.onrender.com/api/v1/auth/github/callback'
  : 'http://localhost:8080/api/v1/auth/github/callback';

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID?.trim() ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET?.trim() ?? "",
      callbackURL: process.env.GITHUB_CALLBACK_URL?.trim() || targetCallback,
      scope: ["user:email"],
      passReqToCallback: true,
    },
    async (
      _req: any,
      _accessToken: string,
      _refreshToken: string,
      profile: any,
      done: any
    ) => {
      const email = profile.emails?.[0]?.value;
      const name = profile.displayName ?? profile.username;
      const avatarUrl = profile.photos?.[0]?.value;
      await findOrCreateOAuthUser("GITHUB", profile.id, email, name, avatarUrl, done);
    }
  )
);

// ---------------------------------------------------------------------------
// Facebook OAuth 2.0 Strategy
// ---------------------------------------------------------------------------
passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_CLIENT_ID?.trim() ?? "",
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET?.trim() ?? "",
      callbackURL: process.env.FACEBOOK_CALLBACK_URL?.trim() || `${BACKEND_URL}/api/v1/auth/facebook/callback`,
      profileFields: ["id", "emails", "displayName", "photos"],
      scope: ["email"],
      passReqToCallback: true,
    },
    async (
      _req: any,
      _accessToken: string,
      _refreshToken: string,
      profile: any,
      done: any
    ) => {
      const email = profile.emails?.[0]?.value;
      const name = profile.displayName;
      const avatarUrl = profile.photos?.[0]?.value;
      await findOrCreateOAuthUser("FACEBOOK", profile.id, email, name, avatarUrl, done);
    }
  )
);

export default passport;

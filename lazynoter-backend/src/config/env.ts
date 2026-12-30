import "dotenv/config";

export const NODE_ENV = process.env.NODE_ENV?.trim() || "development";
export const IS_PRODUCTION = NODE_ENV === "production";
export const PORT = Number(process.env.PORT?.trim() || 8080);
const providers = ["google", "github", "facebook"] as const;
type Provider = typeof providers[number];

const required = IS_PRODUCTION
  ? ["DATABASE_URL", "JWT_SECRET", "BACKEND_URL", "ALLOWED_ORIGIN"]
  : ["DIRECT_DATABASE_URL", "JWT_SECRET"];

for (const provider of providers) {
  const prefix = provider.toUpperCase();
  if (process.env[prefix + "_CLIENT_ID"]?.trim()) {
    required.push(prefix + "_CLIENT_SECRET");
    if (IS_PRODUCTION) required.push(prefix + "_CALLBACK_URL");
  }
}

const missing = required.filter(name => !process.env[name]?.trim());
if (missing.length) throw new Error("Missing configuration: " + missing.join(", "));
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) throw new Error("Invalid PORT");

function readUrl(name: string, developmentDefault: string, originOnly = false): string {
  const value = process.env[name]?.trim() || (IS_PRODUCTION ? "" : developmentDefault);
  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || !["http:", "https:"].includes(url.protocol) ||
      url.username || url.password || url.search || url.hash ||
      (originOnly && url.pathname !== "/") ||
      (IS_PRODUCTION && (url.protocol !== "https:" ||
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)))) {
    throw new Error("Invalid configuration: " + name);
  }
  return originOnly ? url.origin : url.href;
}

const backend = readUrl("BACKEND_URL", "http://localhost:" + PORT, true);
export const FRONTEND_URL = readUrl("ALLOWED_ORIGIN", "http://localhost:3000", true);
export const allowedOrigins = [FRONTEND_URL];

function providerConfig(provider: Provider) {
  const prefix = provider.toUpperCase();
  const clientID = process.env[prefix + "_CLIENT_ID"]?.trim();
  if (!clientID) return undefined;
  return {
    clientID,
    clientSecret: process.env[prefix + "_CLIENT_SECRET"]!.trim(),
    callbackURL: readUrl(prefix + "_CALLBACK_URL", backend + "/api/v1/auth/" + provider + "/callback"),
  };
}

export const oauth = {
  google: providerConfig("google"),
  github: providerConfig("github"),
  facebook: providerConfig("facebook"),
};

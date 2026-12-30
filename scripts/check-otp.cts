// Run after building lazynoter-backend. Uses an in-memory database and inbox.
const assert = require("node:assert/strict");
const test = require("node:test");
const { createRequire } = require("node:module");
const backend = createRequire(require.resolve("../lazynoter-backend/package.json"));
const express = backend("express");

test("email login, single use, session and logout", async () => {
  Object.assign(process.env, {
    NODE_ENV: "production", DATABASE_URL: "postgresql://localhost:1/test",
    BACKEND_URL: "https://api.example.org", ALLOWED_ORIGIN: "https://example.org",
    JWT_SECRET: require("node:crypto").randomUUID(),
    GOOGLE_CLIENT_ID: "", FACEBOOK_CLIENT_ID: "", GITHUB_CLIENT_ID: "",
    BREVO_API_KEY: "mock", BREVO_SENDER_EMAIL: "", BREVO_SENDER_ADDRESS: "sender@example.org",
  });
  const email = "test@example.org";
  const user = { id: "test", email, provider: "EMAIL", isVerified: true };
  let record: unknown;
  const db = {
    $transaction: (run: Function) => run(db),
    $executeRaw: async () => 0,
    otpRecord: {
      create: ({ data }: { data: unknown }) => record = data,
      findFirst: () => record,
      deleteMany: () => { record = undefined; },
    },
    user: { upsert: () => user, findUnique: () => user },
  };
  const id = backend.resolve("./dist/src/lib/prismaClient.js");
  const cached = new (require("node:module").Module)(id);
  cached.exports = { __esModule: true, default: db };
  require.cache[id] = cached;
  const app = express();
  app.use(express.json(), backend("cookie-parser")());
  app.use(backend("./dist/src/routes/auth.routes.js").default);
  const server = app.listen(0, "127.0.0.1");
  await require("node:events").once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port;
  const localFetch = globalThis.fetch;
  let code: string | undefined;
  globalThis.fetch = async (target, init) => {
    assert.equal(target, "https://api.brevo.com/v3/smtp/email");
    const mail = JSON.parse(String(init?.body));
    assert.equal(mail.sender.email, "sender@example.org");
    code = mail.htmlContent.match(/>\s*(\d{6})\s*</)?.[1];
    return Response.json({ messageId: "mock" }, { status: 201 });
  };
  const post = (path: string, cookie = "") => localFetch(url + path, {
    method: "POST", headers: { "content-type": "application/json", cookie },
    body: JSON.stringify({ email, code }),
  });
  try {
    assert.equal((await post("/request-otp")).status, 200);
    assert.ok(code);
    const verified = await post("/verify-otp");
    assert.equal(verified.status, 200);
    const header = verified.headers.get("set-cookie") ?? "";
    assert.ok(header.includes("HttpOnly") && header.includes("Secure"));
    const cookie = header.split(";")[0];
    assert.equal((await post("/verify-otp")).status, 400);
    const me = await localFetch(url + "/me", { headers: { cookie } });
    assert.equal((await me.json()).user.id, user.id);
    const logout = await post("/logout", cookie);
    assert.ok(logout.headers.get("set-cookie")?.startsWith("auth_token=;"));
  } finally {
    globalThis.fetch = localFetch;
    server.close();
  }
});

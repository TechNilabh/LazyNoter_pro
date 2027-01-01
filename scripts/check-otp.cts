// Run after building lazynoter-backend. Uses an in-memory database and inbox.
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS cache replaces Prisma before loading routes. */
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
    RESEND_API_KEY: "mock", EMAIL_FROM: "sender@example.org",
  });
  const email = "test@example.org";
  const user = { id: "test", email, provider: "EMAIL", isVerified: true };
  let record: unknown;
  const db = {
    $transaction: (run: (tx: unknown) => unknown) => run(db),
    $executeRaw: async () => 0,
    otpRecord: {
      create: ({ data }: { data: object }) => record = { id: "record-1", ...data },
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
  let calls = 0;
  globalThis.fetch = async (target, init) => {
    calls++;
    assert.equal(target, "https://api.resend.com/emails");
    assert.equal(init?.method, "POST");
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("authorization"), "Bearer mock");
    assert.equal(headers.get("idempotency-key"), "otp/record-1");
    assert.ok(headers.has("user-agent"));
    const mail = JSON.parse(String(init?.body));
    assert.equal(mail.from, "LazyNoter <sender@example.org>");
    assert.deepEqual(mail.to, [email]);
    assert.equal(mail.subject, "Your LazyNoter verification code");
    code = mail.html.match(/>\s*(\d{6})\s*</)?.[1];
    return Response.json({ id: "mock" });
  };
  const post = (path: string, cookie = "") => localFetch(url + path, {
    method: "POST", headers: { "content-type": "application/json", cookie },
    body: JSON.stringify({ email, code }),
  });
  try {
    assert.equal((await post("/request-otp")).status, 200);
    assert.equal(calls, 1);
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
    globalThis.fetch = async () => Response.json({ message: "rejected" }, { status: 403 });
    const failed = await post("/request-otp");
    assert.equal(failed.status, 503);
    assert.deepEqual(await failed.json(), {
      error: "Email service temporarily unavailable. Please try again in a few minutes.",
    });
    assert.equal(record, undefined);
    assert.equal((await post("/verify-otp")).status, 400);
  } finally {
    globalThis.fetch = localFetch;
    server.close();
  }
});

test("Resend errors stay private and retries reuse a single delivery key", async () => {
  const { sendOtpEmail, EmailDeliveryError } = backend("./dist/src/services/mailService.js");
  const savedFetch = globalThis.fetch;
  const email = "recipient@example.org";
  const send = (id = "record-2") => sendOtpEmail(email, "123456", id);
  const failure = (reason: string | number) => (error: unknown) =>
    error instanceof EmailDeliveryError && (error as Error).message === "Email delivery failed" &&
    (error as { reason: unknown }).reason === reason;
  const requests: RequestInit[] = [];
  let reply = () => Response.json({ id: "mock" });
  globalThis.fetch = async (_url, init) => {
    requests.push(init!);
    return reply();
  };
  try {
    process.env.EMAIL_FROM = "Custom Name <sender@example.org>";
    process.env.RESEND_API_KEY = "";
    await assert.rejects(send(), failure("configuration"));
    process.env.RESEND_API_KEY = "mock";
    await assert.rejects(sendOtpEmail("bad,address@example.org", "123456", "x"), failure("recipient"));
    assert.equal(requests.length, 0);

    for (const status of [401, 403, 409, 422, 429]) {
      reply = () => Response.json({ message: email }, { status, headers: { "Retry-After": "60" } });
      await assert.rejects(send(), failure(status));
    }
    assert.equal(requests.length, 5);
    reply = () => Response.json({});
    await assert.rejects(send(), failure("invalid_response"));
    reply = () => new Response("invalid JSON");
    await assert.rejects(send(), failure("invalid_response"));

    for (const status of [429, 503, 0]) {
      requests.length = 0;
      reply = () => {
        if (requests.length === 2) return Response.json({ id: "mock" });
        if (!status) throw new TypeError("network unavailable");
        return new Response(null, { status, headers: { "Retry-After": "0" } });
      };
      await send();
      assert.equal(requests.length, 2);
      assert.equal(JSON.parse(String(requests[0].body)).from, "Custom Name <sender@example.org>");
      assert.ok(requests[0].body === requests[1].body);
      for (const request of requests) {
        assert.equal(new Headers(request.headers).get("idempotency-key"), "otp/record-2");
      }
    }
    reply = () => Response.json({ id: "mock" });
    await send("record-3");
    assert.equal(new Headers(requests.at(-1)?.headers).get("idempotency-key"), "otp/record-3");
    requests.length = 0;
    reply = () => { throw new Error("provider unavailable"); };
    await assert.rejects(send(), failure("network"));
    assert.equal(requests.length, 2);
  } finally {
    globalThis.fetch = savedFetch;
  }
});

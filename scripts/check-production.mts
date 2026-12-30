// Run with Node 24: node scripts/check-production.mts
// Public checks only. Never follow OAuth redirects or send email.
import assert from "node:assert/strict";
import test from "node:test";

const web = "https://lazy-noter-pro.vercel.app";
const api = "https://lazynoter-pro.onrender.com";
const auth = api + "/api/v1/auth";

async function check(url: string, status: number) {
  const response = await fetch(url, {
    redirect: "manual",
    headers: { Origin: web },
    signal: AbortSignal.timeout(90_000),
  });
  if (response.headers.get("cf-mitigated") === "challenge") {
    assert.fail(url + " requires a Cloudflare browser check (HTTP " + response.status + ")");
  }
  assert.equal(response.status, status, url);
  if (url.startsWith(api)) {
    assert.equal(response.headers.get("access-control-allow-origin"), web);
    assert.equal(response.headers.get("access-control-allow-credentials"), "true");
  }
  return response;
}

for (const path of ["/login", "/workstation", "/profile"]) {
  test(path, async () => {
    const page = await check(web + path, 200);
    assert.match(page.headers.get("content-type") ?? "", /text\/html/);
  });
}

test("production API and signed-out session", async () => {
  const health = await check(api + "/health", 200);
  assert.equal((await health.json()).environment, "production");
  await check(auth + "/me", 401);
});

for (const [provider, host] of Object.entries({
  google: "accounts.google.com",
  github: "github.com",
  facebook: "www.facebook.com",
})) {
  test(provider + " production callback", async () => {
    const start = auth + "/" + provider;
    const response = await check(start, 302);
    const target = new URL(response.headers.get("location") ?? "");
    assert.equal(target.origin, "https://" + host);
    assert.equal(target.searchParams.get("redirect_uri"), start + "/callback");
  });
}

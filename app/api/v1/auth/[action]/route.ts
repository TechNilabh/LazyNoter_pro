import type { NextRequest } from "next/server";

const backend = process.env.NODE_ENV === "development"
  ? "http://localhost:8080"
  : "https://lazynoter-pro.onrender.com";

// Only forward LazyNoter's session cookie. Never proxy arbitrary URLs or redirects.
async function forward(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const action = path.split("/").at(-1);
  if (!["GET me", "POST request-otp", "POST verify-otp", "PUT profile", "POST logout"]
    .includes(request.method + " " + action)) {
    return Response.json({ error: "Unknown authentication route." }, { status: 404 });
  }
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return Response.json({ error: "Invalid origin." }, { status: 403 });
  }
  const headers = new Headers({ "Content-Type": "application/json" });
  const token = request.cookies.get("auth_token")?.value;
  if (token && /^[\w.-]+$/.test(token)) headers.set("cookie", "auth_token=" + token);
  try {
    const result = await fetch(backend + "/api/v1/auth/" + action, {
      method: request.method,
      headers,
      body: request.method === "GET" ? undefined : await request.text(),
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(75_000),
    });
    if (!result.headers.get("content-type")?.includes("application/json")) {
      return Response.json({ error: "Sign-in service unavailable. Please try again shortly." },
        { status: result.status === 429 ? 429 : 502 });
    }
    const outgoing = new Headers({ "Content-Type": "application/json", "Cache-Control": "private, no-store" });
    const cookie = result.headers.get("set-cookie");
    if (cookie?.startsWith("auth_token=")) {
      outgoing.set("set-cookie", cookie.replace(/SameSite=None/i, "SameSite=Lax"));
      outgoing.append("set-cookie", "ln_session=; Path=/; Max-Age=0; SameSite=Lax");
    }
    return new Response(result.body, { status: result.status, headers: outgoing });
  } catch {
    return Response.json({ error: "Could not reach the sign-in service. Please retry." }, { status: 503 });
  }
}

export { forward as GET, forward as POST, forward as PUT };

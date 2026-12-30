const backend = process.env.NODE_ENV === "development"
  ? "http://localhost:8080"
  : "https://lazynoter-pro.onrender.com";

// Passport callbacks set the HttpOnly cookie on Render. Email verification sets
// it on the web origin. This preference contains no credentials.
export function sessionBase() {
  return document.cookie.split("; ").includes("ln_session=oauth") ? backend : "";
}

export function startOAuth(provider: "google" | "github" | "facebook") {
  document.cookie = "ln_session=oauth; Path=/; Max-Age=604800; SameSite=Lax";
  window.location.assign(backend + "/api/v1/auth/" + provider);
}

export function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  return fetch(input, {
    ...init,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

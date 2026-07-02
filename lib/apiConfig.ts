/**
 * Central API configuration
 *
 * API_BASE_URL  — resolves to the correct backend depending on environment.
 * apiFetch      — thin wrapper around fetch that always sends credentials
 *                 (HttpOnly cookies) cross-origin. Use instead of raw fetch.
 */
export const API_BASE_URL =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : process.env.NEXT_PUBLIC_API_URL || "https://lazynoter-pro.onrender.com";

export function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${API_BASE_URL}${input}`, {
    ...init,
    credentials: "include",         // Always send / receive HttpOnly cookies
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const saved = typeof window === "undefined" ? null : localStorage.getItem("helpdesk-token");
  const authToken = token || saved;
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (authToken) headers.set("Authorization", `Token ${authToken}`);
  const response = await fetch(`${API_URL}${path}`, { ...options, headers, cache: "no-store" }).catch((error: unknown) => {
    if (options.signal?.aborted) throw error;
    throw new Error("Can’t reach Helpdesk. Check your connection and try again.");
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(String(data.detail || Object.values(data).flat().join(" ") || "Request failed"), response.status);
  }
  return data as T;
}

import type { CompareRequest, CompareResponse, ConfigResponse } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchConfig(): Promise<ConfigResponse> {
  return apiFetch<ConfigResponse>("/api/v1/config");
}

export async function fetchCompare(req: CompareRequest): Promise<CompareResponse> {
  return apiFetch<CompareResponse>("/api/v1/compare", {
    method: "POST",
    body: JSON.stringify(req),
  });
}

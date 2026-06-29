/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Base URL of your deployed backend API.
// Set this in your environment as VITE_API_BASE_URL when you deploy,
// e.g. https://velocity-backend.onrender.com
// Falls back to localhost for local development.
export const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000";

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error || "Something went wrong. Please try again.");
  }

  return data as T;
}

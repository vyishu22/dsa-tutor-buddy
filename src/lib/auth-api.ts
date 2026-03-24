export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthResponse {
  token: string;
  user: AuthUser;
}

const API_BASE_URL = import.meta.env.VITE_AUTH_API_URL || "http://localhost:4000";

function resolveApiBaseUrl() {
  const configuredUrl = import.meta.env.VITE_AUTH_API_URL;

  if (!configuredUrl) {
    return `${window.location.protocol}//${window.location.hostname}:4000`;
  }

  const currentHost = window.location.hostname;
  const isLocalHost = currentHost === "localhost" || currentHost === "127.0.0.1";

  // If frontend is opened via LAN IP, localhost would point to the client machine.
  if (!isLocalHost && configuredUrl.includes("localhost")) {
    return configuredUrl.replace("localhost", currentHost);
  }

  return configuredUrl;
}

const API_BASE = resolveApiBaseUrl();

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data as T;
}

export function signup(payload: { name: string; email: string; password: string }) {
  return request<AuthResponse>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function login(payload: { email: string; password: string }) {
  return request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function me(token: string) {
  return request<{ user: AuthUser }>("/api/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

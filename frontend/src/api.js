const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("token");
}

export function setAuthSession(token, user) {
  if (token) localStorage.setItem("token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
}

export function clearAuthSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export async function apiRequest(endpoint, options = {}) {
  const cleanPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const tryFetch = async (url) => {
    const res = await fetch(url, { ...options, headers });
    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: text };
    }
    return { res, data };
  };

  let { res, data } = await tryFetch(`${BASE_URL}${cleanPath}`);

  if (res.status === 404 && !cleanPath.startsWith("/api")) {
    ({ res, data } = await tryFetch(`${BASE_URL}/api${cleanPath}`));
  } else if (res.status === 404 && cleanPath.startsWith("/api")) {
    ({ res, data } = await tryFetch(`${BASE_URL}${cleanPath.replace(/^\/api/, "")}`));
  }

  if (res.status === 401) {
    clearAuthSession();
  }

  if (!res.ok) {
    throw new Error(data.message || data.error || `Request failed (${res.status})`);
  }

  return data;
}
export function getStoredUser() {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getUser() {
  return getStoredUser();
}
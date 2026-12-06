import { getToken, clearSession } from "./auth";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  const result = await response.json();

  if (response.status === 401 && token) {
    clearSession();
    window.dispatchEvent(new Event("auth:expired"));
  }

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) =>
    request(path, { method: "POST", body: JSON.stringify(body) }),
  put: (path, body) =>
    request(path, { method: "PUT", body: JSON.stringify(body) }),
  remove: (path) => request(path, { method: "DELETE" }),
};
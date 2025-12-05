// src/api.js
export const API_BASE = import.meta.env.VITE_API_BASE || "";

async function handleJSONResponse(res) {
  const text = await res.text();
  let json = {};
  try { json = text ? JSON.parse(text) : {}; } catch (e) { /* not json */ }
  if (!res.ok) {
    const err = new Error(json?.message || res.statusText || "API error");
    err.status = res.status;
    err.body = json;
    throw err;
  }
  return json;
}

/**
 * Small wrapper around fetch that sends cookies (HttpOnly) automatically.
 * Use credentials:'include' to include cookies set by your server.
 */
export async function apiFetch(path, { method = "GET", body = null, headers = {} } = {}) {
  const opts = {
    method,
    credentials: "include", // <--- crucial to send HttpOnly cookies
    headers: {
      ...headers,
    },
  };

  if (body) {
    if (body instanceof FormData) {
      // don't set content-type, browser will add boundary
      opts.body = body;
    } else {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
  }

  const res = await fetch(`${API_BASE}${path}`, opts);
  return handleJSONResponse(res);
}

// const instance = axios.create({
//   baseURL: 'https://some-domain.com/api/',
//   timeout: 1000,
//   headers: {'X-Custom-Header': 'foobar'}
// });

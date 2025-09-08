// Derive API base URL
// 1) Prefer explicit env (REACT_APP_API_URL)
// 2) Default to reverse-proxy path `/api`
const deriveDefaultApiBaseUrl = () => {
  try {
    const { hostname } = window.location;
    const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1";

    // In dev (running backend separately) → use localhost:8081
    if (isLocalhost) {
      return "http://localhost:8081";
    }
  } catch (_) {
    // window not available (e.g., tests) – ignore
  }

  // Default for production → nginx reverse proxy
  return "/api";
};

export const BASE_API_URL =
  process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.trim() !== ""
    ? process.env.REACT_APP_API_URL
    : deriveDefaultApiBaseUrl();


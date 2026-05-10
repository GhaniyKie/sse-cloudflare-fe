/** Same-origin / dev proxy; set VITE_API_ORIGIN for tunnel (e.g. https://api.example.com) */
export function apiOrigin() {
  const o = import.meta.env.VITE_API_ORIGIN;
  return o && String(o).replace(/\/$/, "") || "";
}

export function apiUrl(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${apiOrigin()}${p}`;
}

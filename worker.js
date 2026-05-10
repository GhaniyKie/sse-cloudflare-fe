/**
 * Proxies /api/* to Go (API_ORIGIN). Static files + SPA fallback via ASSETS.
 * Set API_ORIGIN in the Worker (vars or secret), e.g. https://your-api.example.com — no trailing slash.
 */
export default {
  /** @param {Request} request @param {{ ASSETS: Fetcher; API_ORIGIN: string }} env */
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api")) {
      const base = env.API_ORIGIN;
      if (!base || typeof base !== "string") {
        return new Response(
          JSON.stringify({
            error:
              "Worker env API_ORIGIN is not set. Set it to your Go API base URL (https://…, no trailing slash).",
          }),
          { status: 503, headers: { "content-type": "application/json; charset=utf-8" } }
        );
      }
      const origin = String(base).replace(/\/$/, "");
      const upstream = `${origin}${url.pathname}${url.search}`;
      const headers = new Headers(request.headers);
      headers.delete("host");
      return fetch(upstream, {
        method: request.method,
        headers,
        body: request.body,
        redirect: "manual",
      });
    }
    return env.ASSETS.fetch(request);
  },
};

const partnerAncestors = [
  "'self'",
  "https://noillirk.co",
  "https://farflungnoillirk.com",
  "https://kegillion.games",
  "https://kabloom.cc",
  "https://gdkrillion.online",
  "https://fortillion.app",
  "https://marvelillion.com"
].join(" ");

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/play/api/")) return env.GAME.fetch(request);
    const embeddedPlay = url.pathname === "/play/" && url.searchParams.get("embed") === "1";
    const partner = embeddedPlay && url.searchParams.get("partner") === "1";
    const assetRequest = partner ? new Request(request) : request;
    if (partner) {
      assetRequest.headers.delete("If-None-Match");
      assetRequest.headers.delete("If-Modified-Since");
    }
    const response = await env.ASSETS.fetch(assetRequest);
    if (!embeddedPlay || !response.ok) return response;
    const headers = new Headers(response.headers);
    if (partner) {
      headers.set("Content-Security-Policy", "frame-ancestors " + partnerAncestors);
      headers.delete("X-Frame-Options");
      headers.set("Cache-Control", "no-store");
      headers.delete("ETag");
      headers.delete("Last-Modified");
    }
    const embedded = new Response(response.body, { status: response.status, headers });
    if (request.method === "HEAD") return embedded;
    const rewriter = new HTMLRewriter()
      .on("body.play-page", { element: (body) => body.setAttribute("class", "play-page play-embed" + (partner ? " play-partner" : "")) })
      .on("header.play-top", { element: (header) => header.remove() })
      .on("h1.play-title", { element: (title) => title.setAttribute("class", "sr-only") });
    if (partner) rewriter.on(".partner-banner", { element: (banner) => banner.removeAttribute("hidden") });
    return rewriter.transform(embedded);
  }
};

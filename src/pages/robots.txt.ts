import type { APIRoute } from "astro";

/** robots.txt: permite todo y apunta al sitemap. B se excluye con noindex en su página. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site)}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

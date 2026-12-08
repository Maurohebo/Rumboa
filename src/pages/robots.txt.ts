import type { APIRoute } from "astro";

/**
 * robots.txt: se permite el rastreo para que los buscadores puedan leer el
 * `noindex` de cada página (si se bloqueara aquí, no lo verían y podrían
 * listar la URL sin contenido). No hay sitemap: es un sitio de prueba y
 * ninguna versión debe aparecer en resultados.
 */
export const GET: APIRoute = () =>
  new Response("User-agent: *\nAllow: /\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

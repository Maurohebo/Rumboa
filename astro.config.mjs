// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // URL pública del sitio: la usan canonical, Open Graph, sitemap y robots.
  // En Coolify se define con la variable de entorno SITE_URL.
  site: process.env.SITE_URL ?? "http://localhost:4321",
  vite: { plugins: [tailwindcss()] },
});

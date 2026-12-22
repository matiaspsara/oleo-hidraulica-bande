// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Al configurar el dominio propio, cambiarlo solo acá. De acá salen
  // la URL canónica, el sitemap, robots.txt, los datos para Google y la imagen social.
  site: 'https://oleo-hidraulica-bande.vercel.app',
  integrations: [sitemap()],
});

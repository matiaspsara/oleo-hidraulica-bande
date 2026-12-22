// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Al configurar el dominio propio, cambiarlo acá y en public/robots.txt.
  // De acá salen la URL canónica, el sitemap y la imagen para compartir.
  site: 'https://oleo-hidraulica-bande.vercel.app',
  integrations: [sitemap()],
});

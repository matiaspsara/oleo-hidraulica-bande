// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: reemplazar por el dominio real una vez comprado/configurado.
  // Se usa para URLs canónicas, sitemap.xml y og:url.
  site: 'https://www.oleohidraulicabande.com.ar',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
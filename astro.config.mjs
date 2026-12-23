// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { DEMO, SITE_URL } from './src/config.ts';
import { revisarFotos } from './src/lib/validar-fotos.ts';

/** Controles de lanzamiento: fotos, modo demo y dominio. */
function controles() {
  return {
    name: 'bande-controles',
    hooks: {
      /** @param {{ command: string, logger: import('astro').AstroIntegrationLogger }} opts */
      'astro:config:setup': ({ command, logger }) => {
        const dir = fileURLToPath(new URL('./src/assets/fotos/', import.meta.url));
        const { errores, demos } = revisarFotos(dir);
        if (errores.length) {
          throw new Error(`\n\nProblema con las fotos:\n  - ${errores.join('\n  - ')}\n`);
        }
        if (command !== 'build') return;
        if (DEMO) {
          logger.warn(
            `MODO DEMO activo: todas las páginas llevan noindex.\n` +
              `  Fotos marcadas demo: true (${demos.length}): ${demos.join(', ') || 'ninguna'}`,
          );
        } else if (demos.length) {
          throw new Error(
            `\n\nDEMO=false pero quedan fotos de muestra: ${demos.join(', ')}.\n` +
              `Reemplazalas en src/assets/fotos/ y poné demo: false en src/data/fotos.ts.\n`,
          );
        }
        if (/example\.com|\.vercel\.app/.test(SITE_URL)) {
          logger.warn(
            `SITE_URL es ${SITE_URL} (provisoria). Cuando tengas dominio propio, cambialo en src/config.ts (o SITE_URL=https://... npm run build).`,
          );
        }
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always', format: 'directory' },
  integrations: [controles(), sitemap()],
});

// Configuración general del sitio. Es lo único que hay que tocar para lanzar.

function envBool(nombre: string, porDefecto: boolean): boolean {
  const valor = typeof process !== 'undefined' ? process.env[nombre] : undefined;
  if (valor === undefined || valor === '') return porDefecto;
  return !['false', '0', 'no'].includes(valor.toLowerCase());
}

/**
 * Modo demo: mientras sea `true`, todas las páginas llevan `noindex` y el build
 * lista las fotos que siguen marcadas `demo: true` en `src/data/fotos.ts`.
 * Con `false`, el build falla si queda alguna foto demo.
 * Se puede forzar desde la terminal: `DEMO=false npm run build`.
 */
export const DEMO = envBool('DEMO', true);

/**
 * URL pública, sin barra final. Por ahora la de Vercel; cambiala por el dominio
 * propio cuando esté. Mientras no sea un dominio propio, el build avisa.
 * También se puede pasar por terminal: `SITE_URL=https://midominio.com.ar npm run build`.
 */
export const SITE_URL = (process.env.SITE_URL || 'https://oleo-hidraulica-bande.vercel.app').replace(/\/+$/, '');

/** Tratamiento de color común para las fotos (más oscuras y frías). Apagalo con `false` para las fotos reales. */
export const TRATAR_FOTOS = true;

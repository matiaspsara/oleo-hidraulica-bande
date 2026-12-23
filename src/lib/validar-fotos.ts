// Revisión de fotos antes del build (la usa astro.config.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { SLOTS, FOTOS, EXTENSIONES } from '../data/fotos';

export function revisarFotos(dir: string): { errores: string[]; demos: string[] } {
  const archivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => !f.startsWith('.')) : [];
  const errores: string[] = [];

  for (const slot of SLOTS) {
    const encontrados = archivos.filter((f) => {
      const ext = path.extname(f).slice(1).toLowerCase();
      return path.basename(f, path.extname(f)) === slot && EXTENSIONES.includes(ext);
    });
    if (encontrados.length === 0) {
      const heic = archivos.find((f) => path.basename(f, path.extname(f)) === slot);
      errores.push(
        heic
          ? `Falta la foto "${slot}": "${heic}" no es un formato admitido. Exportala como JPG (${EXTENSIONES.join(', ')}).`
          : `Falta la foto "${slot}". Poné un archivo ${slot}.jpg (o .jpeg, .png, .webp) en src/assets/fotos/.`,
      );
    } else if (encontrados.length > 1) {
      errores.push(`La foto "${slot}" está repetida: ${encontrados.join(', ')}. Dejá un solo archivo.`);
    }
    if (!FOTOS[slot]) errores.push(`Faltan los datos de "${slot}" en src/data/fotos.ts.`);
  }

  const demos = SLOTS.filter((s) => FOTOS[s]?.demo);
  return { errores, demos };
}

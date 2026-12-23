// Revisión de fotos antes del build (la usa astro.config.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { SLOTS, SLOTS_OPCIONALES, FOTOS, EXTENSIONES, type Slot } from '../data/fotos';

export function revisarFotos(dir: string): { errores: string[]; demos: string[] } {
  const archivos = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => !f.startsWith('.')) : [];
  const errores: string[] = [];
  const presentes: Slot[] = [];

  const revisar = (slot: Slot, obligatorio: boolean) => {
    const encontrados = archivos.filter((f) => {
      const ext = path.extname(f).slice(1).toLowerCase();
      return path.basename(f, path.extname(f)) === slot && EXTENSIONES.includes(ext);
    });
    const otro = archivos.find((f) => path.basename(f, path.extname(f)) === slot && !encontrados.includes(f));
    if (encontrados.length > 1) {
      errores.push(`La foto "${slot}" está repetida: ${encontrados.join(', ')}. Dejá un solo archivo.`);
    } else if (encontrados.length === 0 && otro) {
      errores.push(`La foto "${slot}": "${otro}" no es un formato admitido. Exportala como JPG (${EXTENSIONES.join(', ')}).`);
    } else if (encontrados.length === 0 && obligatorio) {
      errores.push(`Falta la foto "${slot}". Poné un archivo ${slot}.jpg (o .jpeg, .png, .webp) en src/assets/fotos/.`);
    }
    if (encontrados.length === 1) presentes.push(slot);
    if (!FOTOS[slot]) errores.push(`Faltan los datos de "${slot}" en src/data/fotos.ts.`);
  };

  SLOTS.forEach((s) => revisar(s, true));
  SLOTS_OPCIONALES.forEach((s) => revisar(s, false));

  const demos = presentes.filter((s) => FOTOS[s]?.demo);
  return { errores, demos };
}

import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { FOTOS, type Slot } from '../data/fotos';

// Busca cada foto por nombre de archivo, sin importar la extensión.
const archivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

function encontrar(slot: Slot) {
  return Object.entries(archivos).filter(([ruta]) => ruta.split('/').pop()!.replace(/\.[^.]+$/, '') === slot);
}

/** Para fotos opcionales: true si hay un archivo para ese slot. */
export function hayFoto(slot: Slot): boolean {
  return encontrar(slot).length > 0;
}

export function imagenDe(slot: Slot): ImageMetadata {
  const encontrados = encontrar(slot);
  if (encontrados.length !== 1) {
    throw new Error(
      encontrados.length
        ? `La foto "${slot}" está repetida en src/assets/fotos/. Dejá un solo archivo.`
        : `Falta la foto "${slot}" en src/assets/fotos/.`,
    );
  }
  return encontrados[0][1].default;
}

type Formato = 'avif' | 'webp' | 'jpeg';
const CALIDAD: Record<Formato, number> = { avif: 52, webp: 68, jpeg: 74 };

export type Variante = { formato: Formato; srcset: string; src: string };

/** Genera los srcset recortados a una proporción, en AVIF, WebP y JPEG. */
export async function variantes(
  slot: Slot,
  proporcion: [number, number],
  anchos: number[],
  calidad: Partial<Record<Formato, number>> = {},
): Promise<Variante[]> {
  const img = imagenDe(slot);
  const foco = FOTOS[slot].foco;
  const [pw, ph] = proporcion;
  // Ancho máximo sin agrandar: limitado por el ancho y por el alto de la original.
  const maximo = Math.floor(Math.min(img.width, (img.height * pw) / ph));
  const lista = [...new Set(anchos.map((a) => Math.min(a, maximo)))];

  return Promise.all(
    (['avif', 'webp', 'jpeg'] as Formato[]).map(async (formato) => {
      const imgs = await Promise.all(
        lista.map((ancho) =>
          getImage({
            src: img,
            width: ancho,
            height: Math.round((ancho * ph) / pw),
            fit: 'cover',
            position: foco,
            format: formato,
            quality: calidad[formato] ?? CALIDAD[formato],
          }),
        ),
      );
      return {
        formato,
        srcset: imgs.map((r, i) => `${r.src} ${lista[i]}w`).join(', '),
        src: imgs[Math.min(1, imgs.length - 1)].src,
      };
    }),
  );
}

/** Héroe con dirección de arte: 3:4 en celulares (llena la pantalla), 16:9 desde 768px. */
export const MEDIA_ESCRITORIO = '(min-width: 768px)';
export async function variantesHero() {
  const [movil, escritorio] = await Promise.all([
    // Anchos de pantallas comunes a 2x (375, 414) para no bajar de más; la mitad
    // de abajo queda bajo el velo oscuro, así que alcanza una calidad algo menor.
    variantes('hero', [3, 4], [480, 640, 750, 828, 1080], { avif: 44, webp: 62 }),
    variantes('hero', [16, 9], [1024, 1440, 1920]),
  ]);
  return { movil, escritorio };
}

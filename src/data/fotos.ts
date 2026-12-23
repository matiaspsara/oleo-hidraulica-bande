// Datos de cada foto. El archivo de imagen va en src/assets/fotos/ con el nombre
// del slot y cualquier extensión (.jpg, .jpeg, .png, .webp): por ejemplo
// src/assets/fotos/mangueras.jpg. El build recorta, achica y convierte solo.
//
// Al poner una foto real del taller: cambiá `alt` por lo que se ve en la foto,
// ajustá `foco` si el recorte corta algo importante, poné `demo: false` y
// borrá `fuente` y `licencia` (o dejá "Propia").

export type Foco =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'left top'
  | 'right top'
  | 'left bottom'
  | 'right bottom';

export type DatosFoto = {
  /** Texto alternativo en español: describe solo lo que se ve. */
  alt: string;
  /** Punto que se conserva al recortar (mismo valor para el build y para CSS). */
  foco: Foco;
  /** De dónde salió la imagen. */
  fuente: string;
  licencia: string;
  /** true mientras sea una imagen de muestra y no del taller. */
  demo: boolean;
};

export const SLOTS = ['hero', 'mangueras', 'cilindros', 'hidrogruas', 'criques', 'taller-1', 'taller-2'] as const;
export type Slot = (typeof SLOTS)[number];

export const FOTOS: Record<Slot, DatosFoto> = {
  hero: {
    alt: 'Primer plano de mangueras hidráulicas con terminales y codos de acero',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/close-up-of-industrial-metal-machine-parts-36237165/ (Peter Dyllong; recortada y con grabados del metal difuminados)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
  mangueras: {
    alt: 'Mangueras hidráulicas con protector espiral sobre una máquina',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/industrial-machinery-with-spiral-yellow-hoses-36449539/ (recortada)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
  cilindros: {
    alt: 'Ilustración de un cilindro hidráulico con su vástago y mangueras',
    foco: 'center',
    fuente: 'Ilustración propia hecha para la demo (SVG en la paleta de la marca)',
    licencia: 'Propia',
    demo: true,
  },
  hidrogruas: {
    alt: 'Camión volcador con la caja levantada descargando piedras',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/construction-site-with-dump-truck-tipping-stones-35177799/ (texto del guardabarros difuminado)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
  criques: {
    alt: 'Ilustración de un crique carro hidráulico',
    foco: 'center',
    fuente: 'Ilustración propia hecha para la demo (SVG en la paleta de la marca)',
    licencia: 'Propia',
    demo: true,
  },
  'taller-1': {
    alt: 'Interior de un taller con tornos y bancos de trabajo',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/a-large-machine-shop-with-many-machines-and-tools-18569750/ (recortada sin carteles)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
  'taller-2': {
    alt: 'Llaves combinadas sobre un banco de trabajo',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/close-up-photograph-of-wrenches-7540627/ (recortada y con marca difuminada)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
};

/** Fotos de la sección "El taller". Para sumar una, agregá 'taller-3' a SLOTS y sus datos a FOTOS. */
export const FOTOS_TALLER = SLOTS.filter((s) => s.startsWith('taller-'));

export const EXTENSIONES = ['jpg', 'jpeg', 'png', 'webp'];

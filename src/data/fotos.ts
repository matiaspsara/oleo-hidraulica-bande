// Datos de cada foto. El archivo de imagen va en src/assets/fotos/ con el nombre
// del slot y cualquier extensión (.jpg, .jpeg, .png, .webp): por ejemplo
// src/assets/fotos/mangueras.jpg. El build recorta, achica y convierte solo.
//
// Al poner una foto real del taller: cambiá `alt` por lo que se ve en la foto,
// ajustá `foco` si el recorte corta algo importante, poné `demo: false` y
// borrá `fuente` y `licencia` (o dejá "Propia").
//
// La foto "frente" (frente del taller) es opcional: si no hay archivo
// frente.jpg, la sección de horarios y ubicación no muestra foto.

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

/** Fotos obligatorias: el build falla si falta alguna. */
export const SLOTS = ['hero', 'mangueras', 'cilindros', 'hidrogruas', 'criques', 'taller-1', 'taller-2'] as const;
/** Fotos opcionales: si no hay archivo, la página no muestra nada en ese lugar. */
export const SLOTS_OPCIONALES = ['frente'] as const;
export type SlotObligatorio = (typeof SLOTS)[number];
export type SlotOpcional = (typeof SLOTS_OPCIONALES)[number];
export type Slot = SlotObligatorio | SlotOpcional;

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
    alt: 'Cilindro hidráulico en la morsa, con el vástago pulido y la manguera conectada',
    foco: 'center',
    fuente: 'Foto del taller (fotos/vastago-cilindro-pulido.jpg, recortada; marca de la morsa difuminada)',
    licencia: 'Propia',
    demo: false,
  },
  hidrogruas: {
    alt: 'Camión volcador con la caja levantada descargando piedras',
    foco: 'center',
    fuente: 'https://www.pexels.com/photo/construction-site-with-dump-truck-tipping-stones-35177799/ (texto del guardabarros difuminado)',
    licencia: 'Licencia Pexels: uso comercial gratuito, sin atribución',
    demo: true,
  },
  criques: {
    alt: 'Prensa hidráulica de banco con bomba manual y manómetro',
    foco: 'center',
    fuente: 'Foto del taller (fotos/prensa-hidraulica-equipo.jpg, recortada; cartel y etiqueta del fondo difuminados)',
    licencia: 'Propia',
    demo: false,
  },
  'taller-1': {
    alt: 'Interior del taller con estanterías de repuestos y una pieza mecanizada en primer plano',
    foco: 'center',
    fuente: 'Foto del taller (fotos/taller-banco-trabajo.jpg, recortada)',
    licencia: 'Propia',
    demo: false,
  },
  'taller-2': {
    alt: 'Pistón recién torneado en el torno, con viruta en la bancada',
    foco: 'center',
    fuente: 'Foto del taller (fotos/mecanizado-piston-torno.jpg, recortada)',
    licencia: 'Propia',
    demo: false,
  },
  frente: {
    alt: 'Frente del taller en Av. Libertador 2241, Moreno',
    foco: 'center',
    fuente: 'Foto del taller',
    licencia: 'Propia',
    demo: false,
  },
};

/** Fotos de la sección "El taller". Para sumar una, agregá 'taller-3' a SLOTS y sus datos a FOTOS. */
export const FOTOS_TALLER = SLOTS.filter((s) => s.startsWith('taller-'));

export const EXTENSIONES = ['jpg', 'jpeg', 'png', 'webp'];

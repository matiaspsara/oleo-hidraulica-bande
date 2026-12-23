// Única fuente de verdad del negocio. La página, los links y los datos
// estructurados (JSON-LD) se generan desde acá. No importar nada en este archivo:
// también lo usa scripts/test-horarios.ts desde Node.

export const NEGOCIO = {
  nombre: 'Oleo Hidráulica Bande',
  telefonoVisible: '11-6800-0989',
  /** Formato internacional E.164, usado en tel:, wa.me y JSON-LD. */
  telefonoE164: '+5491168000989',
  email: 'oleohidraulicabande@gmail.com',
  direccion: {
    calle: 'Av. Libertador 2241',
    localidad: 'Moreno',
    provincia: 'Provincia de Buenos Aires',
    /** Región para schema.org */
    region: 'Buenos Aires',
    pais: 'Argentina',
    paisCodigo: 'AR',
    codigoPostal: 'B1744AZZ',
  },
  /** Ubicación confirmada en Google Maps (ficha del taller). */
  mapa: {
    /** Link de "Cómo llegar": abre la ruta hasta el taller. */
    comoLlegar:
      'https://www.google.com/maps/dir/?api=1&destination=Oleo%20Hidr%C3%A1ulica%20Bande%2C%20Av.%20del%20Libertador%202241%2C%20Moreno&destination_place_id=ChIJ64X3C0SVvJURwKCkKsXul2g',
    /** Ficha del taller en Google Maps (JSON-LD hasMap). */
    ficha:
      'https://www.google.com/maps/search/?api=1&query=Oleo%20Hidr%C3%A1ulica%20Bande&query_place_id=ChIJ64X3C0SVvJURwKCkKsXul2g',
    latitud: -34.6258839,
    longitud: -58.7770376,
  },
  zonaHoraria: 'America/Argentina/Buenos_Aires',
} as const;

export const DIRECCION_CORTA = `${NEGOCIO.direccion.calle}, ${NEGOCIO.direccion.localidad}`;

/**
 * Horario por día de la semana (0 = domingo … 6 = sábado), en hora de Buenos Aires.
 * Cada tramo es [apertura, cierre] en formato HH:MM.
 */
export type Tramo = readonly [string, string];
export const HORARIO: Record<number, readonly Tramo[]> = {
  0: [],
  1: [['08:30', '12:00'], ['14:00', '17:00']],
  2: [['08:30', '12:00'], ['14:00', '17:00']],
  3: [['08:30', '12:00'], ['14:00', '17:00']],
  4: [['08:30', '12:00'], ['14:00', '17:00']],
  5: [['08:30', '12:00'], ['14:00', '17:00']],
  6: [['08:30', '12:00']],
};

/** Filas para mostrar el horario (tabla, footer). */
export const HORARIO_VISIBLE = [
  { dias: 'Lunes a viernes', tramos: ['8:30 a 12:00', '14:00 a 17:00'] },
  { dias: 'Sábados', tramos: ['8:30 a 12:00'] },
  { dias: 'Domingos', tramos: [] as string[] },
] as const;

export const HORARIO_RESUMEN = ['Lun a vie 8:30 a 12:00 y 14:00 a 17:00', 'Sáb 8:30 a 12:00'] as const;

export const MENSAJE_GENERAL = 'Hola, quiero consultar por un trabajo hidráulico. Les mando una foto.';

export type Servicio = {
  id: string;
  /** Nombre del servicio tal como figura en el folleto (para JSON-LD). */
  nombre: string;
  titulo: string;
  texto: string;
  link: string;
  /** Texto oculto que completa el link para lectores de pantalla, si el visible se repite. */
  linkExtra?: string;
  mensaje: string;
  icono: 'manguera' | 'cilindro' | 'grua' | 'crique' | 'manguera-ac' | 'sello' | 'conexion' | 'neumatico';
  /** Slot de foto de src/data/fotos.ts, si lleva foto. */
  foto?: 'mangueras' | 'cilindros' | 'hidrogruas' | 'criques';
};

// Ordenados por urgencia, no por el orden del folleto.
export const SERVICIOS: Servicio[] = [
  {
    id: 'mangueras-hidraulicas',
    nombre: 'Armado de mangueras en el acto',
    titulo: 'Armado de mangueras hidráulicas en el acto',
    texto: '¿Se reventó una manguera? Traela y te armamos la nueva en el momento.',
    link: 'Consultar por una manguera',
    mensaje: 'Hola, necesito armar una manguera hidráulica. Les mando una foto y las medidas.',
    icono: 'manguera',
    foto: 'mangueras',
  },
  {
    id: 'cilindros-hidraulicos',
    nombre: 'Fabricación y reparación de cilindros hidráulicos',
    titulo: 'Fabricación y reparación de cilindros hidráulicos',
    texto: 'Reparamos cilindros que pierden aceite o no hacen fuerza. También los fabricamos.',
    link: 'Consultar por un cilindro',
    mensaje: 'Hola, quiero consultar por un cilindro hidráulico para reparar o fabricar. Les mando una foto.',
    icono: 'cilindro',
    foto: 'cilindros',
  },
  {
    id: 'hidrogruas-volcadores-bateas',
    nombre: 'Reparación de hidrogrúas, volcadores y bateas',
    titulo: 'Reparación de hidrogrúas, volcadores y bateas',
    texto: 'Reparación del sistema hidráulico de tu camión o equipo.',
    link: 'Consultar por un equipo',
    mensaje: 'Hola, quiero consultar por la reparación hidráulica de una hidrogrúa, volcador o batea. Les mando una foto.',
    icono: 'grua',
    foto: 'hidrogruas',
  },
  {
    id: 'criques-zorras-prensas',
    nombre: 'Reparación de criques, zorras y prensas',
    titulo: 'Reparación de criques, zorras y prensas',
    texto: '¿No levanta, se baja solo o pierde aceite? Traelo al taller.',
    link: 'Consultar por una reparación',
    mensaje: 'Hola, quiero consultar por la reparación de un crique, zorra o prensa. Les mando una foto.',
    icono: 'crique',
    foto: 'criques',
  },
  {
    id: 'mangueras-aire-acondicionado-direccion',
    nombre: 'Armado de mangueras de A/C y dirección hidráulica',
    titulo: 'Mangueras de aire acondicionado y dirección hidráulica',
    texto: 'Armado de mangueras de A/C y de dirección hidráulica.',
    link: 'Consultar por A/C o dirección',
    mensaje: 'Hola, necesito armar una manguera de aire acondicionado o de dirección hidráulica. Les mando una foto.',
    icono: 'manguera-ac',
  },
  {
    id: 'sellos-hidraulicos',
    nombre: 'Sellos hidráulicos',
    titulo: 'Sellos hidráulicos',
    texto: 'Traé la muestra o mandanos las medidas por WhatsApp.',
    link: 'Consultar por sellos',
    mensaje: 'Hola, necesito sellos hidráulicos. Les mando una foto de la muestra y las medidas.',
    icono: 'sello',
  },
  {
    id: 'accesorios-hidraulicos',
    nombre: 'Accesorios hidráulicos',
    titulo: 'Accesorios hidráulicos',
    texto: 'Conexiones y accesorios para circuitos hidráulicos.',
    link: 'Consultar por accesorios',
    linkExtra: 'hidráulicos',
    mensaje: 'Hola, quiero consultar por accesorios hidráulicos. Les mando una foto de lo que necesito.',
    icono: 'conexion',
  },
  {
    id: 'accesorios-neumaticos',
    nombre: 'Accesorios neumáticos',
    titulo: 'Accesorios neumáticos',
    texto: 'Conexiones y accesorios para circuitos de aire comprimido.',
    link: 'Consultar por accesorios',
    linkExtra: 'neumáticos',
    mensaje: 'Hola, quiero consultar por accesorios neumáticos. Les mando una foto de lo que necesito.',
    icono: 'neumatico',
  },
];

export const PREGUNTAS = [
  {
    p: '¿Arman mangueras hidráulicas en el momento?',
    r: `Sí, armamos mangueras en el acto en el taller de ${DIRECCION_CORTA}.`,
  },
  {
    p: '¿Reparan cilindros hidráulicos o solo los fabrican?',
    r: 'Las dos cosas: fabricamos y reparamos cilindros hidráulicos.',
  },
  { p: '¿Trabajan con camiones?', r: 'Sí, reparamos hidrogrúas, volcadores y bateas.' },
  {
    p: '¿Hacen mangueras para autos?',
    r: 'Sí, armamos mangueras de aire acondicionado y de dirección hidráulica.',
  },
  { p: '¿Atienden los sábados?', r: 'Sí, los sábados de 8:30 a 12:00.' },
] as const;

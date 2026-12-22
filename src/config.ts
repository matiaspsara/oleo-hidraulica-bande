// Datos del negocio y enlaces. Todo lo que cambia seguido se edita acá.
// El dominio se cambia en astro.config.mjs ("site").

export const negocio = {
  nombre: 'Oleohidráulica Bande',
  telefono: '11-6800-0989',
  telefonoLink: '+5491168000989',
  whatsapp: '5491168000989',
  email: 'oleohidraulicabande@gmail.com',
  calle: 'Av. Libertador 2241',
  codigoPostal: 'B1744AZZ',
  localidad: 'Moreno',
  provincia: 'Buenos Aires',
  pais: 'Argentina',
};

// Minutos desde las 0:00, por día (0 = domingo). De acá salen la tabla,
// el cartel de "Abierto ahora" y los horarios para Google.
const semana = [[510, 720], [840, 1020]];
export const horarios: number[][][] = [[], semana, semana, semana, semana, semana, [[510, 720]]];

// Ficha existente en Google Maps, donde figura como "Hidraulica Bande".
// Sale del enlace https://share.google/76eUc25HqXXPEUShZ. Se verificó que tiene
// la misma dirección y el mismo teléfono (diciembre de 2026).
const CID = '7536755032019214528';
const PLACE_ID = 'ChIJ64X3C0SVvJURwKCkKsXul2g';
// Enlace para compartir la ficha: es el del botón "Ver ficha en Google".
export const GOOGLE_FICHA_URL = 'https://share.google/76eUc25HqXXPEUShZ';
// La misma ficha, abierta en Google Maps. Se usa en los datos para buscadores.
export const GOOGLE_MAPS_URL = `https://www.google.com/maps?cid=${CID}`;
export const COMO_LLEGAR_URL = `https://www.google.com/maps/dir/?api=1&destination=Av.+Libertador+2241%2C+Moreno%2C+Buenos+Aires&destination_place_id=${PLACE_ID}`;
export const MAPA_EMBEBIDO_URL = `https://www.google.com/maps?cid=${CID}&hl=es-419&output=embed`;

// Enlace directo para dejar una reseña (Perfil de Empresa > Pedir reseñas).
// Mientras esté vacío, la página no muestra el botón. No usar el enlace de Maps.
export const GOOGLE_REVIEW_URL = '';

// ID de Google Analytics 4 ("G-..."). Vacío: no se carga ningún script de medición.
export const GA4_ID = '';

// Datos que tiene que confirmar Lucho. Cada uno aparece en
// la presentación del taller recién cuando deja de estar vacío.
export const porConfirmar = {
  experiencia: '',
  equipo: '',
  taller: '',
  garantia: '',
  clientes: '',
};

const mensajes = {
  general: 'Hola, quiero hacer una consulta.',
  foto: 'Hola, quiero hacer una consulta. Te envío una foto de la pieza o del equipo.',
  manguera: 'Hola, quiero consultar por una manguera hidráulica. Te envío fotos de ambas puntas y te cuento en qué equipo se utiliza.',
  vehiculo: 'Hola, quiero consultar por una manguera de aire acondicionado o dirección hidráulica. Te paso marca, modelo y año del vehículo.',
  cilindro: 'Hola, tengo una consulta por un cilindro hidráulico. Te envío unas fotos y te cuento qué problema presenta.',
  camion: 'Hola, quiero consultar por una reparación hidráulica de un camión. Te cuento qué equipo tengo y cuál es el problema.',
  crique: 'Hola, tengo un crique/zorra hidráulica con una falla. Te cuento qué le pasa para consultar por la reparación.',
  accesorio: 'Hola, quiero consultar por un accesorio o repuesto hidráulico. Te envío una foto de la pieza.',
};
export type Mensaje = keyof typeof mensajes;

export const linkWhatsApp = (m: Mensaje = 'general') =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensajes[m])}`;

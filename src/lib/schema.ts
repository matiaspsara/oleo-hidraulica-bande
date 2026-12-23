import { NEGOCIO, SERVICIOS, HORARIO } from '../data/negocio';
import { SITE_URL } from '../config';

const DIAS_SCHEMA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Agrupa los días con el mismo horario y emite un bloque por tramo (mañana y tarde por separado). */
function horarios() {
  const grupos = new Map<string, { dias: string[]; tramos: readonly (readonly [string, string])[] }>();
  for (const [dia, tramos] of Object.entries(HORARIO)) {
    if (!tramos.length) continue;
    const clave = JSON.stringify(tramos);
    const g = grupos.get(clave) ?? { dias: [], tramos };
    g.dias.push(DIAS_SCHEMA[Number(dia)]);
    grupos.set(clave, g);
  }
  return [...grupos.values()].flatMap(({ dias, tramos }) =>
    tramos.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dias, opens, closes })),
  );
}

export function localBusiness() {
  const url = `${SITE_URL}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${url}#negocio`,
    name: NEGOCIO.nombre,
    url,
    telephone: NEGOCIO.telefonoE164,
    email: NEGOCIO.email,
    image: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/icon-512.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: NEGOCIO.direccion.calle,
      addressLocality: NEGOCIO.direccion.localidad,
      addressRegion: NEGOCIO.direccion.region,
      postalCode: NEGOCIO.direccion.codigoPostal,
      addressCountry: NEGOCIO.direccion.paisCodigo,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: NEGOCIO.mapa.latitud,
      longitude: NEGOCIO.mapa.longitud,
    },
    hasMap: NEGOCIO.mapa.ficha,
    openingHoursSpecification: horarios(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: SERVICIOS.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.nombre, url: `${url}#${s.id}` },
      })),
    },
  };
}

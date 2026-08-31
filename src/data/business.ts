// Fuente única de datos del negocio — tomados de datos-taller.md
// Cambiar acá impacta Header, Footer, Contact, WhatsAppButton y el JSON-LD del Layout.

export const business = {
  name: "Oleo Hidráulica Bande",
  legalName: "Oleo Hidráulica Bande",
  tagline: "Cilindros hidráulicos, mangueras y repuestos en el acto",
  phoneDisplay: "11 6800-0989",
  phoneTel: "+541168000989", // formato E.164 para llamadas (tel:)
  whatsappNumber: "5491168000989", // con el 9 de celular, requerido por wa.me
  email: "oleohidraulicabande@gmail.com",
  address: {
    street: "Av. Libertador 2241",
    locality: "Moreno",
    region: "Buenos Aires",
    country: "AR",
    full: "Av. Libertador 2241, Moreno, Buenos Aires",
  },
  // TODO: reemplazar por coordenadas exactas del local (Google Maps → "Compartir" → link con lat/long)
  geo: {
    lat: -34.6480,
    lng: -58.7899,
  },
  hours: [
    { days: "Lunes a Viernes", ranges: ["8:30 a 12:00 hs", "14:00 a 17:00 hs"] },
    { days: "Sábados", ranges: ["8:30 a 12:00 hs"] },
  ],
  // Para JSON-LD (formato schema.org openingHoursSpecification)
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "12:00" },
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "14:00", closes: "17:00" },
    { days: ["Saturday"], opens: "08:30", closes: "12:00" },
  ],
  areaServed: [
    "Moreno",
    "San Miguel",
    "Los Polvorines",
    "José C. Paz",
    "Ituzaingó",
    "Merlo",
    "Zona Oeste GBA",
    "Zona Noroeste GBA",
  ],
} as const;

export type Service = {
  title: string;
  description: string;
  icon: string;
  keyword: string;
  photo: string; // nombre de archivo en src/assets/fotos/
  photoAlt: string;
};

// Servicios reales del taller (datos-taller.md), con copy ampliado para SEO on-page.
export const services: Service[] = [
  {
    title: "Fabricación y reparación de cilindros hidráulicos",
    description:
      "Fabricamos y reparamos cilindros hidráulicos a medida: camisas, vástagos, sellos y prensado, con repuestos de calidad.",
    icon: "Cylinder",
    keyword: "cilindro hidráulico",
    photo: "reparacion-cilindro-hidraulico-torno.jpg",
    photoAlt: "Cilindro hidráulico montado en torno durante una reparación en el taller",
  },
  {
    title: "Armado de mangueras en el acto",
    description:
      "Armado de mangueras hidráulicas al instante mientras esperás, con prensado profesional y stock de terminales.",
    icon: "Cable",
    keyword: "reparación de mangueras",
    photo: "manguera-hidraulica-conexion.jpg",
    photoAlt: "Manguera hidráulica con conexión armada en el taller",
  },
  {
    title: "Reparación de hidrogrúas, volcadores y bateas",
    description:
      "Service y reparación de sistemas hidráulicos de hidrogrúas, volcadores y bateas para transporte y obra.",
    icon: "Truck",
    keyword: "reparación de hidrogrúas",
    photo: "gato-hidraulico-taller.jpg",
    photoAlt: "Equipo hidráulico de elevación reparado en el taller",
  },
  {
    title: "Reparación de criques, zorras y prensas",
    description:
      "Diagnóstico y reparación de criques, zorras hidráulicas y prensas industriales de todo tipo y capacidad.",
    icon: "ArrowUpDown",
    keyword: "reparación de criques y zorras",
    photo: "prensa-hidraulica-equipo.jpg",
    photoAlt: "Prensa hidráulica de taller lista para reparación de componentes",
  },
  {
    title: "Sellos hidráulicos",
    description:
      "Venta y colocación de sellos hidráulicos y kits de sellado para cilindros y componentes de todas las medidas.",
    icon: "Disc3",
    keyword: "sellos hidráulicos",
    photo: "reten-hidraulico-detalle.jpg",
    photoAlt: "Detalle de retén y sello hidráulico de cilindro",
  },
  {
    title: "Accesorios hidráulicos",
    description:
      "Amplio stock de accesorios hidráulicos: racores, adaptadores, válvulas y conexiones para todo tipo de equipo.",
    icon: "Settings2",
    keyword: "accesorios hidráulicos",
    photo: "accesorios-sellos-nylon.jpg",
    photoAlt: "Stock de accesorios y sellos hidráulicos en el taller",
  },
  {
    title: "Accesorios neumáticos",
    description:
      "Accesorios neumáticos y componentes para circuitos de aire comprimido, industriales y de servicio pesado.",
    icon: "Wind",
    keyword: "accesorios neumáticos",
    photo: "variedad-retenes-orings.jpg",
    photoAlt: "Variedad de retenes y o-rings para accesorios neumáticos e hidráulicos",
  },
  {
    title: "Mangueras A/C y dirección hidráulica",
    description:
      "Armado de mangueras de aire acondicionado y dirección hidráulica para vehículos particulares y de carga.",
    icon: "AirVent",
    keyword: "mangueras de dirección hidráulica",
    photo: "retenes-y-sellos-hidraulicos.jpg",
    photoAlt: "Repuestos y sellos para mangueras de dirección hidráulica",
  },
];

import { NEGOCIO, MENSAJE_GENERAL } from '../data/negocio';

const numero = NEGOCIO.telefonoE164.replace(/\D/g, '');

export const linkTel = `tel:${NEGOCIO.telefonoE164}`;
export const linkEmail = `mailto:${NEGOCIO.email}`;
export const linkMapa = NEGOCIO.mapa.comoLlegar;

export function linkWhatsApp(mensaje: string = MENSAJE_GENERAL): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

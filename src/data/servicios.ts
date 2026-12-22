import { fotos } from './fotos';
import type { Mensaje } from '../config';

export const servicios: { foto: (typeof fotos)[keyof typeof fotos]; nombre: string; problema: string; texto: string; boton: string; mensaje: Mensaje }[] = [
  { foto: fotos.manguera, nombre: 'Mangueras hidráulicas', problema: 'Se reventó, pierde o está gastada.', texto: 'Armamos y reemplazamos mangueras según lo que pide el equipo. Traé la usada como muestra o mandanos fotos de las dos puntas.', boton: 'Consultar por una manguera', mensaje: 'manguera' },
  { foto: fotos.cilindros, nombre: 'Cilindros hidráulicos', problema: 'Pierde aceite o no sostiene la carga.', texto: 'Reparamos cilindros y también los fabricamos a medida, según las características del equipo.', boton: 'Consultar por un cilindro', mensaje: 'cilindro' },
  { foto: fotos.cilindroGrande, nombre: 'Hidrogrúas, volcadores y bateas', problema: 'La caja no levanta o la grúa perdió fuerza.', texto: 'Reparamos el sistema hidráulico de equipos montados sobre camiones. La recepción se coordina antes.', boton: 'Consultar por un camión', mensaje: 'camion' },
  { foto: fotos.prensa, nombre: 'Criques, zorras y prensas', problema: 'Levanta y se baja solo, o no levanta.', texto: 'Revisamos y reparamos criques hidráulicos, zorras y prensas de taller.', boton: 'Consultar por un crique', mensaje: 'crique' },
  { foto: fotos.conexion, nombre: 'Accesorios hidráulicos', problema: 'Falta una conexión o no sabés la rosca.', texto: 'Conexiones, terminales y componentes para instalaciones hidráulicas. Traé la pieza vieja, aunque esté rota.', boton: 'Consultar por accesorios', mensaje: 'accesorio' },
  { foto: fotos.sellos, nombre: 'Accesorios neumáticos y sellos', problema: 'Pierde aire o hay que cambiar un sello.', texto: 'Conexiones y componentes para líneas de aire, y sellos para distintos equipos.', boton: 'Consultar por un sello', mensaje: 'accesorio' },
];

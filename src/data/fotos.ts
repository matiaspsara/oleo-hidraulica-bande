// Todas las fotos de la página. Para reemplazar una, dejar el archivo nuevo en
// src/assets/fotos/ y cambiar acá el import y el texto alternativo.
// Astro genera los tamaños y el formato WebP al compilar.
import portada from '../assets/fotos/vastago-cilindro-pulido.jpg';
import manguera from '../assets/fotos/recortes/manguera-en-cilindro.jpg';
import conexion from '../assets/fotos/recortes/conexion-hidraulica.jpg';
import sellos from '../assets/fotos/recortes/sellos-en-banco.jpg';
import cilindros from '../assets/fotos/cilindros-hidraulicos-en-taller.jpg';
import cilindroGrande from '../assets/fotos/vastago-cilindro-banco-trabajo.jpg';
import prensa from '../assets/fotos/prensa-hidraulica-equipo.jpg';
import cilindroVertical from '../assets/fotos/cilindro-hidraulico-vertical.jpg';
import reparado from '../assets/fotos/cilindro-reparado-identificado.jpg';
import armado from '../assets/fotos/recortes/cilindro-armado.jpg';
import nylon from '../assets/fotos/accesorios-sellos-nylon.jpg';
import bomba from '../assets/fotos/reparacion-caja-reductora.jpg';
import roscada from '../assets/fotos/reten-hidraulico-detalle.jpg';
import banco from '../assets/fotos/banco-pruebas-hidraulico.jpg';
import tapaAntes from '../assets/fotos/pieza-desgastada-antes-reparacion.jpg';
import tapaDespues from '../assets/fotos/pieza-nueva-despues-reparacion.jpg';
import taller from '../assets/fotos/eje-largo-mecanizado.jpg';
import torno from '../assets/fotos/reparacion-cilindro-hidraulico-torno.jpg';

export const fotos = {
  portada: { src: portada, alt: 'Cilindro hidráulico con el vástago pulido y una manguera conectada, sobre la morsa del taller' },
  manguera: { src: manguera, alt: 'Manguera hidráulica conectada a un cilindro' },
  conexion: { src: conexion, alt: 'Codo y conexión hidráulica roscados en un cilindro' },
  sellos: { src: sellos, alt: 'Sellos y pistones de cilindros hidráulicos sobre el banco de trabajo' },
  cilindros: { src: cilindros, alt: 'Camisa y vástago de un cilindro hidráulico desarmado, con el torno al fondo' },
  cilindroGrande: { src: cilindroGrande, alt: 'Cilindro hidráulico de gran tamaño apoyado sobre caballetes en el taller' },
  prensa: { src: prensa, alt: 'Prensa hidráulica manual con manómetro' },
  cilindroVertical: { src: cilindroVertical, alt: 'Cilindro hidráulico con tensores, parado sobre el banco de trabajo' },
  taller: { src: taller, alt: 'Interior del taller, con un vástago largo sobre el banco y el portón abierto al fondo' },
};

// Galería "Trabajos realizados". "ancha" ocupa dos columnas: usarla con fotos horizontales.
export const trabajos = [
  { src: reparado, categoria: 'Reparación de cilindros', texto: 'Cilindro con la reparación anotada en el cuerpo.', alt: 'Cilindro hidráulico negro con la palabra reparado escrita a mano' },
  { src: armado, categoria: 'Reparación de cilindros', texto: 'Cabezal y punta roscada de un cilindro armado.', alt: 'Cabezal de un cilindro hidráulico armado, con sus tornillos y la punta del vástago roscada' },
  { src: nylon, categoria: 'Componentes', texto: 'Piezas de nylon torneadas, con sus sellos.', alt: 'Piezas de nylon blanco con aros de goma negros', ancha: true },
  { src: bomba, categoria: 'Componentes', texto: 'Bomba hidráulica doble sobre el banco.', alt: 'Bomba hidráulica doble suspendida con una cadena sobre un banco metálico', ancha: true },
  { src: roscada, categoria: 'Componentes', texto: 'Pieza roscada de un cilindro, mecanizada.', alt: 'Mano sosteniendo una pieza de acero roscada y mecanizada' },
  { src: banco, categoria: 'Equipamiento', texto: 'Banco con manómetros para pruebas de presión.', alt: 'Banco de pruebas azul con dos manómetros' },
  { src: tapaAntes, categoria: 'Recuperación de piezas', texto: 'Tapa con soldadura de aporte, antes de mecanizar.', alt: 'Tapa metálica con una soldadura en el borde, montada en una máquina' },
  { src: tapaDespues, categoria: 'Recuperación de piezas', texto: 'Tapa con el borde ya mecanizado.', alt: 'Tapa metálica con el borde mecanizado y liso' },
  { src: torno, categoria: 'Mecanizado', texto: 'Pieza montada en el torno del taller.', alt: 'Pieza cilíndrica de gran diámetro montada en un torno', ancha: true },
];

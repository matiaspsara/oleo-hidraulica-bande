// Único JavaScript de la página: estado "abierto ahora", barra móvil y eventos.
import { calcularEstado } from '../lib/horario';
import { HORARIO, NEGOCIO } from '../data/negocio';

// 1. Estado abierto/cerrado en hora de Buenos Aires.
function actualizarEstado() {
  const { abierto, texto } = calcularEstado(new Date(), HORARIO, NEGOCIO.zonaHoraria);
  document.querySelectorAll<HTMLElement>('[data-estado]').forEach((el) => {
    el.textContent = texto;
    el.parentElement?.setAttribute('data-abierto', abierto ? 'si' : 'no');
  });
}
actualizarEstado();
setInterval(actualizarEstado, 60_000);

// 2. Barra móvil: visible cuando los botones del héroe ya no se ven.
const barra = document.querySelector<HTMLElement>('[data-barra]');
const botonesHero = document.querySelector('[data-hero-botones]');
if (barra) {
  if (botonesHero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      barra.toggleAttribute('data-visible', !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(botonesHero);
  } else {
    barra.setAttribute('data-visible', '');
  }
}

// 3. Eventos de contacto: se reenvían a la herramienta de analítica si hay una.
//    data-event="accion:seccion[:servicio]". Sin analítica configurada, no hace nada.
type Ventana = Window & {
  gtag?: (...a: unknown[]) => void;
  plausible?: (e: string, o?: object) => void;
  dataLayer?: object[];
};
document.addEventListener('click', (ev) => {
  const el = (ev.target as Element).closest<HTMLElement>('[data-event]');
  if (!el) return;
  const [accion, seccion, servicio] = (el.dataset.event ?? '').split(':');
  const datos = { seccion, servicio };
  const w = window as Ventana;
  if (w.gtag) w.gtag('event', accion, datos);
  else if (w.plausible) w.plausible(accion, { props: datos });
  else if (w.dataLayer) w.dataLayer.push({ event: accion, ...datos });
});

// Prueba del estado "abierto ahora". Uso: npm run test:horarios
// Las fechas se arman en hora de Buenos Aires (UTC-3) y se evalúan con la
// zona horaria del taller, así que el resultado no depende del equipo.
import { calcularEstado } from '../src/lib/horario.ts';
import { HORARIO, NEGOCIO } from '../src/data/negocio.ts';

// 2026-12-22 es martes.
const casos: [string, string, boolean, string][] = [
  ['Martes 10:00', '2026-12-22T10:00:00-03:00', true, 'Abierto ahora. Cierra a las 12:00'],
  ['Martes 08:00', '2026-12-22T08:00:00-03:00', false, 'Cerrado ahora. Abre hoy a las 8:30'],
  ['Martes 08:30', '2026-12-22T08:30:00-03:00', true, 'Abierto ahora. Cierra a las 12:00'],
  ['Martes 12:00', '2026-12-22T12:00:00-03:00', false, 'Cerrado ahora. Abre a las 14:00'],
  ['Martes 13:00', '2026-12-22T13:00:00-03:00', false, 'Cerrado ahora. Abre a las 14:00'],
  ['Martes 16:59', '2026-12-22T16:59:00-03:00', true, 'Abierto ahora. Cierra a las 17:00'],
  ['Martes 17:00', '2026-12-22T17:00:00-03:00', false, 'Cerrado ahora. Abre mañana a las 8:30'],
  ['Viernes 18:00', '2026-12-25T18:00:00-03:00', false, 'Cerrado ahora. Abre mañana a las 8:30'],
  ['Sábado 11:00', '2026-12-26T11:00:00-03:00', true, 'Abierto ahora. Cierra a las 12:00'],
  ['Sábado 15:00', '2026-12-26T15:00:00-03:00', false, 'Cerrado ahora. Abre el lunes a las 8:30'],
  ['Domingo 12:00', '2026-12-27T12:00:00-03:00', false, 'Cerrado ahora. Abre el lunes a las 8:30'],
  ['Lunes 00:30', '2026-12-28T00:30:00-03:00', false, 'Cerrado ahora. Abre hoy a las 8:30'],
];

let fallas = 0;
console.log(`Zona horaria del equipo: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
for (const [nombre, iso, abierto, texto] of casos) {
  const r = calcularEstado(new Date(iso), HORARIO, NEGOCIO.zonaHoraria);
  const ok = r.abierto === abierto && r.texto === texto;
  if (!ok) fallas++;
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${nombre.padEnd(14)} -> ${r.texto}${ok ? '' : `  (esperado: ${texto})`}`);
}
if (fallas) {
  console.error(`\n${fallas} caso(s) fallaron.`);
  process.exit(1);
}
console.log('\nTodos los casos pasan.');

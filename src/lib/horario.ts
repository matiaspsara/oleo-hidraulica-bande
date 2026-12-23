// Estado "abierto ahora" calculado siempre en la zona horaria del taller,
// no en la del visitante. Sin dependencias: lo usan el navegador y los tests.

export type Tramo = readonly [string, string];
export type Horario = Record<number, readonly Tramo[]>;

export type Estado = { abierto: boolean; texto: string };

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIA_NUM: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function aMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function hora(hhmm: string): string {
  // "08:30" -> "8:30"
  return hhmm.replace(/^0/, '');
}

/** Día de la semana y minutos desde la medianoche en la zona horaria indicada. */
export function horaLocal(fecha: Date, zona: string): { dia: number; minutos: number } {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: zona,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha);
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? '';
  return { dia: DIA_NUM[get('weekday')], minutos: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function calcularEstado(fecha: Date, horario: Horario, zona: string): Estado {
  const { dia, minutos } = horaLocal(fecha, zona);

  for (const [abre, cierra] of horario[dia] ?? []) {
    if (minutos >= aMinutos(abre) && minutos < aMinutos(cierra)) {
      return { abierto: true, texto: `Abierto ahora. Cierra a las ${hora(cierra)}` };
    }
  }

  // Próxima apertura: primero hoy, después los días siguientes.
  const hoy = (horario[dia] ?? []).find(([abre]) => aMinutos(abre) > minutos);
  if (hoy) {
    const primero = aMinutos((horario[dia] ?? [])[0][0]) > minutos;
    return { abierto: false, texto: `Cerrado ahora. Abre ${primero ? 'hoy ' : ''}a las ${hora(hoy[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const tramos = horario[d] ?? [];
    if (tramos.length) {
      const cuando = i === 1 && d !== 1 ? 'mañana' : `el ${DIAS[d]}`;
      return { abierto: false, texto: `Cerrado ahora. Abre ${cuando} a las ${hora(tramos[0][0])}` };
    }
  }
  return { abierto: false, texto: 'Cerrado ahora' };
}

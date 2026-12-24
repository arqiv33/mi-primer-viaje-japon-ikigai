import type { CiudadId, DiaViaje } from '../types/trip';

/** Duración máxima que admite la app. */
export const MAX_DIAS = 60;

const UN_DIA = 86_400_000;

const aMs = (iso: string): number => Date.parse(`${iso}T00:00:00Z`);
const aIso = (ms: number): string => new Date(ms).toISOString().slice(0, 10);

/** Cantidad de días del viaje, contando el de salida y el de regreso. 0 si el rango no es válido. */
export function contarDias(inicio: string, fin: string): number {
  if (!inicio || !fin) return 0;
  const n = Math.round((aMs(fin) - aMs(inicio)) / UN_DIA) + 1;
  return n >= 1 ? n : 0;
}

/** Mensaje de error para un rango de fechas, o null si el rango es válido. */
export function validarDuracion(inicio: string, fin: string): string | null {
  if (!inicio || !fin) return 'Elige la fecha de salida y la de regreso.';
  const n = contarDias(inicio, fin);
  if (n === 0) return 'La fecha de regreso no puede ser anterior a la de salida.';
  if (n > MAX_DIAS) return `El viaje no puede durar más de ${MAX_DIAS} días.`;
  return null;
}

/** Lista de fechas ISO del rango, de salida a regreso. */
export function fechasDelRango(inicio: string, fin: string): string[] {
  const n = contarDias(inicio, fin);
  return Array.from({ length: n }, (_, i) => aIso(aMs(inicio) + i * UN_DIA));
}

/**
 * Genera el plan día a día del rango. Conserva lo que ya existía en las fechas
 * que siguen dentro del rango; los días nuevos heredan la ciudad del día anterior.
 */
export function generarDias(
  inicio: string,
  fin: string,
  previos: DiaViaje[],
  ciudadInicial: CiudadId = 'vuelo',
): DiaViaje[] {
  let ciudadAnterior = ciudadInicial;
  return fechasDelRango(inicio, fin).map((fecha) => {
    const existente = previos.find((d) => d.fecha === fecha);
    const dia: DiaViaje = existente ?? { fecha, ciudad: ciudadAnterior, titulo: '', paradas: [] };
    ciudadAnterior = dia.ciudad;
    return dia;
  });
}

/** Cantidad de días con algún contenido (título o paradas). */
export function diasConContenido(dias: DiaViaje[]): number {
  return dias.filter((d) => d.titulo.trim() !== '' || d.paradas.length > 0).length;
}

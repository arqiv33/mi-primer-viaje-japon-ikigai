import { ciudadDeAeropuerto } from '../data/catalogos';
import { ciudadDeLight } from './light';
import type { CambioCiudad, CiudadPrincipalId, DiaViaje, Ficha, Plan } from '../types/trip';

/** Duración máxima que admite el plan. */
export const MAX_DIAS = 60;

const UN_DIA = 86_400_000;

const aMs = (iso: string): number => Date.parse(`${iso}T00:00:00Z`);
const aIso = (ms: number): string => new Date(ms).toISOString().slice(0, 10);

/** Días de estadía, contando el de llegada y el de salida. 0 si el rango no es válido. */
export function contarDias(inicio: string, fin: string): number {
  if (!inicio || !fin) return 0;
  const n = Math.round((aMs(fin) - aMs(inicio)) / UN_DIA) + 1;
  return n >= 1 ? n : 0;
}

/** Mensaje de error para un rango de fechas, o null si el rango es válido. */
export function validarDuracion(inicio: string, fin: string): string | null {
  if (!inicio || !fin) return 'Falta una fecha.';
  const n = contarDias(inicio, fin);
  if (n === 0) return 'La fecha de salida es anterior a la de llegada.';
  if (n > MAX_DIAS) return `La estadía no puede durar más de ${MAX_DIAS} días.`;
  return null;
}

/** Lista de fechas ISO del rango, de llegada a salida. */
export function fechasDelRango(inicio: string, fin: string): string[] {
  const n = contarDias(inicio, fin);
  return Array.from({ length: n }, (_, i) => aIso(aMs(inicio) + i * UN_DIA));
}

/**
 * Genera los días del rango. Conserva lo que ya existía en las fechas que siguen
 * dentro del rango; los días nuevos heredan la ciudad del día anterior.
 */
export function generarDias(
  inicio: string,
  fin: string,
  previos: DiaViaje[],
  ciudadInicial: CiudadPrincipalId,
): DiaViaje[] {
  let ciudadAnterior = ciudadInicial;
  return fechasDelRango(inicio, fin).map((fecha) => {
    const existente = previos.find((d) => d.fecha === fecha);
    const dia: DiaViaje = existente ?? { fecha, ciudad: ciudadAnterior, titulo: '', actividades: [] };
    ciudadAnterior = dia.ciudad;
    return dia;
  });
}

/**
 * Ajusta el plan a los datos de la Ficha. La estadía va de la llegada a la salida.
 * El primer día empieza en el aeropuerto de llegada y el último termina en el de salida.
 */
export function sincronizarPlan(ficha: Ficha, previo: Plan): Plan {
  const { llegada, salida } = ficha.vuelo;
  if (!llegada.fecha || !salida.fecha || validarDuracion(llegada.fecha, salida.fecha)) {
    return { inicio: '', fin: '', dias: [] };
  }

  const ciudadLlegada = ciudadDeAeropuerto(llegada.aeropuerto);
  const ciudadSalida = ciudadDeAeropuerto(salida.aeropuerto);
  const porDefecto = ficha.ciudades[0] ?? ciudadLlegada ?? 'tokio';

  // Los días que ya existían conservan la ciudad que se les puso a mano.
  const existentes = new Set(previo.dias.map((d) => d.fecha));
  const dias = generarDias(llegada.fecha, salida.fecha, previo.dias, porDefecto).map((d, i, lista) => {
    const nuevo = !existentes.has(d.fecha);
    if (nuevo && i === 0 && ciudadLlegada) return { ...d, ciudad: ciudadLlegada };
    if (nuevo && i === lista.length - 1 && ciudadSalida) return { ...d, ciudad: ciudadSalida };
    // El itinerario ligero manda sobre las ciudades de los días que cubre.
    const ciudadLight = ciudadDeLight(d.fecha, ficha.itinerarioLight ?? []);
    if (ciudadLight && !d.cambio) return { ...d, ciudad: ciudadLight };
    return d;
  });

  return { inicio: llegada.fecha, fin: salida.fecha, dias };
}

/** Cambios que se pueden hacer a un día desde su ficha. */
export interface CambioDia {
  ciudad?: CiudadPrincipalId;
  titulo?: string;
  /** undefined: no cambia. null: quitar el cambio de ciudad. */
  cambio?: CambioCiudad | null;
}

/** Aplica los cambios de la ficha del día sin tocar lo demás. */
export function aplicarCambioDia(dia: DiaViaje, c: CambioDia): DiaViaje {
  const nuevo: DiaViaje = { ...dia };
  if (c.ciudad) nuevo.ciudad = c.ciudad;
  if (c.titulo !== undefined) nuevo.titulo = c.titulo;
  if (c.cambio === null) delete nuevo.cambio;
  else if (c.cambio !== undefined) nuevo.cambio = c.cambio;
  return nuevo;
}

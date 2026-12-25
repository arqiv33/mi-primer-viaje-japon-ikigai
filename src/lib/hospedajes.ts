import type { Hospedaje } from '../types/trip';
import { urlBusquedaMapa } from '../data/catalogos';

const UN_DIA = 86_400_000;

/** Noches entre la entrada y la salida. 0 si las fechas no son válidas. */
export function nochesEntre(entrada: string, salida: string): number {
  if (!entrada || !salida) return 0;
  const n = Math.round((Date.parse(`${salida}T00:00:00Z`) - Date.parse(`${entrada}T00:00:00Z`)) / UN_DIA);
  return n > 0 ? n : 0;
}

/** Mensaje de error si las fechas no permiten un hospedaje, o null si están bien. */
export function validarFechas(entrada: string, salida: string): string | null {
  if (!entrada || !salida) return 'Elige la fecha de entrada y la de salida.';
  if (nochesEntre(entrada, salida) === 0) return 'La fecha de salida debe ser posterior a la de entrada.';
  return null;
}

/** Enlace para abrir el hospedaje en Google Maps: el enlace pegado o una búsqueda por nombre. */
export function enlaceMapaHospedaje(h: Pick<Hospedaje, 'nombre' | 'ubicacion' | 'ciudad'>, nombreCiudad: string): string {
  const ubicacion = h.ubicacion.trim();
  if (/^https?:\/\//.test(ubicacion)) return ubicacion;
  return urlBusquedaMapa(ubicacion ? `${h.nombre}, ${ubicacion}` : `${h.nombre}, ${nombreCiudad}`);
}

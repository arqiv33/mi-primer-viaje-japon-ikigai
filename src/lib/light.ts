import type { CiudadPrincipalId, TramoLight } from '../types/trip';
import { nochesEntre } from './hospedajes';

/**
 * Ciudad que corresponde a un día según el itinerario ligero.
 * Un día pertenece a la ciudad donde se duerme esa noche (entrada <= día < salida).
 * El día de salida de una ciudad, si no hay otra ciudad ese día, cuenta como esa ciudad.
 */
export function ciudadDeLight(fecha: string, tramos: TramoLight[]): CiudadPrincipalId | undefined {
  const validos = tramos.filter((t) => t.entrada && t.salida && nochesEntre(t.entrada, t.salida) > 0);
  const cubre = validos.find((t) => t.entrada <= fecha && fecha < t.salida);
  if (cubre) return cubre.ciudad;
  return validos.find((t) => t.salida === fecha)?.ciudad;
}

/** Noches por ciudad y total, para el resumen del itinerario ligero. */
export function resumenLight(tramos: TramoLight[]): { total: number; porTramo: { id: string; noches: number }[] } {
  const porTramo = tramos.map((t) => ({ id: t.id, noches: nochesEntre(t.entrada, t.salida) }));
  return { total: porTramo.reduce((s, t) => s + t.noches, 0), porTramo };
}

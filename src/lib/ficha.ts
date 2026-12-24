import { ATRACCIONES } from '../data/catalogos';
import type { CiudadPrincipalId, Ficha } from '../types/trip';

/** Máximo de pax que admite la ficha. */
export const MAX_PAX = 10;

/** Cambia el número de pax y ajusta adultos y edades si ya no caben. */
export function ajustarPax(f: Ficha, pax: number): Ficha {
  const total = Math.min(MAX_PAX, Math.max(1, pax));
  const adultos = Math.min(f.adultos, total);
  return { ...f, pax: total, adultos, edadesAdultos: f.edadesAdultos.slice(0, adultos) };
}

/** Cambia el número de adultos (no puede superar a los pax) y ajusta la lista de edades. */
export function ajustarAdultos(f: Ficha, adultos: number): Ficha {
  const total = Math.min(f.pax, Math.max(0, adultos));
  const edades = Array.from({ length: total }, (_, i) => f.edadesAdultos[i] ?? '');
  return { ...f, adultos: total, edadesAdultos: edades };
}

/**
 * Ciudades que se muestran en el mapa:
 * - "elegidas": las que la persona marcó en la lista de ciudades.
 * - "porAtraccion": las que aparecen porque eligió una atracción de esa ciudad.
 */
export function ciudadesDelMapa(f: Ficha): {
  elegidas: Set<CiudadPrincipalId>;
  porAtraccion: Set<CiudadPrincipalId>;
} {
  const elegidas = new Set<CiudadPrincipalId>(f.ciudades);
  const porAtraccion = new Set<CiudadPrincipalId>();
  for (const a of ATRACCIONES) {
    if (f.atracciones.includes(a.id) && !elegidas.has(a.ciudad)) porAtraccion.add(a.ciudad);
  }
  return { elegidas, porAtraccion };
}

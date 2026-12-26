import { ATRACCIONES } from '../data/catalogos';
import type { CiudadPrincipalId, Ficha } from '../types/trip';

/** Ficha en blanco para un cliente nuevo. */
export function fichaVacia(): Ficha {
  const vacia = { llegada: { fecha: '', hora: '', aeropuerto: '' }, salida: { fecha: '', hora: '', aeropuerto: '' } };
  return {
    nombre: '',
    nacionalidad: '',
    servicio: '',
    concierge: false,
    pax: 1,
    menores: 0,
    edadesMenores: [],
    edadesAdultos: [''],
    vuelo: vacia,
    interesesGenerales: [],
    atracciones: [],
    ciudades: [],
    itinerarioLight: [],
    movimientos: [],
    notas: '',
  };
}

/** Máximo de pax que admite la ficha. */
export const MAX_PAX = 10;

/** Edad a partir de la cual un menor se cuenta como adulto. */
export const EDAD_ADULTO = 12;

/** Ajusta una lista de textos al tamaño indicado, rellenando con cadenas vacías. */
function ajustarLista(lista: string[], n: number): string[] {
  return Array.from({ length: n }, (_, i) => lista[i] ?? '');
}

/** Cantidad de adultos: pax menos menores. */
export function adultosDe(f: Ficha): number {
  return f.pax - f.menores;
}

/** Cambia el número de pax y ajusta menores, edades de menores y de adultos. */
export function ajustarPax(f: Ficha, pax: number): Ficha {
  const total = Math.min(MAX_PAX, Math.max(1, pax));
  const menores = Math.min(f.menores, total);
  return {
    ...f,
    pax: total,
    menores,
    edadesMenores: ajustarLista(f.edadesMenores, menores),
    edadesAdultos: ajustarLista(f.edadesAdultos, total - menores),
  };
}

/** Cambia el número de menores (no puede superar a los pax). Los adultos se recalculan solos. */
export function ajustarMenores(f: Ficha, menores: number): Ficha {
  const total = Math.min(f.pax, Math.max(0, menores));
  return {
    ...f,
    menores: total,
    edadesMenores: ajustarLista(f.edadesMenores, total),
    edadesAdultos: ajustarLista(f.edadesAdultos, f.pax - total),
  };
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

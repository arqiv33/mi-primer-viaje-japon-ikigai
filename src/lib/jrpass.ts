import { PASES_JR } from '../data/catalogos';
import type { RutaShinkansen } from '../types/trip';

/** Resultado de comparar la suma de rutas con un pase. */
export interface PaseEvaluado {
  dias: number;
  precioYen: number;
  viable: boolean;
  /** Yenes que faltan para que el pase sea viable. 0 si ya lo es. */
  faltanteYen: number;
  /** Yenes que se ahorran con el pase. 0 si no es viable. */
  ahorroYen: number;
}

/** Suma de los costos estimados de todas las rutas, en yenes. */
export function sumarRutas(rutas: RutaShinkansen[]): number {
  return rutas.reduce((s, r) => s + r.costoYen, 0);
}

/** Compara el total de las rutas con cada pase. Es viable si el total alcanza su precio. */
export function evaluarPases(totalYen: number): PaseEvaluado[] {
  return PASES_JR.map((p) => ({
    dias: p.dias,
    precioYen: p.precioYen,
    viable: totalYen >= p.precioYen,
    faltanteYen: Math.max(0, p.precioYen - totalYen),
    ahorroYen: totalYen >= p.precioYen ? totalYen - p.precioYen : 0,
  }));
}

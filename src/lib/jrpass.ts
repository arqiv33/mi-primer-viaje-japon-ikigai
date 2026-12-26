import { PASES_JR } from '../data/catalogos';
import type { RutaShinkansen } from '../types/trip';

/** Resultado de comparar la suma de rutas JR con un pase. */
export interface PaseEvaluado {
  dias: number;
  precioYen: number;
  viable: boolean;
  /** Yenes que faltan para que el pase sea viable. 0 si ya lo es. */
  faltanteYen: number;
  /** Yenes que se ahorran con el pase. 0 si no es viable. */
  ahorroYen: number;
}

export function sumarCostos(rutas: RutaShinkansen[]): number {
  return rutas.reduce((s, r) => s + r.costoYen, 0);
}

/** Suma solo las rutas de JR. Son las que cuentan para el JR Pass. */
export function sumarRutasJr(rutas: RutaShinkansen[]): number {
  return sumarCostos(rutas.filter((r) => !r.ajena));
}

/** Suma las rutas que no son de JR (transporte ajeno a JR). No cuentan para el pase. */
export function sumarRutasAjenas(rutas: RutaShinkansen[]): number {
  return sumarCostos(rutas.filter((r) => r.ajena));
}

/** Compara el total de rutas JR con cada pase. Es viable si el total alcanza su precio. */
export function evaluarPases(totalJrYen: number): PaseEvaluado[] {
  return PASES_JR.map((p) => ({
    dias: p.dias,
    precioYen: p.precioYen,
    viable: totalJrYen >= p.precioYen,
    faltanteYen: Math.max(0, p.precioYen - totalJrYen),
    ahorroYen: totalJrYen >= p.precioYen ? totalJrYen - p.precioYen : 0,
  }));
}

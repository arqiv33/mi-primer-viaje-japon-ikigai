import { diasEjemplo, duracionEjemplo, fichaEjemplo } from '../data/trip.example';
import type { Ficha, Gasto, Plan } from '../types/trip';
import { fichaVacia } from './ficha';
import { generarDias } from './plan';

/** Todo lo que se guarda de un itinerario de cliente. */
export interface DatosItinerario {
  ficha: Ficha;
  plan: Plan;
  /** Ids de las paradas marcadas como hechas. */
  hechas: string[];
  gastos: Gasto[];
}

/** Itinerario de ejemplo para la vista previa sin código. */
export function itinerarioDemo(): DatosItinerario {
  return {
    ficha: fichaEjemplo,
    plan: { ...duracionEjemplo, dias: generarDias(duracionEjemplo.inicio, duracionEjemplo.fin, diasEjemplo) },
    hechas: [],
    gastos: [],
  };
}

/** Itinerario nuevo, en blanco, para un cliente nuevo. */
export function itinerarioVacio(): DatosItinerario {
  return {
    ficha: fichaVacia(),
    plan: { inicio: '', fin: '', dias: [] },
    hechas: [],
    gastos: [],
  };
}

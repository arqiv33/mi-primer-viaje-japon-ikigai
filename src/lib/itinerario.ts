import { diasEjemplo, fichaEjemplo } from '../data/trip.example';
import { CIUDADES_PRINCIPALES } from '../data/catalogos';
import type { CategoriaGasto, DiaViaje, Ficha, Gasto, Hospedaje, Plan, RutaShinkansen } from '../types/trip';
import { esActividad } from './actividades';
import { fichaVacia } from './ficha';
import { sincronizarPlan } from './plan';

/** Todo lo que se guarda de un itinerario de cliente. */
export interface DatosItinerario {
  ficha: Ficha;
  plan: Plan;
  /** Ids de las actividades marcadas como hechas. */
  hechas: string[];
  gastos: Gasto[];
  /** Rutas de Shinkansen y trenes de aeropuerto de la pestaña JR Pass, y sus recomendaciones. */
  jrpass: { rutas: RutaShinkansen[]; recomendaciones: string };
  /** Hospedajes capturados para el itinerario. */
  hospedajes: Hospedaje[];
}

/** Itinerario de ejemplo para la vista previa sin código. */
export function itinerarioDemo(): DatosItinerario {
  return {
    ficha: fichaEjemplo,
    plan: sincronizarPlan(fichaEjemplo, { inicio: '', fin: '', dias: diasEjemplo }),
    hechas: [],
    gastos: [],
    jrpass: { rutas: [], recomendaciones: '' },
    hospedajes: [],
  };
}

/** Itinerario nuevo, en blanco, para un cliente nuevo. */
export function itinerarioVacio(): DatosItinerario {
  return {
    ficha: fichaVacia(),
    plan: { inicio: '', fin: '', dias: [] },
    hechas: [],
    gastos: [],
    jrpass: { rutas: [], recomendaciones: '' },
    hospedajes: [],
  };
}

/** Copia del itinerario sin los gastos. Así el editor no sobrescribe los gastos del cliente. */
export function sinGastos(d: DatosItinerario): Partial<DatosItinerario> {
  const copia: Partial<DatosItinerario> = { ...d };
  delete copia.gastos;
  return copia;
}

const CATEGORIAS: CategoriaGasto[] = ['transporte', 'tours', 'museos', 'alimentacion', 'souvenirs', 'servicios'];

/** Gasto válido con el formato actual. Los registros antiguos se descartan. */
function esGasto(valor: unknown): valor is Gasto {
  const g = valor as Partial<Gasto>;
  return (
    typeof g === 'object' &&
    g !== null &&
    typeof g.id === 'string' &&
    typeof g.fecha === 'string' &&
    typeof g.yen === 'number' &&
    typeof g.concepto === 'string' &&
    CATEGORIAS.includes(g.categoria as CategoriaGasto)
  );
}

/**
 * Convierte cualquier dato guardado al formato actual. Así un itinerario creado con
 * una versión anterior de la app sigue abriendo sin errores.
 */
export function normalizarDatos(raw: unknown): DatosItinerario {
  const r = (raw ?? {}) as Record<string, unknown>;
  const vacia = fichaVacia();
  const fichaRaw = (r.ficha ?? {}) as Partial<Ficha>;
  const ficha: Ficha = {
    ...vacia,
    ...fichaRaw,
    vuelo: {
      llegada: { ...vacia.vuelo.llegada, ...(fichaRaw.vuelo?.llegada ?? {}) },
      salida: { ...vacia.vuelo.salida, ...(fichaRaw.vuelo?.salida ?? {}) },
    },
  };

  const planRaw = (r.plan ?? {}) as { dias?: unknown[] };
  const diasRaw = Array.isArray(planRaw.dias) ? planRaw.dias : [];
  const dias: DiaViaje[] = diasRaw.map((valor) => {
    const d = valor as Record<string, unknown>;
    const ciudadValida = CIUDADES_PRINCIPALES.some((c) => c.id === d.ciudad);
    // Formato anterior: "paradas" en lugar de "actividades".
    const actividades = Array.isArray(d.actividades)
      ? d.actividades.filter(esActividad)
      : Array.isArray(d.paradas)
        ? (d.paradas as Record<string, unknown>[]).map((p) => ({
            id: String(p.id ?? ''),
            tipo: 'interes' as const,
            titulo: String(p.titulo ?? ''),
            hora: String(p.hora ?? ''),
            nota: String(p.detalle ?? p.nota ?? ''),
          }))
        : [];
    return {
      fecha: String(d.fecha ?? ''),
      ciudad: ciudadValida ? (d.ciudad as DiaViaje['ciudad']) : 'tokio',
      titulo: String(d.titulo ?? ''),
      actividades,
    };
  });

  const plan = sincronizarPlan(ficha, { inicio: '', fin: '', dias });
  const jr = (r.jrpass ?? {}) as { rutas?: unknown; recomendaciones?: unknown };
  return {
    ficha,
    plan,
    hechas: Array.isArray(r.hechas) ? r.hechas.map(String) : [],
    gastos: Array.isArray(r.gastos) ? (r.gastos as unknown[]).filter(esGasto) : [],
    jrpass: {
      rutas: Array.isArray(jr.rutas) ? (jr.rutas as RutaShinkansen[]) : [],
      recomendaciones: String(jr.recomendaciones ?? ''),
    },
    hospedajes: Array.isArray(r.hospedajes) ? (r.hospedajes as Hospedaje[]) : [],
  };
}

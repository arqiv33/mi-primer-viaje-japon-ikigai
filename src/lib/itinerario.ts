import { CIUDADES_PRINCIPALES } from '../data/catalogos';
import { diasEjemplo, fichaEjemplo } from '../data/trip.example';
import type { DiaViaje, Ficha, Gasto, Plan, RutaShinkansen } from '../types/trip';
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
  /** Rutas de Shinkansen de la pestaña JR Pass y las recomendaciones para el cliente. */
  jrpass: { rutas: RutaShinkansen[]; recomendaciones: string };
}

/** Itinerario de ejemplo para la vista previa sin código. */
export function itinerarioDemo(): DatosItinerario {
  return {
    ficha: fichaEjemplo,
    plan: sincronizarPlan(fichaEjemplo, { inicio: '', fin: '', dias: diasEjemplo }),
    hechas: [],
    gastos: [],
    jrpass: {
      rutas: [
        { id: 'j1', linea: 'JR Tokaido Shinkansen', desde: 'Tokio', hasta: 'Shin-Osaka', costoYen: 14170 },
        { id: 'j2', linea: 'JR Tokaido Shinkansen', desde: 'Shin-Osaka', hasta: 'Tokio', costoYen: 14170 },
        { id: 'j3', linea: 'JR Tohoku Shinkansen', desde: 'Tokio', hasta: 'Sendai', costoYen: 11000 },
        { id: 'j4', linea: 'JR Hokuriku Shinkansen', desde: 'Tokio', hasta: 'Kanazawa', costoYen: 14000 },
      ],
      recomendaciones: 'Con este itinerario, el pase de 7 días cubre los trayectos principales. Compra el voucher antes de viajar.',
    },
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
  };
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
  return {
    ficha,
    plan,
    hechas: Array.isArray(r.hechas) ? r.hechas.map(String) : [],
    gastos: Array.isArray(r.gastos) ? (r.gastos as Gasto[]) : [],
    jrpass: {
      rutas: Array.isArray((r.jrpass as { rutas?: unknown } | undefined)?.rutas)
        ? ((r.jrpass as { rutas: RutaShinkansen[] }).rutas)
        : [],
      recomendaciones: String((r.jrpass as { recomendaciones?: unknown } | undefined)?.recomendaciones ?? ''),
    },
  };
}


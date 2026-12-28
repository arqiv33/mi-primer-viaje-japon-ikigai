import { AEROPUERTOS, CIUDADES_PRINCIPALES, MEDIOS_TRANSPORTE } from '../data/catalogos';
import type { Actividad, CiudadPrincipalId, DiaViaje, Ficha, MedioTransporte, TipoActividad } from '../types/trip';

/**
 * Ciudades que se pueden elegir para un día: las de la Ficha, las de sus aeropuertos
 * y la ciudad actual del día. Se muestran en el orden del catálogo.
 */
export function opcionesCiudad(ficha: Ficha, actual?: CiudadPrincipalId): CiudadPrincipalId[] {
  const ids = new Set<CiudadPrincipalId>(ficha.ciudades);
  for (const tramo of [ficha.vuelo.llegada, ficha.vuelo.salida]) {
    const aeropuerto = AEROPUERTOS.find((a) => a.codigo === tramo.aeropuerto);
    if (aeropuerto) ids.add(aeropuerto.ciudad);
  }
  if (actual) ids.add(actual);
  return CIUDADES_PRINCIPALES.map((c) => c.id).filter((id) => ids.has(id));
}

/** Suma de los costos aproximados de transporte de un día, en yenes. */
export function costoTransporteDelDia(dia: DiaViaje): number {
  return dia.actividades.reduce((s, a) => s + (a.tipo === 'transporte' ? a.costoYen ?? 0 : 0), 0);
}

export function nombreMedio(id: MedioTransporte): string {
  return MEDIOS_TRANSPORTE.find((m) => m.id === id)?.nombre ?? id;
}

const NOMBRES_TIPO: Record<TipoActividad, string> = {
  interes: 'Actividad general',
  transporte: 'Transporte',
  hospedaje: 'Hospedaje',
  alimentacion: 'Restaurante o comida',
  reserva: 'Actividad bajo reserva',
  importante: 'Actividad importante',
  caminata: 'Caminata a',
  libre: 'Nota libre',
};

/** Convierte un tipo guardado con una versión anterior al tipo actual. */
export function normalizarTipo(tipo: unknown): TipoActividad {
  if (tipo === 'camino') return 'interes';
  const validos: TipoActividad[] = ['interes', 'transporte', 'hospedaje', 'alimentacion', 'reserva', 'importante', 'caminata', 'libre'];
  return validos.includes(tipo as TipoActividad) ? (tipo as TipoActividad) : 'libre';
}

export function nombreTipo(tipo: TipoActividad): string {
  return NOMBRES_TIPO[tipo];
}

/** Identificador único para una actividad nueva. */
export function nuevoId(): string {
  return `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Convierte una actividad guardada con el formato anterior, si existiera. */
export function esActividad(valor: unknown): valor is Actividad {
  return typeof valor === 'object' && valor !== null && 'tipo' in valor && 'titulo' in valor;
}

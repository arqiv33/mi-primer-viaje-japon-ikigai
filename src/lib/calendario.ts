import { ABREVIATURA_CIUDAD, ciudadDeAeropuerto } from '../data/catalogos';
import type { CiudadPrincipalId, Ficha, MovimientoCiudad } from '../types/trip';
import { ciudadDeLight } from './light';
import { contarDias, fechasDelRango } from './plan';

/** Un día del calendario de la Ficha o del ITI FULL. */
export interface DiaCalendario {
  fecha: string;
  /** Día de estancia en Japón, empezando en 1. */
  numero: number;
  ciudad?: CiudadPrincipalId;
  /** Texto del día: TOK, TOK>OSA, OSA-HIR, NRT>TOK, TOK>NRT… */
  etiqueta: string;
  movimiento?: MovimientoCiudad;
}

const abrev = (id?: CiudadPrincipalId) => (id ? ABREVIATURA_CIUDAD[id] : '');
const codigo = (c: string) => c || '---';

/**
 * Construye los días del viaje con su etiqueta.
 * - Cambio de ciudad: ORIGEN>DESTINO (TOK>OSA).
 * - Excursión: BASE-DESTINO (OSA-HIR); se regresa a la misma ciudad a dormir.
 * - Primer día: AEROPUERTO>CIUDAD. Último día: CIUDAD>AEROPUERTO.
 */
export function construirDias(ficha: Ficha): DiaCalendario[] {
  const { llegada, salida } = ficha.vuelo;
  if (!llegada.fecha || !salida.fecha || contarDias(llegada.fecha, salida.fecha) === 0) return [];

  const fechas = fechasDelRango(llegada.fecha, salida.fecha);
  const ultimo = fechas.length - 1;
  const ciudadLlegada = ciudadDeAeropuerto(llegada.aeropuerto);
  const ciudadSalida = ciudadDeAeropuerto(salida.aeropuerto);
  const base = fechas.map((f) => ciudadDeLight(f, ficha.itinerarioLight ?? []));

  return fechas.map((fecha, i) => {
    const ciudad = base[i] ?? (i === 0 ? ciudadLlegada : i === ultimo ? ciudadSalida : undefined);
    const movimiento = (ficha.movimientos ?? []).find((m) => m.fecha === fecha);
    const anterior = i === 0 ? ciudadLlegada : (base[i - 1] ?? ciudadLlegada);

    let etiqueta = abrev(ciudad);
    if (i === 0) etiqueta = `${codigo(llegada.aeropuerto)}>${abrev(ciudad)}`;
    else if (i === ultimo) etiqueta = `${abrev(ciudad)}>${codigo(salida.aeropuerto)}`;
    else if (movimiento?.tipo === 'excursion' && ciudad && movimiento.destino) {
      etiqueta = `${abrev(ciudad)}-${abrev(movimiento.destino)}`;
    } else if (anterior && ciudad && anterior !== ciudad) {
      etiqueta = `${abrev(anterior)}>${abrev(ciudad)}`;
    }

    return { fecha, numero: i + 1, ciudad, etiqueta, movimiento };
  });
}

/** Día de la semana, con lunes como primer día: 0 = lunes. */
function indiceLunes(fecha: string): number {
  return (new Date(`${fecha}T00:00:00Z`).getUTCDay() + 6) % 7;
}

const MESES = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];

export const DIAS_SEMANA = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];

export interface MesCalendario {
  titulo: string;
  /** Filas de 7 celdas. Las celdas vacías son null. */
  filas: (DiaCalendario | null)[][];
}

/** Agrupa los días por mes y los acomoda en semanas (lunes a domingo). */
export function agruparPorMes(dias: DiaCalendario[]): MesCalendario[] {
  const meses: MesCalendario[] = [];
  let clave = '';
  let celdas: (DiaCalendario | null)[] = [];

  const cerrar = () => {
    while (celdas.length % 7 !== 0) celdas.push(null);
    const filas: (DiaCalendario | null)[][] = [];
    for (let i = 0; i < celdas.length; i += 7) filas.push(celdas.slice(i, i + 7));
    const [anio, mes] = clave.split('-').map(Number);
    meses.push({ titulo: `${MESES[mes - 1]} ${anio}`, filas });
  };

  for (const dia of dias) {
    const k = dia.fecha.slice(0, 7);
    if (k !== clave) {
      if (clave) cerrar();
      clave = k;
      celdas = Array.from({ length: indiceLunes(dia.fecha) }, () => null);
    }
    celdas.push(dia);
  }
  if (clave) cerrar();
  return meses;
}

/** Número del día del mes, con dos dígitos. */
export const diaDelMes = (fecha: string) => fecha.slice(8, 10);

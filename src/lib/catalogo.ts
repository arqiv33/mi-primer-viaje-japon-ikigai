import { CATALOGO_TRANSPORTE, type GrupoLinea, type LineaCatalogo } from '../data/catalogo-transporte';
import { nombreCiudad } from '../data/catalogos';
import type { EstacionElegida, MedioTransporte } from '../types/trip';

/** Ciudades que tienen catálogo de líneas y estaciones. */
export const catalogoDe = (ciudad: string): LineaCatalogo[] =>
  (CATALOGO_TRANSPORTE as Record<string, LineaCatalogo[]>)[ciudad] ?? [];

export const tieneCatalogo = (ciudad: string) => catalogoDe(ciudad).length > 0;

/** Grupo del catálogo que corresponde a cada medio de transporte. */
export function grupoDeMedio(medio: MedioTransporte | undefined): GrupoLinea | undefined {
  if (medio === 'metro') return 'metro';
  if (medio === 'tren-jr') return 'tren-jr';
  if (medio === 'tren-privado') return 'tren-privado';
  return undefined;
}

/** Líneas de una ciudad que pertenecen a un grupo (metro, tren JR o tren privado). */
export function lineasDeGrupo(ciudad: string, grupo: GrupoLinea): LineaCatalogo[] {
  return catalogoDe(ciudad).filter((l) => l.grupo === grupo);
}

/** Valor único de una estación dentro del menú: línea y posición. */
export const valorEstacion = (lineaId: string, indice: number) => `${lineaId}#${indice}`;

/** Lee una estación desde un valor de menú. */
export function estacionDesdeValor(valor: string): EstacionElegida | undefined {
  const [lineaId, idx] = valor.split('#');
  const linea = lineaPorId(lineaId);
  const estacion = linea?.estaciones[Number(idx)];
  return linea && estacion ? { lineaId, clave: estacion.clave, nombre: estacion.nombre } : undefined;
}

/** Valor de menú para una estación ya guardada. Cadena vacía si no está en el catálogo. */
export function valorDeEstacion(e: EstacionElegida | undefined): string {
  if (!e?.lineaId) return '';
  const linea = lineaPorId(e.lineaId);
  const idx = linea?.estaciones.findIndex((x) => x.clave === e.clave && x.nombre === e.nombre) ?? -1;
  return idx >= 0 ? valorEstacion(e.lineaId, idx) : '';
}

/** Busca una línea por su id en todas las ciudades. */
export function lineaPorId(id: string | undefined): LineaCatalogo | undefined {
  if (!id) return undefined;
  for (const lineas of Object.values(CATALOGO_TRANSPORTE) as LineaCatalogo[][]) {
    const encontrada = lineas.find((l) => l.id === id);
    if (encontrada) return encontrada;
  }
  return undefined;
}

/** Líneas de Shinkansen únicas en todos los catálogos (por nombre). */
export function shinkansenUnicos(): LineaCatalogo[] {
  const vistos = new Set<string>();
  const salida: LineaCatalogo[] = [];
  for (const lineas of Object.values(CATALOGO_TRANSPORTE) as LineaCatalogo[][]) {
    for (const l of lineas) {
      if (l.categoria === 'Shinkansen' && !vistos.has(l.nombre)) {
        vistos.add(l.nombre);
        salida.push(l);
      }
    }
  }
  return salida;
}

const todasLasLineas = (): LineaCatalogo[] => (Object.values(CATALOGO_TRANSPORTE) as LineaCatalogo[][]).flat();

/**
 * Instancias de línea del catálogo para un medio.
 * Metro, Tren JR y Tren privado usan la ciudad del día. Shinkansen recorre todas las ciudades del catálogo.
 */
export function instanciasDeMedio(medio: MedioTransporte | undefined, ciudades: string[]): LineaCatalogo[] {
  if (medio === 'shinkansen') return todasLasLineas().filter((l) => l.categoria === 'Shinkansen');
  const deCiudades = (filtro: (l: LineaCatalogo) => boolean) => ciudades.flatMap((c) => catalogoDe(c).filter(filtro));
  if (medio === 'metro') return deCiudades((l) => l.categoria === 'Metro' || l.categoria === 'Metro / AGT');
  if (medio === 'tren-jr') return deCiudades((l) => l.categoria === 'Tren JR');
  if (medio === 'tren-privado') return deCiudades((l) => l.grupo === 'tren-privado');
  return [];
}

/** Nombres de línea distintos (un Shinkansen aparece una vez aunque pase por varias ciudades). */
export function nombresDeLinea(instancias: LineaCatalogo[]): { nombre: string; clave: string; color: string }[] {
  const vistos = new Map<string, { nombre: string; clave: string; color: string }>();
  for (const l of instancias) {
    if (!vistos.has(l.nombre)) vistos.set(l.nombre, { nombre: l.nombre, clave: l.clave, color: l.color });
  }
  return [...vistos.values()];
}

/** Etiqueta de un grupo de estaciones dentro del menú. */
export const etiquetaInstancia = (l: LineaCatalogo, conCiudad: boolean) =>
  conCiudad ? `${nombreCiudad(l.ciudad)} · ${l.clave} · ${l.nombre}` : `${l.clave} · ${l.nombre}`;

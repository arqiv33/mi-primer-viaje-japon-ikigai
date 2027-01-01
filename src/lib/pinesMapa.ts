import {
  ATRACCIONES,
  CIUDADES_PRINCIPALES,
  etiquetaAtraccion,
  nombreCiudad,
  urlBusquedaMapa,
  urlGoogleMaps,
} from '../data/catalogos';
import type {
  CiudadPrincipalId,
  Ficha,
  Hospedaje,
  Plan,
  RutaShinkansen,
  TipoActividad,
} from '../types/trip';
import { lineaPorId } from './catalogo';
import { ciudadesDelMapa } from './ficha';
import { fechaCorta } from './format';
import { enlaceMapaHospedaje, nochesEntre } from './hospedajes';
import { coordenadasEnUrlMaps, datosMapa, enlaceMapsEnNota, quitarEnlaceMaps } from './mapas';

export type CategoriaPin = 'hospedaje' | 'estacion' | 'interes' | 'ciudad';

export interface Coordenada {
  lat: number;
  lng: number;
}

/** Punto del viaje que se muestra como pin interactivo en Google Maps. */
export interface PinViaje {
  id: string;
  categoria: CategoriaPin;
  /** Subtipo opcional de actividad para distinguir colores (ej. restaurante, importante, reserva). */
  subtipo?: TipoActividad | 'elegida' | 'atraccion';
  titulo: string;
  subtitulo: string;
  ciudadId?: CiudadPrincipalId;
  /** Coordenadas ya disponibles (ciudad del catálogo o enlace de Google Maps con lat/lng). */
  posicion?: Coordenada;
  /** Consulta de texto para ubicar mediante Places API (New) en el proxy del servidor. */
  consulta?: string;
  /** Centro de referencia de la ciudad para sesgar la búsqueda en Places API. */
  centroBusqueda?: Coordenada;
  /** Enlace para abrir el punto directamente en Google Maps. */
  urlMaps: string;
  /** Nota adicional legible para el viajero. */
  nota?: string;
  /** Días del plan (1-indexados) asociados al punto, para filtrar por día. */
  dias: number[];
}

export interface EstiloPin {
  etiqueta: string;
  fondo: string;
  borde: string;
  texto: string;
  sigla: string;
}

export const ESTILO_CATEGORIA_PIN: Record<CategoriaPin, EstiloPin> = {
  hospedaje: { etiqueta: 'Hospedaje', fondo: '#7E57C2', borde: '#4E2D8C', texto: '#FFFFFF', sigla: 'H' },
  estacion: { etiqueta: 'Estaciones', fondo: '#2B6CB0', borde: '#1A4971', texto: '#FFFFFF', sigla: 'E' },
  interes: { etiqueta: 'Puntos de interés', fondo: '#3A7D5C', borde: '#24533C', texto: '#FFFFFF', sigla: 'P' },
  ciudad: { etiqueta: 'Ciudades', fondo: '#BE5E5E', borde: '#8F3F3F', texto: '#FFFFFF', sigla: 'C' },
};

/** Estilo visual de un pin, respetando los colores de actividad de Ikigai cuando aplica. */
export function estiloDePin(pin: PinViaje): EstiloPin {
  if (pin.categoria === 'interes') {
    if (pin.subtipo === 'alimentacion') {
      return { etiqueta: 'Restaurante', fondo: '#E07A2F', borde: '#A65418', texto: '#FFFFFF', sigla: 'R' };
    }
    if (pin.subtipo === 'importante') {
      return { etiqueta: 'Importante', fondo: '#D93829', borde: '#992217', texto: '#FFFFFF', sigla: '!' };
    }
    if (pin.subtipo === 'caminata') {
      return { etiqueta: 'Caminata', fondo: '#1F5FA8', borde: '#143F70', texto: '#FFFFFF', sigla: 'W' };
    }
    if (pin.subtipo === 'reserva') {
      return { etiqueta: 'Bajo reserva', fondo: '#2E7D4A', borde: '#1D5230', texto: '#FFFFFF', sigla: '★' };
    }
  }
  if (pin.categoria === 'ciudad' && pin.subtipo === 'atraccion') {
    return { etiqueta: 'Ciudad por atracción', fondo: '#3E7DC0', borde: '#26568A', texto: '#FFFFFF', sigla: 'C' };
  }
  return ESTILO_CATEGORIA_PIN[pin.categoria];
}

function centroDeCiudad(id?: CiudadPrincipalId): Coordenada | undefined {
  if (!id) return undefined;
  const c = CIUDADES_PRINCIPALES.find((x) => x.id === id);
  return c ? { lat: c.lat, lng: c.lon } : undefined;
}

const normalizarClave = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Recopila automáticamente todos los puntos del itinerario (hospedajes, estaciones,
 * puntos de interés, atracciones y ciudades) para mostrarlos como pines en Google Maps.
 */
export function construirPinesViaje(params: {
  ficha: Ficha;
  plan?: Plan;
  hospedajes?: Hospedaje[];
  rutasJr?: RutaShinkansen[];
}): PinViaje[] {
  const { ficha, plan, hospedajes = [], rutasJr = [] } = params;
  const pines: PinViaje[] = [];

  // 1. Hospedajes capturados en la pestaña Hospedaje.
  for (const h of hospedajes) {
    const noches = nochesEntre(h.entrada, h.salida);
    const ciudadNombre = nombreCiudad(h.ciudad);
    const posicion = coordenadasEnUrlMaps(h.ubicacion) ?? undefined;
    const esUrl = /^https?:\/\//i.test(h.ubicacion.trim());
    const nombreUrl = esUrl ? datosMapa(h.ubicacion).nombre : '';
    const consultaBase =
      !esUrl && h.ubicacion.trim()
        ? `${h.nombre}, ${h.ubicacion.trim()}, ${ciudadNombre}, Japón`
        : nombreUrl && nombreUrl !== 'Ver ubicación en Google Maps'
          ? `${nombreUrl}, ${ciudadNombre}, Japón`
          : `${h.nombre}, ${ciudadNombre}, Japón`;

    const rango = h.entrada && h.salida ? ` · ${fechaCorta(h.entrada)} → ${fechaCorta(h.salida)}` : '';
    const textoNoches = noches > 0 ? ` (${noches} ${noches === 1 ? 'noche' : 'noches'})` : '';

    pines.push({
      id: `hosp:${h.id}`,
      categoria: 'hospedaje',
      titulo: h.nombre,
      subtitulo: `${ciudadNombre}${rango}${textoNoches}`,
      ciudadId: h.ciudad,
      posicion,
      consulta: posicion ? undefined : consultaBase,
      centroBusqueda: centroDeCiudad(h.ciudad),
      urlMaps: enlaceMapaHospedaje(h, ciudadNombre),
      nota: h.notas || undefined,
      dias: [],
    });
  }

  // 2. Estaciones y puntos de interés de los días en ITI FULL.
  const estacionesVistas = new Map<
    string,
    {
      clave: string;
      nombre: string;
      ciudadId?: CiudadPrincipalId;
      lineas: Set<string>;
      dias: Set<number>;
    }
  >();
  const nombresInteresEnPlan = new Set<string>();

  const registrarEstacion = (nombre: string, clave: string, lineaId: string | undefined, ciudadFallback: CiudadPrincipalId | undefined, diaNum: number, lineaFallback?: string) => {
    const limpio = nombre.trim();
    if (!limpio) return;
    const linea = lineaPorId(lineaId);
    const ciudadId = (linea?.ciudad as CiudadPrincipalId | undefined) ?? ciudadFallback;
    const k = `${ciudadId ?? 'jp'}:${normalizarClave(limpio)}`;
    const existente = estacionesVistas.get(k);
    if (existente) {
      if (linea?.nombre) existente.lineas.add(linea.nombre);
      else if (lineaFallback) existente.lineas.add(lineaFallback);
      if (diaNum > 0) existente.dias.add(diaNum);
      if (!existente.clave && clave) existente.clave = clave;
      return;
    }
    const lineas = new Set<string>();
    if (linea?.nombre) lineas.add(linea.nombre);
    else if (lineaFallback) lineas.add(lineaFallback);
    const dias = new Set<number>();
    if (diaNum > 0) dias.add(diaNum);
    estacionesVistas.set(k, { clave, nombre: limpio, ciudadId, lineas, dias });
  };

  for (const [idx, dia] of (plan?.dias ?? []).entries()) {
    const diaNum = idx + 1;
    const ciudadDiaNombre = nombreCiudad(dia.ciudad);

    for (const act of dia.actividades) {
      if (act.tipo === 'transporte') {
        if (act.salida?.nombre) {
          registrarEstacion(act.salida.nombre, act.salida.clave, act.salida.lineaId || act.lineaId, dia.ciudad, diaNum);
        }
        if (act.destino?.nombre) {
          registrarEstacion(act.destino.nombre, act.destino.clave, act.destino.lineaId || act.lineaId, dia.ciudad, diaNum);
        }
        continue;
      }

      const urlEnNota = enlaceMapsEnNota(act.nota);
      // Las notas libres solo se convierten en pin si incluyen un enlace de Google Maps.
      if (act.tipo === 'libre' && !urlEnNota) continue;

      // Si es actividad de tipo hospedaje y ya existe como hospedaje en la pestaña Hospedaje, evitamos duplicar el pin.
      if (act.tipo === 'hospedaje') {
        const yaEnHospedajes = hospedajes.some((h) => normalizarClave(h.nombre) === normalizarClave(act.titulo));
        if (yaEnHospedajes) continue;
      }

      const posicion = urlEnNota ? (coordenadasEnUrlMaps(urlEnNota) ?? undefined) : undefined;
      const nombreEnUrl = urlEnNota ? datosMapa(urlEnNota).nombre : '';
      const consultaLugar =
        nombreEnUrl && nombreEnUrl !== 'Ver ubicación en Google Maps'
          ? `${nombreEnUrl}, ${ciudadDiaNombre}, Japón`
          : `${act.titulo}, ${ciudadDiaNombre}, Japón`;

      nombresInteresEnPlan.add(normalizarClave(act.titulo));
      const categoria: CategoriaPin = act.tipo === 'hospedaje' ? 'hospedaje' : 'interes';

      pines.push({
        id: `act:${dia.fecha}:${act.id}`,
        categoria,
        subtipo: act.tipo,
        titulo: act.titulo,
        subtitulo: `Día ${diaNum} · ${ciudadDiaNombre}${act.hora ? ` · ${act.hora}` : ''}`,
        ciudadId: dia.ciudad,
        posicion,
        consulta: posicion ? undefined : consultaLugar,
        centroBusqueda: centroDeCiudad(dia.ciudad),
        urlMaps: urlEnNota ?? urlBusquedaMapa(`${act.titulo}, ${ciudadDiaNombre}`),
        nota: quitarEnlaceMaps(act.nota) || undefined,
        dias: [diaNum],
      });
    }
  }

  // Estaciones agregadas en la pestaña JRPASS (Shinkansen / trenes JR).
  for (const ruta of rutasJr) {
    if (ruta.desde.trim()) registrarEstacion(ruta.desde, '', undefined, undefined, 0, ruta.linea);
    if (ruta.hasta.trim()) registrarEstacion(ruta.hasta, '', undefined, undefined, 0, ruta.linea);
  }

  for (const [k, est] of estacionesVistas.entries()) {
    const ciudadTexto = est.ciudadId ? nombreCiudad(est.ciudadId) : 'Japón';
    const diasOrdenados = [...est.dias].sort((a, b) => a - b);
    const partesSub: string[] = [];
    if (est.ciudadId) partesSub.push(ciudadTexto);
    if (est.lineas.size > 0) partesSub.push([...est.lineas].slice(0, 2).join(', '));
    if (diasOrdenados.length > 0) {
      partesSub.push(diasOrdenados.length === 1 ? `Día ${diasOrdenados[0]}` : `Días ${diasOrdenados.join(', ')}`);
    }

    const tienePalabraEstacion = /station|estaci[oó]n|駅/i.test(est.nombre);
    const consulta = `${est.nombre}${tienePalabraEstacion ? '' : ' Station'}, ${ciudadTexto}, Japón`;

    pines.push({
      id: `est:${k}`,
      categoria: 'estacion',
      titulo: est.clave ? `${est.nombre} (${est.clave})` : est.nombre,
      subtitulo: partesSub.join(' · ') || 'Estación del viaje',
      ciudadId: est.ciudadId,
      consulta,
      centroBusqueda: centroDeCiudad(est.ciudadId),
      urlMaps: urlBusquedaMapa(consulta),
      dias: diasOrdenados,
    });
  }

  // 3. Atracciones elegidas en la Ficha (que aún no estén en ITI FULL).
  for (const atr of ATRACCIONES) {
    if (!ficha.atracciones.includes(atr.id)) continue;
    const etiqueta = etiquetaAtraccion(atr);
    if (nombresInteresEnPlan.has(normalizarClave(atr.nombre)) || nombresInteresEnPlan.has(normalizarClave(etiqueta))) {
      continue;
    }
    const ciudadNombre = nombreCiudad(atr.ciudad);
    pines.push({
      id: `atr:${atr.id}`,
      categoria: 'interes',
      subtipo: 'reserva',
      titulo: etiqueta,
      subtitulo: `Atracción elegida · ${ciudadNombre}`,
      ciudadId: atr.ciudad,
      consulta: `${atr.nombre}, ${ciudadNombre}, Japón`,
      centroBusqueda: centroDeCiudad(atr.ciudad),
      urlMaps: urlBusquedaMapa(`${atr.nombre}, ${ciudadNombre}`),
      dias: [],
    });
  }

  // 4. Ciudades del viaje (elegidas en Ficha, por atracción o en ITINERARIO LIGHT).
  const { elegidas, porAtraccion } = ciudadesDelMapa(ficha);
  const ciudadesLight = new Set((ficha.itinerarioLight ?? []).map((t) => t.ciudad));
  const idsCiudades = new Set<CiudadPrincipalId>([...elegidas, ...porAtraccion, ...ciudadesLight]);

  for (const c of CIUDADES_PRINCIPALES) {
    if (!idsCiudades.has(c.id)) continue;
    const esElegida = elegidas.has(c.id) || ciudadesLight.has(c.id);
    pines.push({
      id: `ciu:${c.id}`,
      categoria: 'ciudad',
      subtipo: esElegida ? 'elegida' : 'atraccion',
      titulo: `${c.nombre} (${c.jp})`,
      subtitulo: esElegida ? 'Ciudad del viaje' : 'Ciudad agregada por atracción',
      ciudadId: c.id,
      posicion: { lat: c.lat, lng: c.lon },
      urlMaps: urlGoogleMaps(c.nombre),
      dias: [],
    });
  }

  return pines;
}

/** Ciudades que pueden elegirse en la Ficha y en el plan. */
export type CiudadPrincipalId =
  | 'tokio'
  | 'kioto'
  | 'osaka'
  | 'kobe'
  | 'himeji'
  | 'hiroshima'
  | 'miyajima'
  | 'fukuoka'
  | 'sapporo'
  | 'hakodate'
  | 'nara'
  | 'nikko'
  | 'utsunomiya'
  | 'kamakura'
  | 'hakone'
  | 'kawaguchiko'
  | 'fujiyoshida'
  | 'shirakawago'
  | 'takayama'
  | 'kanazawa'
  | 'nagoya'
  | 'narita';

/** Tipo de servicio contratado. Cadena vacía si aún no se ha elegido. */
export type TipoServicio = 'light' | 'full' | '';

/** Tipos de actividad que se pueden agregar al día. */
export type TipoActividad = 'interes' | 'hospedaje' | 'camino' | 'transporte' | 'libre';

/** Medios de transporte disponibles en un trayecto. */
export type MedioTransporte = 'metro' | 'tren' | 'tren-jr' | 'bus' | 'ferry' | 'teleferico' | 'funicular';

/** Una actividad dentro de un día del plan. */
export interface Actividad {
  id: string;
  tipo: TipoActividad;
  /** Nombre del lugar, hospedaje, destino, trayecto o texto libre. */
  titulo: string;
  /** Hora "HH:MM", o cadena vacía. */
  hora: string;
  nota: string;
  /** Solo en actividades de transporte. */
  medio?: MedioTransporte;
  /** Solo en actividades de transporte: costo aproximado en yenes. */
  costoYen?: number;
}

/** Un día del plan. */
export interface DiaViaje {
  /** Fecha ISO AAAA-MM-DD. El día de la semana se calcula a partir de ella. */
  fecha: string;
  ciudad: CiudadPrincipalId;
  titulo: string;
  actividades: Actividad[];
}

/** Plan del viaje: se ajusta solo con la llegada y la salida de la Ficha. */
export interface Plan {
  inicio: string;
  fin: string;
  dias: DiaViaje[];
}

/** Un tramo del itinerario de vuelo: llegada o salida. */
export interface TramoVuelo {
  /** Fecha ISO AAAA-MM-DD, o cadena vacía. */
  fecha: string;
  /** Hora "HH:MM", o cadena vacía. */
  hora: string;
  /** Código IATA del aeropuerto (ej. "NRT"), o cadena vacía. */
  aeropuerto: string;
}

/** Ficha de la persona viajera: datos generales para armar el itinerario. */
export interface Ficha {
  nombre: string;
  nacionalidad: string;
  servicio: TipoServicio;
  concierge: boolean;
  /** Número de pax: total de personas que viajan (adultos + menores). */
  pax: number;
  /** Menores de 12 años. Cuentan como pax. A partir de 12 años se cuentan como adultos. */
  menores: number;
  /** Edad de cada menor, en orden (Menor 1, Menor 2…). Texto para permitir campos vacíos. */
  edadesMenores: string[];
  /** Edad de cada adulto, en orden (Pax 1, Pax 2…). Texto para permitir campos vacíos. */
  edadesAdultos: string[];
  vuelo: { llegada: TramoVuelo; salida: TramoVuelo };
  interesesGenerales: string[];
  /** Ids de las atracciones elegidas (ver catalogos.ts). */
  atracciones: string[];
  /** Ciudades elegidas como interés principal. */
  ciudades: CiudadPrincipalId[];
  notas: string;
}

export interface Alojamiento {
  id: string;
  ciudad: CiudadPrincipalId;
  nombre: string;
  entrada: string;
  salida: string;
  direccion: string;
  direccionJp?: string;
  detalle: string;
  reservado: boolean;
}

export interface Frase {
  es: string;
  jp: string;
  romaji: string;
}

/** Una ruta de Shinkansen agregada a la viabilidad del JR Pass. */
export interface RutaShinkansen {
  id: string;
  /** Nombre de la línea, por ejemplo "JR Tokaido Shinkansen". */
  linea: string;
  desde: string;
  hasta: string;
  /** Costo estimado en yenes, capturado a mano. */
  costoYen: number;
}

export interface Gasto {
  id: string;
  dia: number;
  concepto: string;
  yen: number;
}

/** Datos fijos del viaje: hospedaje, frases y presupuesto. Todo en yenes. */
export interface Viaje {
  titulo: string;
  subtitulo: string;
  alojamientos: Alojamiento[];
  frases: Frase[];
  presupuesto: {
    /** Presupuesto diario en yenes. */
    diarioYen: number;
    /** Presupuesto total del viaje en yenes, sin vuelos ni alojamiento. */
    totalYen: number;
  };
}

/** Identificador de ciudad o bloque del viaje. 'vuelo' es un día de desplazamiento. */
export type CiudadId = 'vuelo' | 'tokio' | 'hakone' | 'kioto' | 'osaka';

/** Ciudades que pueden elegirse como interés principal y aparecer en el mapa de la Ficha. */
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

export interface Ciudad {
  nombre: string;
  jp: string;
}

export interface Parada {
  id: string;
  /** Hora exacta ("09:30") o franja ("Mañana", "Tarde", "Noche"). */
  hora?: string;
  titulo: string;
  detalle?: string;
  nota?: string;
  esVuelo?: boolean;
}

export interface DiaViaje {
  /** Fecha ISO AAAA-MM-DD. El día de la semana se calcula a partir de ella. */
  fecha: string;
  ciudad: CiudadId;
  titulo: string;
  paradas: Parada[];
}

/** Duración real del viaje y plan día a día generado a partir de ella. */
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
  ciudad: CiudadId;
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

export interface Ruta {
  id: string;
  etiqueta: string;
  desde: string;
  hasta: string;
  duracion: string;
  precioYen: number;
  lineas: string[];
  consejo?: string;
}

export interface Gasto {
  id: string;
  dia: number;
  concepto: string;
  yen: number;
}

/** Datos fijos del viaje: ciudades, hospedaje, frases, rutas y presupuesto. */
export interface Viaje {
  titulo: string;
  subtitulo: string;
  ciudades: Record<CiudadId, Ciudad>;
  alojamientos: Alojamiento[];
  frases: Frase[];
  rutas: Ruta[];
  presupuesto: {
    /** Yenes por cada peso mexicano (tipo de cambio de referencia, editable). */
    tasaYenPorMxn: number;
    /** Presupuesto diario en yenes. */
    diarioYen: number;
    /** Presupuesto total del viaje en pesos mexicanos, sin vuelos ni alojamiento. */
    totalMxn: number;
  };
}

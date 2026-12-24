/** Identificador de ciudad o bloque del viaje. 'vuelo' es un día de desplazamiento. */
export type CiudadId = 'vuelo' | 'tokio' | 'hakone' | 'kioto' | 'osaka';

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

/** Ficha de la persona viajera: datos generales para armar el itinerario. */
export interface Ficha {
  nombre: string;
  nacionalidad: string;
  pasajeros: number;
  /** Código IATA del aeropuerto de llegada (ej. "NRT"). Vacío si aún no se define. */
  aeropuertoLlegada: string;
  horaLlegada: string;
  intereses: string[];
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

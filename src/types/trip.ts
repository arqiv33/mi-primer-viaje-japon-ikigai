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
export type TipoActividad = 'interes' | 'transporte' | 'hospedaje' | 'alimentacion' | 'reserva' | 'importante' | 'caminata' | 'libre';

/** Cambio de ciudad dentro de un día: ciudad de salida y ciudad de llegada. */
export interface CambioCiudad {
  inicial: CiudadPrincipalId;
  final: CiudadPrincipalId;
}

/** Medios de transporte disponibles en un trayecto. */
export type MedioTransporte = 'metro' | 'tren-jr' | 'shinkansen' | 'tren-privado' | 'bus' | 'ferry' | 'teleferico' | 'funicular';

/** Estación elegida del catálogo, o escrita a mano (sin lineaId ni clave). */
export interface EstacionElegida {
  lineaId: string;
  clave: string;
  nombre: string;
}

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
  /** Solo en actividades de transporte: si requiere reserva (azul pastel fuerte). */
  conReserva?: boolean;
  /** Solo en transporte: línea elegida del catálogo (id de línea). */
  lineaId?: string;
  /** Solo en transporte: estación de salida y de destino. */
  salida?: EstacionElegida;
  destino?: EstacionElegida;
}

/** Un día del plan. */
export interface DiaViaje {
  /** Fecha ISO AAAA-MM-DD. El día de la semana se calcula a partir de ella. */
  fecha: string;
  ciudad: CiudadPrincipalId;
  titulo: string;
  actividades: Actividad[];
  /** Si el día es cambio de ciudad: ciudades inicial y final. */
  cambio?: CambioCiudad;
}

/** Plan del viaje: se ajusta solo con la llegada y la salida de la Ficha. */
export interface Plan {
  inicio: string;
  fin: string;
  dias: DiaViaje[];
}

/** Medios para cambiar de ciudad o hacer una excursión. */
export type MedioCambio = 'shinkansen' | 'limited-express' | 'tren-local' | 'ferry' | 'vuelo-domestico';

/** Cambio de ciudad o excursión, señalado en el calendario de la Ficha. */
export interface MovimientoCiudad {
  id: string;
  tipo: 'cambio' | 'excursion';
  /** Fecha ISO del día del movimiento. */
  fecha: string;
  /** Solo en excursiones: ciudad a la que se viaja y de la que se regresa. */
  destino?: CiudadPrincipalId;
  transporte: MedioCambio;
}

/** Una ciudad del itinerario ligero: noches generales en esa ciudad. */
export interface TramoLight {
  id: string;
  ciudad: CiudadPrincipalId;
  /** Fecha ISO de llegada a la ciudad. */
  entrada: string;
  /** Fecha ISO de salida de la ciudad. */
  salida: string;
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
  /** Organización de noches por ciudad. Organiza los días del plan. */
  itinerarioLight: TramoLight[];
  /** Cambios de ciudad y excursiones señalados en el calendario. */
  movimientos: MovimientoCiudad[];
  notas: string;
}

/** Hospedaje del itinerario. Se captura a mano, con ayuda de Google Maps. */
export interface Hospedaje {
  id: string;
  ciudad: CiudadPrincipalId;
  nombre: string;
  /** Fecha ISO AAAA-MM-DD de entrada (check-in). */
  entrada: string;
  /** Fecha ISO AAAA-MM-DD de salida (check-out). */
  salida: string;
  /** Dirección o enlace de Google Maps, pegado a mano. */
  ubicacion: string;
  notas: string;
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
  /** true si no es de JR (por ejemplo, Tokyo Monorail u otra línea). No cuenta para el JR Pass. */
  ajena: boolean;
}

/** Categorías de gasto que se registran en la pestaña Gastos. */
export type CategoriaGasto = 'transporte' | 'tours' | 'museos' | 'alimentacion' | 'souvenirs' | 'servicios';

/** Un gasto registrado en un día del viaje. Todo en yenes. */
export interface Gasto {
  id: string;
  /** Fecha ISO AAAA-MM-DD del día del plan en el que se hizo el gasto. */
  fecha: string;
  categoria: CategoriaGasto;
  concepto: string;
  yen: number;
}

/** Grupo de frases de ことば por tipo de situación. */
export interface FraseCategoria {
  titulo: string;
  frases: Frase[];
}

/** Datos fijos del viaje: ciudades, hospedaje, frases y presupuesto. Todo en yenes. */
export interface Viaje {
  titulo: string;
  subtitulo: string;
}

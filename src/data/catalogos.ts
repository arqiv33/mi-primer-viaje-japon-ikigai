import type { Actividad, CategoriaGasto, CiudadPrincipalId, MedioCambio, MedioTransporte, TipoActividad } from '../types/trip';

/** Catálogos de la Ficha y del plan. Se pueden ampliar sin tocar las pantallas. */

export interface Servicio {
  id: 'light' | 'full';
  nombre: string;
  japones: string;
  traduccion: string;
}

export const SERVICIOS: readonly Servicio[] = [
  { id: 'light', nombre: 'Itinerario Light', japones: 'うめ', traduccion: 'Ciruelo' },
  { id: 'full', nombre: 'Itinerario Full', japones: 'たけ', traduccion: 'Bambú' },
];

export const CONCIERGE = { nombre: 'Concierge', japones: 'いちご', traduccion: 'Ichigo' } as const;

export interface Aeropuerto {
  codigo: string;
  nombre: string;
  /** Ciudad a la que pertenece el aeropuerto dentro del plan. */
  ciudad: CiudadPrincipalId;
}

export const AEROPUERTOS: readonly Aeropuerto[] = [
  { codigo: 'NRT', nombre: 'Narita (Tokio)', ciudad: 'narita' },
  { codigo: 'HND', nombre: 'Haneda (Tokio)', ciudad: 'tokio' },
  { codigo: 'KIX', nombre: 'Kansai (Osaka)', ciudad: 'osaka' },
  { codigo: 'ITM', nombre: 'Itami (Osaka)', ciudad: 'osaka' },
  { codigo: 'NGO', nombre: 'Chubu (Nagoya)', ciudad: 'nagoya' },
  { codigo: 'FUK', nombre: 'Fukuoka', ciudad: 'fukuoka' },
  { codigo: 'CTS', nombre: 'Nueva Chitose (Sapporo)', ciudad: 'sapporo' },
];

export const INTERESES_GENERALES: readonly string[] = [
  'Gastronomía',
  'Historia y templos',
  'Naturaleza',
  'Compras',
  'Cultura pop y anime',
  'Onsen y relajación',
  'Fotografía',
  'Arquitectura',
  'Vida nocturna',
];

export interface CiudadPrincipal {
  id: CiudadPrincipalId;
  nombre: string;
  /** Nombre en japonés, para el cartel del día. */
  jp: string;
  /** Coordenadas aproximadas, para ubicar la ciudad en el mapa. */
  lon: number;
  lat: number;
}

export const CIUDADES_PRINCIPALES: readonly CiudadPrincipal[] = [
  { id: 'tokio', nombre: 'Tokio', jp: '東京', lon: 139.69, lat: 35.68 },
  { id: 'kioto', nombre: 'Kioto', jp: '京都', lon: 135.77, lat: 35.01 },
  { id: 'osaka', nombre: 'Osaka', jp: '大阪', lon: 135.5, lat: 34.69 },
  { id: 'kobe', nombre: 'Kobe', jp: '神戸', lon: 135.19, lat: 34.69 },
  { id: 'himeji', nombre: 'Himeji', jp: '姫路', lon: 134.69, lat: 34.83 },
  { id: 'hiroshima', nombre: 'Hiroshima', jp: '広島', lon: 132.46, lat: 34.39 },
  { id: 'miyajima', nombre: 'Miyajima', jp: '宮島', lon: 132.3, lat: 34.3 },
  { id: 'fukuoka', nombre: 'Fukuoka', jp: '福岡', lon: 130.4, lat: 33.59 },
  { id: 'sapporo', nombre: 'Sapporo', jp: '札幌', lon: 141.35, lat: 43.06 },
  { id: 'hakodate', nombre: 'Hakodate', jp: '函館', lon: 140.73, lat: 41.77 },
  { id: 'nara', nombre: 'Nara', jp: '奈良', lon: 135.83, lat: 34.68 },
  { id: 'nikko', nombre: 'Nikko', jp: '日光', lon: 139.6, lat: 36.75 },
  { id: 'utsunomiya', nombre: 'Utsunomiya', jp: '宇都宮', lon: 139.88, lat: 36.56 },
  { id: 'kamakura', nombre: 'Kamakura', jp: '鎌倉', lon: 139.55, lat: 35.32 },
  { id: 'hakone', nombre: 'Hakone', jp: '箱根', lon: 139.02, lat: 35.23 },
  { id: 'kawaguchiko', nombre: 'Kawaguchiko', jp: '河口湖', lon: 138.76, lat: 35.5 },
  { id: 'fujiyoshida', nombre: 'Fujiyoshida', jp: '富士吉田', lon: 138.79, lat: 35.44 },
  { id: 'shirakawago', nombre: 'Shirakawago', jp: '白川郷', lon: 136.9, lat: 36.26 },
  { id: 'takayama', nombre: 'Takayama', jp: '高山', lon: 137.25, lat: 36.14 },
  { id: 'kanazawa', nombre: 'Kanazawa', jp: '金沢', lon: 136.63, lat: 36.56 },
  { id: 'nagoya', nombre: 'Nagoya', jp: '名古屋', lon: 136.91, lat: 35.18 },
  { id: 'narita', nombre: 'Ciudad Narita', jp: '成田', lon: 140.32, lat: 35.78 },
];

/** Color de cada ciudad en el plan y en el cartel del día. */
const COLORES_CIUDAD: Partial<Record<CiudadPrincipalId, string>> = {
  tokio: '#233D58',
  hakone: '#3A7D5C',
  kioto: '#8F6418',
  osaka: '#D93829',
};

export function colorCiudad(id: CiudadPrincipalId): string {
  return COLORES_CIUDAD[id] ?? '#6B5B95';
}

export interface Atraccion {
  id: string;
  nombre: string;
  ciudad: CiudadPrincipalId;
  /** Texto entre paréntesis, si es distinto al nombre de la ciudad (ej. "Odaiba"). */
  etiqueta?: string;
  /** "reserva": atracción con reserva especial. "experiencia": viaje o recorrido con reserva. */
  tipo: 'reserva' | 'experiencia';
}

export const ATRACCIONES: readonly Atraccion[] = [
  { id: 'ghibli-park', nombre: 'Parque Ghibli', ciudad: 'nagoya', tipo: 'reserva' },
  { id: 'museo-ghibli', nombre: 'Museo Ghibli', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'usj', nombre: 'USJ', ciudad: 'osaka', tipo: 'reserva' },
  { id: 'museo-nintendo', nombre: 'Museo Nintendo', ciudad: 'kioto', tipo: 'reserva' },
  { id: 'pokepark', nombre: 'Pokepark', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'acuario-osaka', nombre: 'Acuario de Osaka', ciudad: 'osaka', tipo: 'reserva' },
  { id: 'sanrio-puroland', nombre: 'Sanrio Puroland', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'legoland', nombre: 'Legoland', ciudad: 'nagoya', tipo: 'reserva' },
  { id: 'kirby-fukuoka', nombre: 'Kirby Café', ciudad: 'fukuoka', tipo: 'reserva' },
  { id: 'kirby-tokio', nombre: 'Kirby Café', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'pokemon-cafe-osaka', nombre: 'Pokémon Café', ciudad: 'osaka', tipo: 'reserva' },
  { id: 'pokemon-cafe-tokio', nombre: 'Pokémon Café', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'fujiq', nombre: 'FujiQ Highland', ciudad: 'fujiyoshida', tipo: 'reserva' },
  { id: 'teamlab-borderless', nombre: 'TeamLab: Borderless', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'teamlab-planets', nombre: 'TeamLab: Planets', ciudad: 'tokio', etiqueta: 'Odaiba', tipo: 'reserva' },
  { id: 'teamlab-biovortex', nombre: 'TeamLab: Biovortex', ciudad: 'kioto', tipo: 'reserva' },
  { id: 'daikoku-pa', nombre: 'Daikoku PA', ciudad: 'tokio', tipo: 'experiencia' },
  { id: 'tren-kawaguchiko', nombre: 'Tren a Kawaguchiko', ciudad: 'kawaguchiko', tipo: 'experiencia' },
  { id: 'bus-shirakawago', nombre: 'Bus a Shirakawago', ciudad: 'shirakawago', tipo: 'experiencia' },
  { id: 'tren-takayama', nombre: 'Tren a Takayama', ciudad: 'takayama', tipo: 'experiencia' },
];

export interface LineaJr {
  id: string;
  nombre: string;
  tramo: string;
  /** 'ajeno' y 'otra' no son de JR: no cuentan para el JR Pass. */
  grupo: 'shinkansen' | 'aeropuerto' | 'ajeno' | 'otra';
  /** Costo de referencia en yenes. Es aproximado: confirmar en el sitio oficial de JR. */
  costoSugeridoYen?: number;
}

/** Líneas de JR que se eligen en la pestaña JR Pass. */
export const LINEAS_JR: readonly LineaJr[] = [
  { id: 'tokaido', nombre: 'JR Tokaido Shinkansen', tramo: 'Tokio – Shin-Osaka', grupo: 'shinkansen' },
  { id: 'sanyo', nombre: 'JR Sanyo Shinkansen', tramo: 'Shin-Osaka – Hakata', grupo: 'shinkansen' },
  { id: 'kyushu', nombre: 'JR Kyushu Shinkansen', tramo: 'Hakata – Kagoshima-Chuo', grupo: 'shinkansen' },
  { id: 'tohoku', nombre: 'JR Tohoku Shinkansen', tramo: 'Tokio – Shin-Aomori', grupo: 'shinkansen' },
  { id: 'hokkaido', nombre: 'JR Hokkaido Shinkansen', tramo: 'Shin-Aomori – Shin-Hakodate-Hokuto', grupo: 'shinkansen' },
  { id: 'joetsu', nombre: 'JR Joetsu Shinkansen', tramo: 'Tokio – Niigata', grupo: 'shinkansen' },
  { id: 'hokuriku', nombre: 'JR Hokuriku Shinkansen', tramo: 'Tokio – Tsuruga', grupo: 'shinkansen' },
  { id: 'yamagata', nombre: 'JR Yamagata Shinkansen', tramo: 'Fukushima – Shinjo', grupo: 'shinkansen' },
  { id: 'akita', nombre: 'JR Akita Shinkansen', tramo: 'Morioka – Akita', grupo: 'shinkansen' },
  {
    id: 'narita-express',
    nombre: 'JR Narita Express (N’EX)',
    tramo: 'Aeropuerto de Narita – Tokio',
    grupo: 'aeropuerto',
    costoSugeridoYen: 3070,
  },
  {
    id: 'haruka',
    nombre: 'JR Haruka (Limited Express)',
    tramo: 'Aeropuerto de Kansai – Shin-Osaka / Kioto',
    grupo: 'aeropuerto',
    costoSugeridoYen: 3000,
  },
  {
    id: 'rapid-airport',
    nombre: 'JR Rapid Airport',
    tramo: 'Aeropuerto de Shin-Chitose – Sapporo',
    grupo: 'aeropuerto',
    costoSugeridoYen: 1070,
  },
  {
    id: 'tokyo-monorail',
    nombre: 'Tokyo Monorail',
    tramo: 'Aeropuerto de Haneda – Hamamatsucho',
    grupo: 'aeropuerto',
    costoSugeridoYen: 500,
  },
  { id: 'otra', nombre: 'Otra línea', tramo: 'Escribe la ruta a mano', grupo: 'otra' },
];

/** Precios del JR Pass en yenes, por duración. */
export const PASES_JR: readonly { dias: number; precioYen: number }[] = [
  { dias: 7, precioYen: 50000 },
  { dias: 14, precioYen: 80000 },
  { dias: 21, precioYen: 100000 },
];

/** Opciones de transporte para una actividad de tipo transporte. */
export const MEDIOS_TRANSPORTE: readonly { id: MedioTransporte; nombre: string }[] = [
  { id: 'metro', nombre: 'Metro' },
  { id: 'tren', nombre: 'Tren' },
  { id: 'tren-jr', nombre: 'Tren JR' },
  { id: 'bus', nombre: 'Bus' },
  { id: 'ferry', nombre: 'Ferry' },
  { id: 'teleferico', nombre: 'Teleférico' },
  { id: 'funicular', nombre: 'Funicular' },
];

/** Abreviatura de cada ciudad para el calendario. */
export const ABREVIATURA_CIUDAD: Record<CiudadPrincipalId, string> = {
  tokio: 'TOK', kioto: 'KIO', osaka: 'OSA', kobe: 'KOB', himeji: 'HIM', hiroshima: 'HIR', miyajima: 'MIY',
  fukuoka: 'FUK', sapporo: 'SAP', hakodate: 'HKD', nara: 'NAR', nikko: 'NIK', utsunomiya: 'UTS',
  kamakura: 'KAM', hakone: 'HAK', kawaguchiko: 'KAW', fujiyoshida: 'FUJ', shirakawago: 'SHI',
  takayama: 'TAK', kanazawa: 'KAN', nagoya: 'NAG', narita: 'NTA',
};

/** Medios para cambio de ciudad y para excursiones. */
export const MEDIOS_CAMBIO: readonly { id: MedioCambio; nombre: string; corto: string; soloCambio?: boolean }[] = [
  { id: 'shinkansen', nombre: 'Shinkansen', corto: 'SHK' },
  { id: 'limited-express', nombre: 'Tren limited express', corto: 'LTD' },
  { id: 'tren-local', nombre: 'Tren local', corto: 'LOC' },
  { id: 'ferry', nombre: 'Ferry', corto: 'FER' },
  { id: 'vuelo-domestico', nombre: 'Vuelo doméstico', corto: 'VUE', soloCambio: true },
];

/** Tipos de actividad que se eligen al agregar una actividad. */
export const TIPOS_ACTIVIDAD: readonly { id: TipoActividad; nombre: string }[] = [
  { id: 'interes', nombre: 'Actividad general' },
  { id: 'transporte', nombre: 'Transporte' },
  { id: 'hospedaje', nombre: 'Hospedaje' },
  { id: 'alimentacion', nombre: 'Restaurante o comida' },
  { id: 'reserva', nombre: 'Actividad bajo reserva' },
  { id: 'importante', nombre: 'Actividad importante' },
  { id: 'libre', nombre: 'Escribir libremente' },
];

/**
 * Colores del calendario. Rojo pastel: importante. Azul pastel: transporte.
 * Azul pastel fuerte: transporte con reserva. Verde pastel: general.
 * Verde pastel fuerte: bajo reserva. Naranja: restaurante o comida.
 */
export const COLOR_TIPO_ACTIVIDAD: Record<TipoActividad, { fondo: string; texto: string }> = {
  importante: { fondo: '#F4A3A3', texto: '#1C1E26' },
  transporte: { fondo: '#A9CCEB', texto: '#1C1E26' },
  hospedaje: { fondo: '#CDB8EB', texto: '#1C1E26' },
  alimentacion: { fondo: '#F9B26B', texto: '#1C1E26' },
  reserva: { fondo: '#3FA35B', texto: '#FFFFFF' },
  interes: { fondo: '#BFE3C0', texto: '#1C1E26' },
  libre: { fondo: '#E2DDD3', texto: '#1C1E26' },
};

const COLOR_TRANSPORTE_RESERVA = { fondo: '#5B9BD5', texto: '#FFFFFF' };

/** Color de una actividad según su tipo (y si el transporte tiene reserva). */
export function colorActividad(a: Pick<Actividad, 'tipo' | 'conReserva'>): { fondo: string; texto: string } {
  if (a.tipo === 'transporte' && a.conReserva) return COLOR_TRANSPORTE_RESERVA;
  return COLOR_TIPO_ACTIVIDAD[a.tipo];
}

/** Leyenda del calendario: cada color con su nombre. */
export const LEYENDA_ACTIVIDADES: readonly { nombre: string; color: { fondo: string; texto: string } }[] = [
  { nombre: 'Actividad importante', color: COLOR_TIPO_ACTIVIDAD.importante },
  { nombre: 'Transporte', color: COLOR_TIPO_ACTIVIDAD.transporte },
  { nombre: 'Transporte con reserva', color: COLOR_TRANSPORTE_RESERVA },
  { nombre: 'Actividad general', color: COLOR_TIPO_ACTIVIDAD.interes },
  { nombre: 'Actividad bajo reserva', color: COLOR_TIPO_ACTIVIDAD.reserva },
  { nombre: 'Restaurante o comida', color: COLOR_TIPO_ACTIVIDAD.alimentacion },
];

export function nombreCiudad(id: CiudadPrincipalId): string {
  return CIUDADES_PRINCIPALES.find((c) => c.id === id)?.nombre ?? id;
}

export function kanjiCiudad(id: CiudadPrincipalId): string {
  return CIUDADES_PRINCIPALES.find((c) => c.id === id)?.jp ?? '';
}

/** Nombre de una atracción con su lugar entre paréntesis. Ejemplo: "TeamLab: Planets (Odaiba)". */
export function etiquetaAtraccion(a: Atraccion): string {
  return `${a.nombre} (${a.etiqueta ?? nombreCiudad(a.ciudad)})`;
}

export function etiquetaAeropuerto(codigo: string): string {
  return AEROPUERTOS.find((a) => a.codigo === codigo)?.nombre ?? '';
}

/** Ciudad del plan que corresponde a un aeropuerto, o undefined si no hay aeropuerto. */
export function ciudadDeAeropuerto(codigo: string): CiudadPrincipalId | undefined {
  return AEROPUERTOS.find((a) => a.codigo === codigo)?.ciudad;
}

/** Enlace de Google Maps que busca un texto (lugar, hospedaje o ciudad). Se abre en una pestaña nueva. */
export function urlBusquedaMapa(texto: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${texto}, Japón`)}`;
}

/** Enlace de Google Maps que busca la ciudad. Se abre en una pestaña nueva. */
export function urlGoogleMaps(nombre: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nombre}, Japón`)}`;
}

/** Categorías en las que se agrupan los gastos del viaje. */
export const CATEGORIAS_GASTO: readonly { id: CategoriaGasto; nombre: string }[] = [
  { id: 'transporte', nombre: 'Transporte' },
  { id: 'tours', nombre: 'Tours' },
  { id: 'museos', nombre: 'Museos y atracciones' },
  { id: 'alimentacion', nombre: 'Alimentación' },
  { id: 'souvenirs', nombre: 'Souvenirs' },
  { id: 'servicios', nombre: 'Servicios (internet, seguros, etc.)' },
];

export function nombreCategoria(id: CategoriaGasto): string {
  return CATEGORIAS_GASTO.find((c) => c.id === id)?.nombre ?? id;
}

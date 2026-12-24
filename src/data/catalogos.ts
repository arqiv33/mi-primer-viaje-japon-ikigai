import type { CiudadPrincipalId } from '../types/trip';

/** Catálogos de la Ficha. Se pueden ampliar sin tocar las pantallas. */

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

export const AEROPUERTOS: readonly { codigo: string; nombre: string }[] = [
  { codigo: 'NRT', nombre: 'Narita (Tokio)' },
  { codigo: 'HND', nombre: 'Haneda (Tokio)' },
  { codigo: 'KIX', nombre: 'Kansai (Osaka)' },
  { codigo: 'ITM', nombre: 'Itami (Osaka)' },
  { codigo: 'NGO', nombre: 'Chubu (Nagoya)' },
  { codigo: 'FUK', nombre: 'Fukuoka' },
  { codigo: 'CTS', nombre: 'Nueva Chitose (Sapporo)' },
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
  /** Coordenadas aproximadas, para ubicar la ciudad en el mapa. */
  lon: number;
  lat: number;
}

export const CIUDADES_PRINCIPALES: readonly CiudadPrincipal[] = [
  { id: 'tokio', nombre: 'Tokio', lon: 139.69, lat: 35.68 },
  { id: 'kioto', nombre: 'Kioto', lon: 135.77, lat: 35.01 },
  { id: 'osaka', nombre: 'Osaka', lon: 135.5, lat: 34.69 },
  { id: 'kobe', nombre: 'Kobe', lon: 135.19, lat: 34.69 },
  { id: 'himeji', nombre: 'Himeji', lon: 134.69, lat: 34.83 },
  { id: 'hiroshima', nombre: 'Hiroshima', lon: 132.46, lat: 34.39 },
  { id: 'miyajima', nombre: 'Miyajima', lon: 132.3, lat: 34.3 },
  { id: 'fukuoka', nombre: 'Fukuoka', lon: 130.4, lat: 33.59 },
  { id: 'sapporo', nombre: 'Sapporo', lon: 141.35, lat: 43.06 },
  { id: 'hakodate', nombre: 'Hakodate', lon: 140.73, lat: 41.77 },
  { id: 'nara', nombre: 'Nara', lon: 135.83, lat: 34.68 },
  { id: 'nikko', nombre: 'Nikko', lon: 139.6, lat: 36.75 },
  { id: 'utsunomiya', nombre: 'Utsunomiya', lon: 139.88, lat: 36.56 },
  { id: 'kamakura', nombre: 'Kamakura', lon: 139.55, lat: 35.32 },
  { id: 'hakone', nombre: 'Hakone', lon: 139.02, lat: 35.23 },
  { id: 'kawaguchiko', nombre: 'Kawaguchiko', lon: 138.76, lat: 35.5 },
  { id: 'fujiyoshida', nombre: 'Fujiyoshida', lon: 138.79, lat: 35.44 },
  { id: 'shirakawago', nombre: 'Shirakawago', lon: 136.9, lat: 36.26 },
  { id: 'takayama', nombre: 'Takayama', lon: 137.25, lat: 36.14 },
  { id: 'kanazawa', nombre: 'Kanazawa', lon: 136.63, lat: 36.56 },
  { id: 'nagoya', nombre: 'Nagoya', lon: 136.91, lat: 35.18 },
  { id: 'narita', nombre: 'Ciudad Narita', lon: 140.32, lat: 35.78 },
];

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
  // Atracciones con reserva especial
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

  // Experiencias con reserva
  { id: 'daikoku-pa', nombre: 'Daikoku PA', ciudad: 'tokio', tipo: 'experiencia' },
  { id: 'tren-kawaguchiko', nombre: 'Tren a Kawaguchiko', ciudad: 'kawaguchiko', tipo: 'experiencia' },
  { id: 'bus-shirakawago', nombre: 'Bus a Shirakawago', ciudad: 'shirakawago', tipo: 'experiencia' },
  { id: 'tren-takayama', nombre: 'Tren a Takayama', ciudad: 'takayama', tipo: 'experiencia' },
];

export function nombreCiudad(id: CiudadPrincipalId): string {
  return CIUDADES_PRINCIPALES.find((c) => c.id === id)?.nombre ?? id;
}

/** Nombre de una atracción con su lugar entre paréntesis. Ejemplo: "TeamLab: Planets (Odaiba)". */
export function etiquetaAtraccion(a: Atraccion): string {
  return `${a.nombre} (${a.etiqueta ?? nombreCiudad(a.ciudad)})`;
}

export function etiquetaAeropuerto(codigo: string): string {
  return AEROPUERTOS.find((a) => a.codigo === codigo)?.nombre ?? '';
}

/** Enlace de Google Maps que busca la ciudad. Se abre en una pestaña nueva. */
export function urlGoogleMaps(nombre: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nombre}, Japón`)}`;
}

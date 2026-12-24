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
  { id: 'hiroshima', nombre: 'Hiroshima', lon: 132.46, lat: 34.39 },
  { id: 'miyajima', nombre: 'Miyajima', lon: 132.3, lat: 34.3 },
  { id: 'fukuoka', nombre: 'Fukuoka', lon: 130.4, lat: 33.59 },
  { id: 'nara', nombre: 'Nara', lon: 135.83, lat: 34.68 },
  { id: 'nikko', nombre: 'Nikko', lon: 139.6, lat: 36.75 },
  { id: 'kamakura', nombre: 'Kamakura', lon: 139.55, lat: 35.32 },
  { id: 'hakone', nombre: 'Hakone', lon: 139.02, lat: 35.23 },
  { id: 'shirakawago', nombre: 'Shirakawago', lon: 136.9, lat: 36.26 },
  { id: 'kawaguchiko', nombre: 'Kawaguchiko', lon: 138.76, lat: 35.5 },
  { id: 'nagoya', nombre: 'Nagoya', lon: 136.91, lat: 35.18 },
];

export interface Atraccion {
  id: string;
  nombre: string;
  ciudad: CiudadPrincipalId;
  /** "reserva": atracción con reserva especial. "experiencia": opción con reserva. */
  tipo: 'reserva' | 'experiencia';
}

export const ATRACCIONES: readonly Atraccion[] = [
  { id: 'ghibli-park', nombre: 'Parque Ghibli', ciudad: 'nagoya', tipo: 'reserva' },
  { id: 'museo-ghibli', nombre: 'Museo Ghibli', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'usj', nombre: 'USJ', ciudad: 'osaka', tipo: 'reserva' },
  { id: 'museo-nintendo', nombre: 'Museo Nintendo', ciudad: 'kioto', tipo: 'reserva' },
  { id: 'pokepark', nombre: 'Pokepark', ciudad: 'tokio', tipo: 'reserva' },
  { id: 'teamlab-tokio', nombre: 'TeamLab', ciudad: 'tokio', tipo: 'experiencia' },
  { id: 'teamlab-osaka', nombre: 'TeamLab', ciudad: 'osaka', tipo: 'experiencia' },
  { id: 'teamlab-kioto', nombre: 'TeamLab', ciudad: 'kioto', tipo: 'experiencia' },
];

export function nombreCiudad(id: CiudadPrincipalId): string {
  return CIUDADES_PRINCIPALES.find((c) => c.id === id)?.nombre ?? id;
}

export function etiquetaAeropuerto(codigo: string): string {
  return AEROPUERTOS.find((a) => a.codigo === codigo)?.nombre ?? '';
}

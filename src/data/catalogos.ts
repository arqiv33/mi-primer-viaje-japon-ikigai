/** Opciones que aparecen en la Ficha. Se pueden ampliar sin tocar las pantallas. */

export const INTERESES: readonly string[] = [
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

export const AEROPUERTOS: readonly { codigo: string; nombre: string }[] = [
  { codigo: 'NRT', nombre: 'Narita (Tokio)' },
  { codigo: 'HND', nombre: 'Haneda (Tokio)' },
  { codigo: 'KIX', nombre: 'Kansai (Osaka)' },
  { codigo: 'ITM', nombre: 'Itami (Osaka)' },
  { codigo: 'NGO', nombre: 'Chubu (Nagoya)' },
  { codigo: 'FUK', nombre: 'Fukuoka' },
];

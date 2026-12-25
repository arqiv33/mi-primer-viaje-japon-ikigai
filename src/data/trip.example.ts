import type { DiaViaje, Ficha, Viaje } from '../types/trip';

/**
 * PLANTILLA DE EJEMPLO.
 * Datos ficticios para desarrollar la interfaz. El viaje real se cargará
 * desde un archivo privado (no se sube a un repositorio público).
 */

/** Datos fijos del viaje. */
export const viaje: Viaje = {
  titulo: 'Mi primer viaje a Japón',
  subtitulo: 'Por Ikigai',

  alojamientos: [
    {
      id: 'a1',
      ciudad: 'tokio',
      nombre: 'Hotel de ejemplo · Shinjuku',
      entrada: '2027-05-08',
      salida: '2027-05-12',
      direccion: '2-2-1 Nishi-Shinjuku, Shinjuku-ku',
      direccionJp: '東京都新宿区西新宿2-2-1',
      detalle: 'Habitación doble con desayuno incluido',
      reservado: true,
    },
    {
      id: 'a2',
      ciudad: 'hakone',
      nombre: 'Ryokan de ejemplo · Sengokuhara',
      entrada: '2027-05-12',
      salida: '2027-05-13',
      direccion: 'Sengokuhara, Hakone, Kanagawa',
      direccionJp: '神奈川県足柄下郡箱根町仙石原',
      detalle: 'Media pensión con baño termal privado',
      reservado: true,
    },
    {
      id: 'a3',
      ciudad: 'kioto',
      nombre: 'Hotel de ejemplo · Estación de Kioto',
      entrada: '2027-05-13',
      salida: '2027-05-18',
      direccion: 'Estación de Kioto, salida Karasuma',
      direccionJp: '京都駅',
      detalle: 'Habitación doble superior',
      reservado: true,
    },
    {
      id: 'a4',
      ciudad: 'osaka',
      nombre: 'Hotel de ejemplo · Shinsaibashi',
      entrada: '2027-05-18',
      salida: '2027-05-21',
      direccion: '1-3-3 Nishishinsaibashi, Chuo-ku',
      direccionJp: '大阪府大阪市中央区西心斎橋1-3-3',
      detalle: 'Habitación doble estándar',
      reservado: false,
    },
  ],

  frases: [
    { es: 'La cuenta, por favor', jp: 'お会計お願いします', romaji: 'Okaikei onegaishimasu' },
    { es: '¿Lleva carne?', jp: 'お肉は入っていますか？', romaji: 'Oniku wa haitte imasu ka?' },
    { es: '¿Aceptan tarjeta?', jp: 'カードは使えますか？', romaji: 'Kaado wa tsukaemasu ka?' },
    { es: '¿Dónde está el baño?', jp: 'トイレはどこですか？', romaji: 'Toire wa doko desu ka?' },
    { es: 'Para dos personas, por favor', jp: '二人です', romaji: 'Futari desu' },
    { es: '¿Cuánto cuesta?', jp: 'いくらですか？', romaji: 'Ikura desu ka?' },
  ],

  presupuesto: {
    diarioYen: 35000,
    totalYen: 415000,
  },
};

/** Ficha de ejemplo de la persona viajera. Reemplazar con sus datos reales. */
export const fichaEjemplo: Ficha = {
  nombre: 'María López',
  nacionalidad: 'Mexicana',
  servicio: 'full',
  concierge: true,
  pax: 3,
  menores: 1,
  edadesMenores: ['7'],
  edadesAdultos: ['34', '31'],
  vuelo: {
    llegada: { fecha: '2027-05-09', hora: '07:05', aeropuerto: 'HND' },
    salida: { fecha: '2027-05-21', hora: '10:25', aeropuerto: 'KIX' },
  },
  interesesGenerales: ['Gastronomía', 'Historia y templos', 'Onsen y relajación'],
  atracciones: ['museo-ghibli', 'teamlab-borderless'],
  ciudades: ['tokio', 'kioto', 'osaka', 'hakone'],
  notas: 'Cliente de ejemplo. Viaja con un menor de 7 años. Prefiere hoteles con baño privado y reservar con anticipación las atracciones.',
};

/** Días con actividades de ejemplo. Los demás días se generan con la Ficha. */
export const diasEjemplo: DiaViaje[] = [
  {
    fecha: '2027-05-09',
    ciudad: 'tokio',
    titulo: 'Llegada y primer paseo por Shinjuku',
    actividades: [
      { id: 'e1', tipo: 'transporte', titulo: 'Airport Limousine · Haneda → Shinjuku', hora: '08:30', nota: 'Compra el boleto en el mostrador.', medio: 'bus', costoYen: 1000 },
      { id: 'e2', tipo: 'hospedaje', titulo: 'Hotel de ejemplo · Shinjuku', hora: '15:00', nota: 'Entrada desde las 15:00.' },
      { id: 'e3', tipo: 'interes', titulo: 'Shinjuku Gyoen', hora: '17:00', nota: 'Parque tranquilo para descansar del jet lag.' },
    ],
  },
  {
    fecha: '2027-05-10',
    ciudad: 'tokio',
    titulo: 'Asakusa y Ueno',
    actividades: [
      { id: 'e4', tipo: 'interes', titulo: 'Templo Senso-ji', hora: '09:00', nota: 'Llega temprano para evitar filas.' },
      { id: 'e5', tipo: 'transporte', titulo: 'Asakusa → Ueno', hora: '12:00', nota: '', medio: 'metro', costoYen: 210 },
      { id: 'e6', tipo: 'libre', titulo: 'Probar takoyaki en Ameyoko.', hora: '', nota: '' },
    ],
  },
  {
    fecha: '2027-05-12',
    ciudad: 'hakone',
    titulo: 'Tren a Hakone',
    actividades: [
      { id: 'e7', tipo: 'transporte', titulo: 'Shinkansen Tokio → Odawara', hora: '10:03', nota: 'Revisa el andén en los paneles.', medio: 'tren-jr', costoYen: 4500 },
      { id: 'e8', tipo: 'camino', titulo: 'Lago Ashi', hora: '14:00', nota: 'Con el pase regional.' },
    ],
  },
  {
    fecha: '2027-05-13',
    ciudad: 'kioto',
    titulo: 'Hakone → Kioto',
    actividades: [
      { id: 'e9', tipo: 'transporte', titulo: 'Shinkansen Odawara → Kioto', hora: '13:44', nota: '', medio: 'tren-jr', costoYen: 9000 },
    ],
  },
  {
    fecha: '2027-05-14',
    ciudad: 'kioto',
    titulo: 'Fushimi Inari al amanecer',
    actividades: [
      { id: 'e10', tipo: 'transporte', titulo: 'JR Nara Line · Kioto → Inari', hora: '06:00', nota: 'Solo paran en Inari los trenes locales.', medio: 'tren', costoYen: 150 },
      { id: 'e11', tipo: 'interes', titulo: 'Santuario Fushimi Inari', hora: '06:30', nota: 'Abierto las 24 horas y gratis.' },
    ],
  },
  {
    fecha: '2027-05-18',
    ciudad: 'osaka',
    titulo: 'Traslado a Osaka',
    actividades: [
      { id: 'e12', tipo: 'transporte', titulo: 'Shinkansen Kioto → Shin-Osaka', hora: '10:00', nota: '', medio: 'tren-jr', costoYen: 1400 },
    ],
  },
  {
    fecha: '2027-05-19',
    ciudad: 'osaka',
    titulo: 'Universal Studios Japan',
    actividades: [
      { id: 'e13', tipo: 'interes', titulo: 'USJ', hora: '09:00', nota: 'Reserva el boleto con anticipación.' },
    ],
  },
];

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

  ciudades: {
    vuelo: { nombre: 'En camino', jp: '出発' },
    tokio: { nombre: 'Tokio', jp: '東京' },
    hakone: { nombre: 'Hakone', jp: '箱根' },
    kioto: { nombre: 'Kioto', jp: '京都' },
    osaka: { nombre: 'Osaka', jp: '大阪' },
  },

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

  rutas: [
    {
      id: 'r1',
      etiqueta: 'Haneda → Shinjuku',
      desde: 'Haneda',
      hasta: 'Shinjuku',
      duracion: '40 min',
      precioYen: 1000,
      lineas: ['Autobús Airport Limousine'],
      consejo: 'Sale cada 20 o 30 minutos desde la Terminal 3.',
    },
    {
      id: 'r2',
      etiqueta: 'Tokio → Odawara',
      desde: 'Tokio',
      hasta: 'Odawara',
      duracion: '35 min',
      precioYen: 4500,
      lineas: ['Shinkansen Hikari'],
      consejo: 'Revisa el andén en los paneles antes de subir.',
    },
    {
      id: 'r3',
      etiqueta: 'Kioto → Fushimi Inari',
      desde: 'Kioto',
      hasta: 'Fushimi Inari',
      duracion: '5 min',
      precioYen: 150,
      lineas: ['JR Nara Line'],
      consejo: 'Solo paran en Inari los trenes locales.',
    },
  ],

  presupuesto: {
    // Referencia aproximada: 1 MXN ≈ ¥8.30. Actualizar antes del viaje.
    tasaYenPorMxn: 8.3,
    diarioYen: 35000,
    totalMxn: 50000,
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

/** Duración de ejemplo. Los días intermedios se crean automáticamente. */
export const duracionEjemplo = { inicio: '2027-05-08', fin: '2027-05-21' };

/** Días con actividades de ejemplo. El resto se genera al definir la duración. */
export const diasEjemplo: DiaViaje[] = [
  {
    fecha: '2027-05-08',
    ciudad: 'vuelo',
    titulo: 'Vuelo a Tokio',
    paradas: [
      {
        id: 'v1',
        hora: '06:30',
        titulo: 'Vuelo Bilbao → Frankfurt',
        detalle: 'Aerolínea de ejemplo · llega a las 09:05',
        nota: 'Equipaje facturado: 1 maleta de 23 kg. Preséntate 3 horas antes.',
        esVuelo: true,
      },
      {
        id: 'v2',
        hora: '11:20',
        titulo: 'Vuelo Frankfurt → Tokio Haneda',
        detalle: 'Llega el domingo a las 07:05',
        esVuelo: true,
      },
    ],
  },
  {
    fecha: '2027-05-09',
    ciudad: 'tokio',
    titulo: 'Primer día tranquilo por Shinjuku',
    paradas: [
      { id: 't1a', hora: 'Mañana', titulo: 'Traslado al hotel', detalle: 'Autobús desde el aeropuerto' },
      { id: 't1b', hora: 'Tarde', titulo: 'Paseo por Shinjuku Gyoen', detalle: 'Parque tranquilo para descansar del jet lag' },
      { id: 't1c', hora: 'Noche', titulo: 'Cena temprana', detalle: 'Cerca del hotel' },
    ],
  },
  {
    fecha: '2027-05-10',
    ciudad: 'tokio',
    titulo: 'Asakusa y Ueno',
    paradas: [
      { id: 't2a', hora: '09:00', titulo: 'Templo Senso-ji', detalle: 'Llega temprano para evitar filas' },
      { id: 't2b', hora: '13:00', titulo: 'Parque de Ueno', detalle: 'Museo Nacional de Tokio' },
    ],
  },
  {
    fecha: '2027-05-12',
    ciudad: 'hakone',
    titulo: 'Tren a Hakone',
    paradas: [
      { id: 'h1a', hora: '10:03', titulo: 'Shinkansen Tokio → Odawara', detalle: 'Llegada a las 10:38' },
      { id: 'h1b', hora: 'Tarde', titulo: 'Lago Ashi y miradores', detalle: 'Con el pase regional' },
      { id: 'h1c', hora: '19:00', titulo: 'Cena en el ryokan', nota: 'Avisa de alergias con anticipación.' },
    ],
  },
  {
    fecha: '2027-05-13',
    ciudad: 'kioto',
    titulo: 'Hakone → Kioto',
    paradas: [{ id: 'k1a', hora: '13:44', titulo: 'Shinkansen Odawara → Kioto', detalle: 'Llegada a las 15:40' }],
  },
  {
    fecha: '2027-05-14',
    ciudad: 'kioto',
    titulo: 'Fushimi Inari al amanecer',
    paradas: [
      { id: 'k2a', hora: 'Temprano', titulo: 'Santuario Fushimi Inari', detalle: 'Abierto las 24 horas y gratis' },
      { id: 'k2b', hora: 'Tarde', titulo: 'Gion al anochecer', detalle: 'En las calles privadas no se puede fotografiar a las geishas' },
    ],
  },
  {
    fecha: '2027-05-18',
    ciudad: 'osaka',
    titulo: 'Traslado a Osaka',
    paradas: [{ id: 'o1a', hora: 'Mañana', titulo: 'Tren Kioto → Osaka', detalle: 'Sale de la estación de Kioto' }],
  },
  {
    fecha: '2027-05-19',
    ciudad: 'osaka',
    titulo: 'Universal Studios Japan',
    paradas: [
      { id: 'o2a', hora: 'Temprano', titulo: 'Universal Studios Japan', detalle: 'Compra los boletos con anticipación' },
    ],
  },
];

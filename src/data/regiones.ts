/**
 * Regiones de Japón con su color en el mapa. Los puntos de referencia (anclas) son
 * aproximados: definen a qué región pertenece cada zona. Son una guía visual.
 */
export interface Region {
  id: string;
  nombre: string;
  color: string;
  colorCosta: string;
  prefecturas: string[];
  /** Puntos de referencia (longitud, latitud). */
  anclas: [number, number][];
}

export const REGIONES: readonly Region[] = [
  {
    id: 'hokkaido',
    nombre: 'Hokkaidō',
    color: '#CDEBE4',
    colorCosta: '#9FD6C8',
    prefecturas: ['Hokkaidō (capital: Sapporo)'],
    anclas: [[141.35, 43.06], [142.36, 43.77], [140.73, 41.77], [144.38, 42.98], [143.2, 44.1]],
  },
  {
    id: 'tohoku',
    nombre: 'Tōhoku',
    color: '#F9D7C6',
    colorCosta: '#EDB497',
    prefecturas: ['Akita', 'Aomori', 'Fukushima', 'Iwate', 'Miyagi', 'Yamagata'],
    anclas: [[140.9, 38.27], [140.74, 40.82], [140.47, 37.75], [141.15, 39.7], [140.36, 38.24], [140.1, 39.72]],
  },
  {
    id: 'kanto',
    nombre: 'Kantō',
    color: '#FBEBA8',
    colorCosta: '#E8CF6E',
    prefecturas: ['Chiba', 'Gunma', 'Ibaraki', 'Kanagawa', 'Saitama', 'Tochigi', 'Tokio'],
    anclas: [[139.69, 35.68], [139.64, 35.44], [139.65, 35.86], [140.12, 35.6], [140.45, 36.34], [139.88, 36.57], [139.06, 36.39]],
  },
  {
    id: 'chubu',
    nombre: 'Chūbu',
    color: '#DCCDF0',
    colorCosta: '#BBA3DD',
    prefecturas: ['Aichi', 'Fukui', 'Gifu', 'Ishikawa', 'Nagano', 'Niigata', 'Shizuoka', 'Toyama', 'Yamanashi'],
    anclas: [[139.02, 37.9], [138.18, 36.65], [136.9, 35.2], [136.62, 36.59], [138.38, 34.98], [137.21, 36.7], [138.57, 35.66], [136.22, 36.07], [136.76, 35.43]],
  },
  {
    id: 'kansai',
    nombre: 'Kansai (Kinki)',
    color: '#FAC9D3',
    colorCosta: '#EE9FB0',
    prefecturas: ['Hyōgo', 'Kioto', 'Mie', 'Nara', 'Osaka', 'Shiga', 'Wakayama'],
    anclas: [[135.5, 34.69], [135.77, 35.01], [136.5, 34.73], [135.83, 34.69], [135.2, 34.23], [135.87, 35.0], [135.19, 34.69]],
  },
  {
    id: 'chugoku',
    nombre: 'Chūgoku',
    color: '#CDEBC3',
    colorCosta: '#9DD58E',
    prefecturas: ['Hiroshima', 'Okayama', 'Shimane', 'Tottori', 'Yamaguchi'],
    anclas: [[132.46, 34.39], [133.93, 34.66], [133.05, 35.47], [134.24, 35.5], [131.47, 34.19]],
  },
  {
    id: 'shikoku',
    nombre: 'Shikoku',
    color: '#FCDBB8',
    colorCosta: '#F3B67E',
    prefecturas: ['Ehime', 'Kagawa', 'Kōchi', 'Tokushima'],
    anclas: [[132.77, 33.84], [134.04, 34.34], [133.53, 33.56], [134.56, 34.07]],
  },
  {
    id: 'kyushu-okinawa',
    nombre: 'Kyūshū y Okinawa',
    color: '#E6D8C3',
    colorCosta: '#C8B290',
    prefecturas: ['Fukuoka', 'Kagoshima', 'Kumamoto', 'Miyazaki', 'Nagasaki', 'Ōita', 'Okinawa', 'Saga'],
    anclas: [[130.4, 33.59], [130.56, 31.56], [130.74, 32.8], [131.42, 31.91], [129.87, 32.74], [131.6, 33.24], [127.68, 26.21], [130.3, 33.25]],
  },
];

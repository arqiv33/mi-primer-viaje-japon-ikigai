/**
 * Mapa esquemático de Japón: contorno simplificado de las islas principales.
 * Coordenadas en (longitud, latitud). No es cartográfico: sirve para ubicar
 * las ciudades del viaje. Se puede reemplazar por un mapa oficial en SVG.
 */
export const ISLAS: Record<string, [number, number][]> = {
  honshu: [
    [140.9, 41.5], [141.3, 40.9], [141.5, 40.3], [141.9, 39.6], [141.8, 39.0], [141.2, 38.4],
    [140.9, 37.6], [140.9, 37.0], [140.8, 36.5], [140.6, 36.0], [140.85, 35.7], [140.9, 35.1],
    [140.1, 34.9], [139.8, 35.2], [139.6, 35.3], [139.5, 35.0], [138.9, 34.6], [138.5, 34.6],
    [138.0, 34.6], [137.2, 34.6], [136.8, 34.7], [136.2, 34.6], [135.8, 33.9], [135.8, 33.45],
    [135.5, 33.8], [135.1, 34.2], [135.4, 34.6], [134.6, 34.6], [133.5, 34.4], [132.6, 34.3],
    [131.9, 34.0], [130.9, 33.95], [131.6, 34.4], [131.2, 34.4], [132.3, 35.0], [133.2, 35.5],
    [134.2, 35.6], [135.0, 35.7], [135.8, 35.6], [136.2, 36.3], [136.8, 37.3], [137.3, 37.5],
    [137.2, 37.0], [138.3, 37.8], [139.0, 37.9], [139.2, 38.5], [139.9, 39.4], [140.0, 39.9],
    [140.1, 40.6], [140.3, 41.3],
  ],
  hokkaido: [
    [141.6, 45.5], [142.0, 45.2], [143.0, 44.7], [144.2, 44.1], [145.3, 43.4], [144.4, 42.9],
    [143.3, 42.0], [141.8, 42.3], [140.9, 41.5], [140.0, 41.5], [140.3, 42.2], [140.0, 42.7],
    [140.4, 43.3], [141.4, 43.4], [141.7, 44.4],
  ],
  kyushu: [
    [130.9, 33.95], [131.6, 33.6], [131.9, 33.2], [131.4, 32.2], [131.4, 31.5], [130.7, 30.9],
    [130.3, 31.2], [130.2, 31.9], [129.9, 32.4], [129.6, 32.9], [129.9, 33.4], [130.4, 33.6],
  ],
  shikoku: [
    [132.0, 33.5], [132.8, 33.9], [133.5, 34.3], [134.2, 34.3], [134.7, 34.2], [134.6, 33.8],
    [134.2, 33.3], [133.5, 33.5], [132.9, 32.8], [132.5, 33.1],
  ],
  sado: [[138.25, 37.85], [138.55, 37.8], [138.7, 38.1], [138.5, 38.3], [138.25, 38.1]],
  awaji: [[134.7, 34.6], [135.0, 34.5], [135.0, 34.2], [134.7, 34.2]],
};

/** Ubicación aproximada del Monte Fuji. */
export const FUJI = { lon: 138.73, lat: 35.36 };

/** Tamaño del lienzo y escala de proyección. */
export const VIEW = { ancho: 270, alto: 300, lonMin: 129.2, latMax: 46.0, escala: 19 };

/** Convierte longitud y latitud en coordenadas del lienzo (proyección plana sencilla). */
export function proyectar(lon: number, lat: number): [number, number] {
  const factor = Math.cos((36 * Math.PI) / 180);
  const x = (lon - VIEW.lonMin) * factor * VIEW.escala;
  const y = (VIEW.latMax - lat) * VIEW.escala;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

/** Atributo "points" de un polígono SVG a partir de una lista de coordenadas geográficas. */
export function trazado(puntos: [number, number][]): string {
  return puntos.map(([lon, lat]) => proyectar(lon, lat).join(',')).join(' ');
}

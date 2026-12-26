import { ISLAS, VIEW, proyectar } from '../data/mapaJapon';
import { REGIONES } from '../data/regiones';

/** Tamaño de cada píxel, en unidades del lienzo. Más pequeño = más detalle. */
export const CELDA = 2;
const COLUMNAS = Math.round(VIEW.ancho / CELDA);
const FILAS = Math.round(VIEW.alto / CELDA);

type Punto = [number, number];

/** Contornos de las islas ya proyectados al lienzo. */
const CONTORNOS: Punto[][] = Object.values(ISLAS).map((p) => p.map(([lon, lat]) => proyectar(lon, lat)));

/** Puntos de referencia de las regiones, ya proyectados. */
const ANCLAS: { idx: number; x: number; y: number }[] = REGIONES.flatMap((r, idx) =>
  r.anclas.map(([lon, lat]) => {
    const [x, y] = proyectar(lon, lat);
    return { idx, x, y };
  }),
);

/** Índice de la región más cercana a un punto del lienzo. */
export function indiceRegionEn(x: number, y: number): number {
  let mejor = 0;
  let distancia = Infinity;
  for (const a of ANCLAS) {
    const d = (a.x - x) ** 2 + (a.y - y) ** 2;
    if (d < distancia) {
      distancia = d;
      mejor = a.idx;
    }
  }
  return mejor;
}

/** ¿El punto está dentro del polígono? (método del rayo). */
function dentro(x: number, y: number, poly: Punto[]): boolean {
  let estaDentro = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) estaDentro = !estaDentro;
  }
  return estaDentro;
}

/** Un cuadrito de la cuadrícula en formato de trazo SVG. */
const cuadro = (c: number, r: number) => `M${c * CELDA} ${r * CELDA}h${CELDA}v${CELDA}h-${CELDA}z`;

/** Patrón de olas: pequeños trazos en el mar. */
const esOla = (r: number, c: number) => r % 3 === 1 && c % 6 < 2;

/** Okinawa se dibuja en un recuadro aparte, fuera de escala (coordenadas de celda). */
const OKINAWA: [number, number][] = [
  [103, 137], [104, 137], [104, 138], [105, 138], [105, 139], [106, 139], [107, 140],
  [112, 144], [113, 144], [112, 145], [100, 148], [101, 148],
];

/** Recuadro de Okinawa en unidades del lienzo (para detectar el toque). */
export const CAJA_OKINAWA = { x: 200, y: 268, ancho: 62, alto: 34 };

export interface TrazosRegion {
  id: string;
  interior: string;
  costa: string;
}

export interface MapaPixeles {
  mar: string;
  ola: string;
  espuma: string;
  bordes: string;
  regiones: TrazosRegion[];
  okinawa: string;
}

function construir(): MapaPixeles {
  // Qué región ocupa cada celda de tierra (-1 si es mar).
  const region: number[][] = [];
  for (let r = 0; r < FILAS; r++) {
    const fila: number[] = [];
    for (let c = 0; c < COLUMNAS; c++) {
      const x = c * CELDA + CELDA / 2;
      const y = r * CELDA + CELDA / 2;
      fila.push(CONTORNOS.some((poly) => dentro(x, y, poly)) ? indiceRegionEn(x, y) : -1);
    }
    region.push(fila);
  }

  const esTierra = (r: number, c: number) => r >= 0 && r < FILAS && c >= 0 && c < COLUMNAS && region[r][c] >= 0;
  const vecinos = (r: number, c: number): [number, number][] => [
    [r - 1, c],
    [r + 1, c],
    [r, c - 1],
    [r, c + 1],
  ];

  let mar = '';
  let ola = '';
  let espuma = '';
  let bordes = '';
  const costa: string[] = REGIONES.map(() => '');
  const interior: string[] = REGIONES.map(() => '');

  for (let r = 0; r < FILAS; r++) {
    for (let c = 0; c < COLUMNAS; c++) {
      const idx = region[r][c];
      if (idx >= 0) {
        const vec = vecinos(r, c);
        const enCosta = vec.some(([rr, cc]) => !esTierra(rr, cc));
        const enBorde = vec.some(([rr, cc]) => esTierra(rr, cc) && region[rr][cc] !== idx);
        if (enCosta) costa[idx] += cuadro(c, r);
        else if (enBorde) bordes += cuadro(c, r);
        else interior[idx] += cuadro(c, r);
      } else {
        const enEspuma = vecinos(r, c).some(([rr, cc]) => esTierra(rr, cc));
        if (enEspuma) espuma += cuadro(c, r);
        else if (esOla(r, c)) ola += cuadro(c, r);
        else mar += cuadro(c, r);
      }
    }
  }

  const okinawa = OKINAWA.map(([c, r]) => cuadro(c, r)).join('');

  return {
    mar,
    ola,
    espuma,
    bordes,
    regiones: REGIONES.map((r, i) => ({ id: r.id, interior: interior[i], costa: costa[i] })),
    okinawa,
  };
}

let cache: MapaPixeles | null = null;

/** Calcula el mapa en píxeles una sola vez y lo reutiliza. */
export function mapaPixeles(): MapaPixeles {
  if (!cache) cache = construir();
  return cache;
}

/** Forma pixel art del Monte Fuji (1 = píxel). Las dos primeras filas son la nieve. */
export const FUJI_PIXELES = ['....#....', '...###...', '..#####..', '.#######.', '#########'];

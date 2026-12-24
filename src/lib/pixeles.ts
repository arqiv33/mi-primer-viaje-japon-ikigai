import { ISLAS, VIEW, proyectar } from '../data/mapaJapon';

/** Tamaño de cada píxel del mapa, en unidades del lienzo. */
export const CELDA = 3;
const COLUMNAS = Math.round(VIEW.ancho / CELDA);
const FILAS = Math.round(VIEW.alto / CELDA);

type Punto = [number, number];

/** Contornos de las islas ya proyectados al lienzo. */
const CONTORNOS: Punto[][] = Object.values(ISLAS).map((p) => p.map(([lon, lat]) => proyectar(lon, lat)));

/** ¿El punto está dentro del polígono? (método del rayo). */
function dentro(x: number, y: number, poly: Punto[]): boolean {
  let dentroDe = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentroDe = !dentroDe;
  }
  return dentroDe;
}

/** Trazos de cada tipo de píxel, listos para usarse en un <path>. */
export interface MapaPixeles {
  mar: string;
  ola: string;
  espuma: string;
  costa: string;
  tierra: string;
  sombra: string;
}

/** Un cuadrito de la cuadrícula en formato de trazo SVG. */
const cuadro = (c: number, r: number) => `M${c * CELDA} ${r * CELDA}h${CELDA}v${CELDA}h-${CELDA}z`;

/** Patrón de olas: pequeños trazos en el mar. */
const esOla = (r: number, c: number) => r % 3 === 1 && c % 6 < 2;

function construir(): MapaPixeles {
  const tierra: boolean[][] = [];
  for (let r = 0; r < FILAS; r++) {
    const fila: boolean[] = [];
    for (let c = 0; c < COLUMNAS; c++) {
      const x = c * CELDA + CELDA / 2;
      const y = r * CELDA + CELDA / 2;
      fila.push(CONTORNOS.some((poly) => dentro(x, y, poly)));
    }
    tierra.push(fila);
  }

  const esTierra = (r: number, c: number) => r >= 0 && r < FILAS && c >= 0 && c < COLUMNAS && tierra[r][c];
  const vecinos = (r: number, c: number): [number, number][] => [
    [r - 1, c],
    [r + 1, c],
    [r, c - 1],
    [r, c + 1],
  ];

  let mar = '';
  let ola = '';
  let espuma = '';
  let costa = '';
  let tierraTrazo = '';
  let sombra = '';

  for (let r = 0; r < FILAS; r++) {
    for (let c = 0; c < COLUMNAS; c++) {
      if (tierra[r][c]) {
        const enCosta = vecinos(r, c).some(([rr, cc]) => !esTierra(rr, cc));
        if (enCosta) costa += cuadro(c, r);
        else if ((r * 3 + c * 5) % 7 === 0) sombra += cuadro(c, r);
        else tierraTrazo += cuadro(c, r);
      } else {
        const enEspuma = vecinos(r, c).some(([rr, cc]) => esTierra(rr, cc));
        if (enEspuma) espuma += cuadro(c, r);
        else if (esOla(r, c)) ola += cuadro(c, r);
        else mar += cuadro(c, r);
      }
    }
  }

  return { mar, ola, espuma, costa, tierra: tierraTrazo, sombra };
}

let cache: MapaPixeles | null = null;

/** Calcula el mapa en píxeles una sola vez y lo reutiliza. */
export function mapaPixeles(): MapaPixeles {
  if (!cache) cache = construir();
  return cache;
}

/** Forma pixel art del Monte Fuji (1 = píxel). Las dos primeras filas son la nieve. */
export const FUJI_PIXELES = ['....#....', '...###...', '..#####..', '.#######.', '#########'];

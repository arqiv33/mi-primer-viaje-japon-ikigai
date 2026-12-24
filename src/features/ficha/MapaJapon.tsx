import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ExternalLink, Minus, Plus, RotateCcw } from 'lucide-react';
import { CIUDADES_PRINCIPALES, urlGoogleMaps } from '../../data/catalogos';
import { FUJI, VIEW, proyectar } from '../../data/mapaJapon';
import { CELDA, FUJI_PIXELES, mapaPixeles } from '../../lib/pixeles';
import type { CiudadPrincipalId } from '../../types/trip';

interface Props {
  elegidas: CiudadPrincipalId[];
  porAtraccion: CiudadPrincipalId[];
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 4;

/** Desplazamiento de la etiqueta de algunas ciudades (unidades del mapa a zoom 1). */
const AJUSTE: Partial<Record<CiudadPrincipalId, { dx: number; dy: number; anclaje?: 'end' }>> = {
  kioto: { dx: -8, dy: -6, anclaje: 'end' },
  osaka: { dx: 7, dy: 12 },
  kobe: { dx: -8, dy: 4, anclaje: 'end' },
  himeji: { dx: 7, dy: 7 },
  nara: { dx: 7, dy: -5 },
  miyajima: { dx: 7, dy: 10 },
  hiroshima: { dx: 7, dy: -4 },
  hakone: { dx: 7, dy: 9 },
  tokio: { dx: 7, dy: -2 },
  kawaguchiko: { dx: -7, dy: -5, anclaje: 'end' },
  fujiyoshida: { dx: -7, dy: 6, anclaje: 'end' },
  kamakura: { dx: -7, dy: 10, anclaje: 'end' },
  utsunomiya: { dx: 7, dy: 9 },
};

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Mapa de Japón en estilo pixel art, con zoom, arrastre y enlaces a Google Maps. */
export function MapaJapon({ elegidas, porAtraccion }: Props) {
  const [zoom, setZoom] = useState(ZOOM_MIN);
  const [centro, setCentro] = useState<[number, number]>([VIEW.ancho / 2, VIEW.alto / 2]);
  const svgRef = useRef<SVGSVGElement>(null);
  const arrastre = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null);

  const ancho = VIEW.ancho / zoom;
  const alto = VIEW.alto / zoom;
  const x0 = limitar(centro[0] - ancho / 2, 0, VIEW.ancho - ancho);
  const y0 = limitar(centro[1] - alto / 2, 0, VIEW.alto - alto);

  /** Tamaño constante en pantalla para trazos y textos. */
  const medida = (v: number) => v / zoom;

  const px = mapaPixeles();
  const marcadas = CIUDADES_PRINCIPALES.filter((c) => elegidas.includes(c.id) || porAtraccion.includes(c.id));
  const [fujiX, fujiY] = proyectar(FUJI.lon, FUJI.lat);
  const fujiInicioX = Math.round(fujiX / CELDA) * CELDA - Math.floor(FUJI_PIXELES[0].length / 2) * CELDA;
  const fujiInicioY = Math.round(fujiY / CELDA) * CELDA - Math.floor(FUJI_PIXELES.length / 2) * CELDA;

  function fijarZoom(nuevo: number) {
    const z = limitar(Math.round(nuevo * 100) / 100, ZOOM_MIN, ZOOM_MAX);
    setZoom(z);
    if (z === ZOOM_MIN) {
      setCentro([VIEW.ancho / 2, VIEW.alto / 2]);
    } else if (zoom === ZOOM_MIN && marcadas.length > 0) {
      const pts = marcadas.map((c) => proyectar(c.lon, c.lat));
      setCentro([
        pts.reduce((s, p) => s + p[0], 0) / pts.length,
        pts.reduce((s, p) => s + p[1], 0) / pts.length,
      ]);
    }
  }

  function inicioArrastre(e: ReactPointerEvent<SVGSVGElement>) {
    if (zoom === ZOOM_MIN) return;
    arrastre.current = { x: e.clientX, y: e.clientY, cx: x0 + ancho / 2, cy: y0 + alto / 2 };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moverArrastre(e: ReactPointerEvent<SVGSVGElement>) {
    const a = arrastre.current;
    const el = svgRef.current;
    if (!a || !el) return;
    const rect = el.getBoundingClientRect();
    setCentro([
      a.cx - (e.clientX - a.x) * (ancho / rect.width),
      a.cy - (e.clientY - a.y) * (alto / rect.height),
    ]);
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-borde" style={{ background: '#CFEAF5' }}>
        <svg
          ref={svgRef}
          viewBox={`${x0} ${y0} ${ancho} ${alto}`}
          role="img"
          aria-label="Mapa de Japón en estilo pixel art, con las ciudades del viaje"
          className="block w-full select-none"
          style={{ touchAction: zoom > ZOOM_MIN ? 'none' : 'auto', cursor: zoom > ZOOM_MIN ? 'grab' : 'default' }}
          shapeRendering="crispEdges"
          onPointerDown={inicioArrastre}
          onPointerMove={moverArrastre}
          onPointerUp={() => (arrastre.current = null)}
          onPointerCancel={() => (arrastre.current = null)}
        >
          {/* Mar y olas */}
          <rect x="0" y="0" width={VIEW.ancho} height={VIEW.alto} fill="#CFEAF5" />
          <path d={px.ola} fill="#A9D6EA" />
          {/* Espuma, costa y tierra */}
          <path d={px.espuma} fill="#FFFFFF" />
          <path d={px.costa} fill="#E7A2B5" />
          <path d={px.tierra} fill="#FFFBF0" />
          <path d={px.sombra} fill="#F7E9D4" />

          {/* Monte Fuji en píxeles */}
          {FUJI_PIXELES.map((fila, r) =>
            fila.split('').map((celda, c) =>
              celda === '#' ? (
                <rect
                  key={`f${r}-${c}`}
                  x={fujiInicioX + c * CELDA}
                  y={fujiInicioY + r * CELDA}
                  width={CELDA}
                  height={CELDA}
                  fill={r < 2 ? '#FFFFFF' : '#8FA6C4'}
                />
              ) : null,
            ),
          )}
          <text
            x={fujiInicioX + (FUJI_PIXELES[0].length * CELDA) / 2}
            y={fujiInicioY - medida(4)}
            textAnchor="middle"
            fontSize={medida(10)}
            fontWeight="700"
            fill="#4E5B70"
            stroke="#FFFBF0"
            strokeWidth={medida(3)}
            paintOrder="stroke"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Monte Fuji
          </text>

          {/* Ciudades del viaje */}
          {marcadas.map((c) => {
            const [x, y] = proyectar(c.lon, c.lat);
            const cx = Math.round(x / CELDA) * CELDA;
            const cy = Math.round(y / CELDA) * CELDA;
            const esElegida = elegidas.includes(c.id);
            const color = esElegida ? '#F0637F' : '#3E7DC0';
            const ajuste = AJUSTE[c.id] ?? { dx: 7, dy: 3.5 };
            return (
              <g key={c.id}>
                <rect x={cx - CELDA} y={cy - CELDA} width={CELDA * 3} height={CELDA * 3} fill="#FFFFFF" />
                <rect x={cx} y={cy} width={CELDA} height={CELDA} fill={color} />
                <text
                  x={cx + ajuste.dx / zoom}
                  y={cy + ajuste.dy / zoom}
                  textAnchor={ajuste.anclaje}
                  fontSize={medida(11)}
                  fontWeight="700"
                  fill="#3A3F4B"
                  stroke="#FFFBF0"
                  strokeWidth={medida(3.2)}
                  paintOrder="stroke"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {c.nombre}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Controles de zoom */}
        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => fijarZoom(zoom * 1.5)}
            disabled={zoom >= ZOOM_MAX}
            aria-label="Acercar el mapa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40"
          >
            <Plus size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => fijarZoom(zoom / 1.5)}
            disabled={zoom <= ZOOM_MIN}
            aria-label="Alejar el mapa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40"
          >
            <Minus size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => fijarZoom(ZOOM_MIN)}
            disabled={zoom === ZOOM_MIN}
            aria-label="Restablecer el mapa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40"
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {marcadas.length === 0 ? (
        <p className="text-center text-sm text-tinta2">Elige ciudades o atracciones para verlas en el mapa.</p>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-tinta2">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3" style={{ background: '#F0637F' }} aria-hidden="true" /> Ciudad elegida
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3" style={{ background: '#3E7DC0' }} aria-hidden="true" /> Por una atracción
            </span>
          </div>

          {/* Enlaces a Google Maps de las ciudades del mapa */}
          <ul className="grid grid-cols-2 gap-2">
            {marcadas.map((c) => (
              <li key={c.id}>
                <a
                  href={urlGoogleMaps(c.nombre)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl border border-borde bg-superficie px-3 py-2 text-sm font-semibold text-indigo hover:brightness-95"
                >
                  <span className="truncate">{c.nombre}</span>
                  <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="text-center text-xs text-tinta2">
        Usa + y − para acercar o alejar. Con el mapa acercado, arrástralo para moverlo.
      </p>
    </div>
  );
}

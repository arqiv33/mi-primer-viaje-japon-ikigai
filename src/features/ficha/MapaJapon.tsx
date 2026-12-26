import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ExternalLink, Minus, Plus, RotateCcw } from 'lucide-react';
import { CIUDADES_PRINCIPALES, urlGoogleMaps } from '../../data/catalogos';
import { FUJI, VIEW, proyectar } from '../../data/mapaJapon';
import { REGIONES } from '../../data/regiones';
import { CAJA_OKINAWA, CELDA, FUJI_PIXELES, indiceRegionEn, mapaPixeles } from '../../lib/pixeles';
import type { CiudadPrincipalId } from '../../types/trip';

interface Props {
  elegidas: CiudadPrincipalId[];
  porAtraccion: CiudadPrincipalId[];
}

const ZOOM_MIN = 1;
const ZOOM_MAX = 4;
const KYUSHU_IDX = REGIONES.findIndex((r) => r.id === 'kyushu-okinawa');

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Mapa de Japón en pixel art, dividido por regiones. Toca una región o una ciudad para ver su nombre. */
export function MapaJapon({ elegidas, porAtraccion }: Props) {
  const [zoom, setZoom] = useState(ZOOM_MIN);
  const [centro, setCentro] = useState<[number, number]>([VIEW.ancho / 2, VIEW.alto / 2]);
  const [regionId, setRegionId] = useState<string | null>(null);
  const [ciudadId, setCiudadId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gesto = useRef<{ x: number; y: number; cx: number; cy: number; movido: boolean } | null>(null);

  const ancho = VIEW.ancho / zoom;
  const alto = VIEW.alto / zoom;
  const x0 = limitar(centro[0] - ancho / 2, 0, VIEW.ancho - ancho);
  const y0 = limitar(centro[1] - alto / 2, 0, VIEW.alto - alto);

  /** Tamaño constante en pantalla para trazos y textos. */
  const medida = (v: number) => v / zoom;

  const px = mapaPixeles();
  const marcadas = CIUDADES_PRINCIPALES.filter((c) => elegidas.includes(c.id) || porAtraccion.includes(c.id));
  const regionSel = REGIONES.find((r) => r.id === regionId) ?? null;
  const ciudadSel = marcadas.find((c) => c.id === ciudadId) ?? null;
  const [fujiX, fujiY] = proyectar(FUJI.lon, FUJI.lat);
  const fujiInicioX = Math.round(fujiX / CELDA) * CELDA - Math.floor(FUJI_PIXELES[0].length / 2) * CELDA * 1;
  const fujiInicioY = Math.round(fujiY / CELDA) * CELDA - Math.floor(FUJI_PIXELES.length / 2) * CELDA * 1;

  function fijarZoom(nuevo: number) {
    const z = limitar(Math.round(nuevo * 100) / 100, ZOOM_MIN, ZOOM_MAX);
    setZoom(z);
    if (z === ZOOM_MIN) {
      setCentro([VIEW.ancho / 2, VIEW.alto / 2]);
    } else if (zoom === ZOOM_MIN && marcadas.length > 0) {
      const pts = marcadas.map((c) => proyectar(c.lon, c.lat));
      setCentro([pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]);
    }
  }

  /** Convierte un punto de la pantalla en coordenadas del lienzo. */
  function aLienzo(clientX: number, clientY: number): [number, number] | null {
    const el = svgRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return [x0 + ((clientX - rect.left) * ancho) / rect.width, y0 + ((clientY - rect.top) * alto) / rect.height];
  }

  function elegirRegion(id: string) {
    setRegionId((actual) => (actual === id ? null : id));
  }

  /** Toque sin arrastre: primero busca una ciudad cercana; si no hay, elige la región. */
  function alTocar(clientX: number, clientY: number) {
    const p = aLienzo(clientX, clientY);
    if (!p) return;
    const [vx, vy] = p;

    let cercana: string | null = null;
    let distancia = Infinity;
    for (const c of marcadas) {
      const [x, y] = proyectar(c.lon, c.lat);
      const d = Math.hypot(x - vx, y - vy);
      if (d < distancia) {
        distancia = d;
        cercana = c.id;
      }
    }
    if (cercana && distancia <= 10 / zoom) {
      setCiudadId((actual) => (actual === cercana ? null : cercana));
      return;
    }

    if (vx >= CAJA_OKINAWA.x && vy >= CAJA_OKINAWA.y) {
      elegirRegion(REGIONES[KYUSHU_IDX].id);
      return;
    }
    elegirRegion(REGIONES[indiceRegionEn(vx, vy)].id);
  }

  function inicioArrastre(e: ReactPointerEvent<SVGSVGElement>) {
    gesto.current = { x: e.clientX, y: e.clientY, cx: x0 + ancho / 2, cy: y0 + alto / 2, movido: false };
    if (zoom > ZOOM_MIN) e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moverArrastre(e: ReactPointerEvent<SVGSVGElement>) {
    const g = gesto.current;
    const el = svgRef.current;
    if (!g || !el) return;
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 5) g.movido = true;
    if (!g.movido || zoom === ZOOM_MIN) return;
    const rect = el.getBoundingClientRect();
    setCentro([g.cx - (e.clientX - g.x) * (ancho / rect.width), g.cy - (e.clientY - g.y) * (alto / rect.height)]);
  }

  function finGesto(e: ReactPointerEvent<SVGSVGElement>) {
    const g = gesto.current;
    gesto.current = null;
    if (g && !g.movido) alTocar(e.clientX, e.clientY);
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-borde" style={{ background: '#CFEAF5' }}>
        <svg
          ref={svgRef}
          viewBox={`${x0} ${y0} ${ancho} ${alto}`}
          role="img"
          aria-label="Mapa de Japón en pixel art, dividido por regiones"
          className="block w-full select-none"
          style={{ touchAction: zoom > ZOOM_MIN ? 'none' : 'auto', cursor: zoom > ZOOM_MIN ? 'grab' : 'pointer' }}
          shapeRendering="crispEdges"
          onPointerDown={inicioArrastre}
          onPointerMove={moverArrastre}
          onPointerUp={finGesto}
          onPointerCancel={() => (gesto.current = null)}
        >
          {/* Mar y olas */}
          <rect x="0" y="0" width={VIEW.ancho} height={VIEW.alto} fill="#CFEAF5" />
          <path d={px.ola} fill="#A9D6EA" />
          <path d={px.espuma} fill="#FFFFFF" />

          {/* Regiones: costa un tono más oscuro, interior con su color */}
          {REGIONES.map((r, i) => (
            <g key={r.id}>
              <path d={px.regiones[i].costa} fill={r.colorCosta} />
              <path d={px.regiones[i].interior} fill={r.id === regionId ? '#FFFFFF' : r.color} />
            </g>
          ))}
          <path d={px.bordes} fill="#FFFFFF" opacity="0.9" />

          {/* Okinawa, fuera de escala */}
          <rect x={CAJA_OKINAWA.x} y={CAJA_OKINAWA.y} width={CAJA_OKINAWA.ancho} height={CAJA_OKINAWA.alto} fill="none" stroke="#B9B2A4" strokeWidth={medida(1)} strokeDasharray={`${medida(3)} ${medida(2)}`} />
          <path d={px.okinawa} fill={REGIONES[KYUSHU_IDX].color} />
          <text x={CAJA_OKINAWA.x + 2} y={CAJA_OKINAWA.y + CAJA_OKINAWA.alto - 3} fontSize={medida(7)} fill="#7A7468" fontFamily="Inter, system-ui, sans-serif">
            Okinawa
          </text>

          {/* Monte Fuji en píxeles */}
          {FUJI_PIXELES.map((fila, r) =>
            fila.split('').map((celda, c) =>
              celda === '#' ? (
                <rect key={`f${r}-${c}`} x={fujiInicioX + c * CELDA} y={fujiInicioY + r * CELDA} width={CELDA} height={CELDA} fill={r < 2 ? '#FFFFFF' : '#8FA6C4'} />
              ) : null,
            ),
          )}

          {/* Ciudades del viaje: un punto; el nombre aparece al tocarlo */}
          {marcadas.map((c) => {
            const [x, y] = proyectar(c.lon, c.lat);
            const cx = Math.round(x / CELDA) * CELDA;
            const cy = Math.round(y / CELDA) * CELDA;
            const esElegida = elegidas.includes(c.id);
            return (
              <rect
                key={c.id}
                x={cx - medida(1)}
                y={cy - medida(1)}
                width={CELDA * 2 + medida(2)}
                height={CELDA * 2 + medida(2)}
                fill={esElegida ? '#F0637F' : '#3E7DC0'}
                stroke="#FFFFFF"
                strokeWidth={medida(1)}
              />
            );
          })}

          {ciudadSel && (() => {
            const [x, y] = proyectar(ciudadSel.lon, ciudadSel.lat);
            return (
              <text
                x={x + medida(8)}
                y={y + medida(3)}
                fontSize={medida(11)}
                fontWeight="700"
                fill="#3A3F4B"
                stroke="#FFFBF0"
                strokeWidth={medida(3.2)}
                paintOrder="stroke"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {ciudadSel.nombre}
              </text>
            );
          })()}
        </svg>

        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <button type="button" onClick={() => fijarZoom(zoom * 1.5)} disabled={zoom >= ZOOM_MAX} aria-label="Acercar el mapa" className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40">
            <Plus size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => fijarZoom(zoom / 1.5)} disabled={zoom <= ZOOM_MIN} aria-label="Alejar el mapa" className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40">
            <Minus size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => fijarZoom(ZOOM_MIN)} disabled={zoom === ZOOM_MIN} aria-label="Restablecer el mapa" className="flex h-9 w-9 items-center justify-center rounded-full bg-tarjeta text-indigo shadow disabled:opacity-40">
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Leyenda de regiones: el color identifica cada región */}
      <div className="flex flex-wrap gap-2">
        {REGIONES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={regionId === r.id}
            onClick={() => elegirRegion(r.id)}
            className="flex items-center gap-2 rounded-full border border-borde bg-tarjeta px-3 py-1.5 text-xs font-semibold text-tinta"
            style={{ outline: regionId === r.id ? '2px solid var(--indigo)' : 'none' }}
          >
            <span className="h-3 w-3 rounded-sm" style={{ background: r.color, border: `1px solid ${r.colorCosta}` }} aria-hidden="true" />
            {r.nombre}
          </button>
        ))}
      </div>

      {regionSel && (
        <div className="space-y-2 rounded-xl bg-superficie p-4">
          <p className="text-base font-bold text-indigo">{regionSel.nombre}</p>
          <p className="text-sm text-tinta2">{regionSel.prefecturas.join(', ')}</p>
        </div>
      )}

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
        Toca una región para ver su nombre y sus prefecturas, o un punto para ver el nombre de la ciudad. Usa + y − para acercar.
      </p>
    </div>
  );
}

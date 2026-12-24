import { CIUDADES_PRINCIPALES } from '../../data/catalogos';
import { ISLAS, VIEW, proyectar, trazado } from '../../data/mapaJapon';
import type { CiudadPrincipalId } from '../../types/trip';

interface Props {
  elegidas: CiudadPrincipalId[];
  porAtraccion: CiudadPrincipalId[];
}

/** Ajuste de la etiqueta de algunas ciudades cercanas, para que no se encimen. */
const AJUSTE_ETIQUETA: Partial<Record<CiudadPrincipalId, { dx: number; dy: number; anclaje?: 'end' }>> = {
  kioto: { dx: -8, dy: -6, anclaje: 'end' },
  osaka: { dx: 7, dy: 12 },
  nara: { dx: 7, dy: -4 },
  hakone: { dx: 7, dy: 9 },
};

/** Mapa esquemático de Japón con las ciudades del viaje marcadas. */
export function MapaJapon({ elegidas, porAtraccion }: Props) {
  const marcadas = CIUDADES_PRINCIPALES.filter((c) => elegidas.includes(c.id) || porAtraccion.includes(c.id));
  const sinMarcas = marcadas.length === 0;

  return (
    <div className="space-y-3">
      <svg
        viewBox={`0 0 ${VIEW.ancho} ${VIEW.alto}`}
        role="img"
        aria-label="Mapa esquemático de Japón con las ciudades del viaje"
        className="mx-auto block w-full max-w-[260px]"
      >
        {Object.entries(ISLAS).map(([nombre, puntos]) => (
          <polygon
            key={nombre}
            points={trazado(puntos)}
            fill="var(--superficie)"
            stroke="var(--borde)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        ))}

        {marcadas.map((c) => {
          const [x, y] = proyectar(c.lon, c.lat);
          const esElegida = elegidas.includes(c.id);
          const ajuste = AJUSTE_ETIQUETA[c.id] ?? { dx: 7, dy: 3.5 };
          return (
            <g key={c.id}>
              <circle
                cx={x}
                cy={y}
                r={esElegida ? 5 : 4}
                fill={esElegida ? 'var(--acento)' : 'var(--indigo)'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x={x + ajuste.dx}
                y={y + ajuste.dy}
                textAnchor={ajuste.anclaje}
                fontSize="10"
                fontWeight="600"
                fill="var(--tinta)"
                stroke="var(--tarjeta)"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {c.nombre}
              </text>
            </g>
          );
        })}
      </svg>

      {sinMarcas ? (
        <p className="text-center text-sm text-tinta2">
          Elige ciudades o atracciones para verlas en el mapa.
        </p>
      ) : (
        <div className="flex flex-wrap justify-center gap-4 text-xs text-tinta2">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-acento" aria-hidden="true" /> Ciudad elegida
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-indigo" aria-hidden="true" /> Por una atracción elegida
          </span>
        </div>
      )}
    </div>
  );
}

import type { Ciudad, CiudadId, DiaViaje } from '../../types/trip';
import { diaNumero, diaSemana } from '../../lib/format';

interface Props {
  dias: DiaViaje[];
  actual: number;
  ciudades: Record<CiudadId, Ciudad>;
  onSeleccionar: (indice: number) => void;
}

/** Selector horizontal de días. El color de cada ciudad marca el borde del círculo. */
export function DayStrip({ dias, actual, ciudades, onSeleccionar }: Props) {
  return (
    <nav aria-label="Días del viaje" className="sin-barra overflow-x-auto px-5 pb-4">
      <ol className="flex min-w-max items-start gap-3">
        {dias.map((dia, i) => {
          const color = `var(--${dia.ciudad})`;
          const primeroDeBloque = i === 0 || dias[i - 1].ciudad !== dia.ciudad;
          const activo = i === actual;
          return (
            <li key={dia.fecha} className="flex flex-col items-center">
              <span className="h-4 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-tinta2">
                {primeroDeBloque ? ciudades[dia.ciudad].nombre : ''}
              </span>
              <button
                type="button"
                onClick={() => onSeleccionar(i)}
                aria-current={activo ? 'date' : undefined}
                aria-label={`Día ${diaNumero(dia.fecha)}, ${ciudades[dia.ciudad].nombre}`}
                className="mt-1 flex h-11 w-11 items-center justify-center rounded-full border-2 bg-tarjeta text-base font-bold transition"
                style={{
                  borderColor: color,
                  background: activo ? color : 'var(--tarjeta)',
                  color: activo ? '#FFFFFF' : 'var(--tinta)',
                }}
              >
                {diaNumero(dia.fecha)}
              </button>
              <span className="mt-1 text-[10px] font-semibold uppercase text-tinta2">{diaSemana(dia.fecha)}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

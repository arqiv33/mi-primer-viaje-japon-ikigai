import { agruparPorMes, DIAS_SEMANA, diaDelMes, type DiaCalendario } from '../../lib/calendario';
import { MEDIOS_CAMBIO } from '../../data/catalogos';

interface Props {
  dias: DiaCalendario[];
  /** Título de cada día (ITI FULL). Solo se muestra el título, sin actividades. */
  titulosPorFecha?: Record<string, string>;
  seleccionado?: string | null;
  onElegir?: (fecha: string) => void;
  /** Versión pequeña para la Ficha: solo ciudades y días. */
  compacto?: boolean;
}

/** Calendario del viaje: abreviatura de ciudad, día de estancia y, en el ITI FULL, el título del día. */
export function CalendarioViaje({ dias, titulosPorFecha, seleccionado, onElegir, compacto = false }: Props) {
  if (dias.length === 0) {
    return <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">Define la llegada y la salida para ver el calendario.</p>;
  }

  const meses = agruparPorMes(dias);

  return (
    <div className="space-y-5">
      {meses.map((mes) => (
        <section key={mes.titulo} className="overflow-hidden rounded-xl border border-borde">
          <p className="bg-superficie py-2 text-center text-sm font-bold tracking-wider text-indigo">{mes.titulo}</p>
          <div className="grid grid-cols-7 bg-superficie text-center text-[10px] font-semibold text-tinta2">
            {DIAS_SEMANA.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-borde">
            {mes.filas.flat().map((dia, i) =>
              dia ? (
                <button
                  key={dia.fecha}
                  type="button"
                  onClick={() => onElegir?.(dia.fecha)}
                  aria-pressed={seleccionado === dia.fecha}
                  aria-label={`Día ${dia.numero}, ${dia.etiqueta}`}
                  className={`flex min-w-0 flex-col gap-0.5 bg-tarjeta p-1 text-left transition hover:brightness-95 ${compacto ? 'min-h-[64px]' : 'min-h-[96px]'}`}
                  style={seleccionado === dia.fecha ? { boxShadow: 'inset 0 0 0 2px var(--indigo)' } : undefined}
                >
                  <span className="whitespace-nowrap text-[8px] font-bold leading-tight text-indigo">{dia.etiqueta}</span>

                  <span className="flex items-center justify-between gap-0.5 rounded bg-superficie px-0.5">
                    <span className="text-[11px] font-extrabold text-tinta">{diaDelMes(dia.fecha)}</span>
                    <span className="flex flex-col items-center rounded border border-borde bg-tarjeta px-0.5 leading-none">
                      <span className="text-[5px] font-semibold text-tinta2">DÍA</span>
                      <span className="text-[9px] font-extrabold text-tinta">{String(dia.numero).padStart(2, '0')}</span>
                    </span>
                  </span>

                  {!compacto && titulosPorFecha?.[dia.fecha] && (
                    <span className="line-clamp-3 text-[9px] font-semibold leading-tight text-tinta">{titulosPorFecha[dia.fecha]}</span>
                  )}

                  {dia.movimiento && (
                    <span className="mt-auto text-[8px] font-bold uppercase text-tinta2">
                      {MEDIOS_CAMBIO.find((m) => m.id === dia.movimiento?.transporte)?.corto}
                    </span>
                  )}
                </button>
              ) : (
                <span key={`vacio-${mes.titulo}-${i}`} className="min-h-[64px] bg-superficie/60" />
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

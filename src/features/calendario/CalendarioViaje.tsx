import { agruparPorMes, DIAS_SEMANA, diaDelMes, type DiaCalendario } from '../../lib/calendario';
import { colorActividad, MEDIOS_CAMBIO } from '../../data/catalogos';
import type { Actividad } from '../../types/trip';

interface Props {
  dias: DiaCalendario[];
  /** Actividades por fecha (ITI FULL). En la Ficha no se usa. */
  actividadesPorFecha?: Record<string, Actividad[]>;
  seleccionado?: string | null;
  onElegir?: (fecha: string) => void;
  /** Versión pequeña para la Ficha: solo ciudades y días. */
  compacto?: boolean;
}

const MAX_CHIPS = 3;

/** Calendario del viaje: abreviatura de ciudad, día de estancia y fecha del mes. */
export function CalendarioViaje({ dias, actividadesPorFecha, seleccionado, onElegir, compacto = false }: Props) {
  if (dias.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">
        Define la llegada y la salida para ver el calendario.
      </p>
    );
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
                  className={`flex min-w-0 flex-col gap-0.5 bg-tarjeta p-1 text-left transition hover:brightness-95 ${compacto ? 'min-h-[64px]' : 'min-h-[104px]'}`}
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

                  {!compacto &&
                    (actividadesPorFecha?.[dia.fecha] ?? []).slice(0, MAX_CHIPS).map((a) => {
                      const c = colorActividad(a);
                      return (
                        <span key={a.id} className="block truncate rounded px-0.5 text-[8px] font-semibold leading-tight" style={{ background: c.fondo, color: c.texto }}>
                          {a.titulo}
                        </span>
                      );
                    })}
                  {!compacto && (actividadesPorFecha?.[dia.fecha]?.length ?? 0) > MAX_CHIPS && (
                    <span className="text-[8px] font-bold text-tinta2">+{(actividadesPorFecha?.[dia.fecha]?.length ?? 0) - MAX_CHIPS} más</span>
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

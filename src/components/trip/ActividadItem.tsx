import { BedDouble, Check, Footprints, MapPin, StickyNote, Trash2, TrainFront } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Actividad } from '../../types/trip';
import { nombreMedio, nombreTipo } from '../../lib/actividades';
import { yenes } from '../../lib/format';

const ICONOS: Record<Actividad['tipo'], LucideIcon> = {
  interes: MapPin,
  transporte: TrainFront,
  hospedaje: BedDouble,
  camino: Footprints,
  libre: StickyNote,
};

interface Props {
  actividad: Actividad;
  color: string;
  hecha: boolean;
  onAlternar: () => void;
  onEliminar: () => void;
}

/** Una actividad del día: icono, tipo, hora, detalle y costo si es transporte. */
export function ActividadItem({ actividad, color, hecha, onAlternar, onEliminar }: Props) {
  const Icono = ICONOS[actividad.tipo];
  const etiqueta = nombreTipo(actividad.tipo);

  return (
    <li
      className={`tarjeta-sombra flex gap-3 rounded-2xl border border-borde bg-tarjeta p-4 transition ${hecha ? 'opacity-60' : ''}`}
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-superficie text-indigo">
        <Icono size={18} aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-tinta2">
          {etiqueta}
          {actividad.hora ? ` · ${actividad.hora}` : ''}
        </p>
        <h3 className={`mt-0.5 text-base text-tinta ${hecha ? 'line-through' : ''}`}>{actividad.titulo}</h3>

        {actividad.tipo === 'transporte' && (
          <p className="mt-1 text-sm text-tinta2">
            {actividad.medio ? nombreMedio(actividad.medio) : 'Transporte'}
            {actividad.costoYen ? (
              <>
                {' · '}
                <span className="font-semibold text-indigo [font-variant-numeric:tabular-nums]">
                  ≈ {yenes(actividad.costoYen)}
                </span>{' '}
              </>
            ) : null}
          </p>
        )}

        {actividad.nota && (
          <p className="mt-2 rounded-lg bg-superficie px-3 py-2 text-sm text-tinta2">{actividad.nota}</p>
        )}
      </div>

      <div className="flex shrink-0 flex-col items-center gap-2">
        <button
          type="button"
          onClick={onAlternar}
          aria-pressed={hecha}
          aria-label={hecha ? `Desmarcar ${actividad.titulo}` : `Marcar ${actividad.titulo} como hecha`}
          data-editable
          className="flex h-7 w-7 items-center justify-center rounded-full border-2 transition"
          style={{
            borderColor: hecha ? 'var(--ok)' : 'var(--tinta2)',
            background: hecha ? 'var(--ok)' : 'transparent',
          }}
        >
          {hecha && <Check size={16} strokeWidth={3} color="#FFFFFF" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={onEliminar}
          aria-label={`Eliminar ${actividad.titulo}`}
          className="solo-editor text-tinta2 hover:text-acento"
        >
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

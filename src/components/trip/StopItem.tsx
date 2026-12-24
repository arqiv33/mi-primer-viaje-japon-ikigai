import { Check, Trash2 } from 'lucide-react';
import type { Parada } from '../../types/trip';

interface Props {
  parada: Parada;
  color: string;
  hecha: boolean;
  onAlternar: () => void;
  /** Si se pasa, la parada puede eliminarse. */
  onEliminar?: () => void;
}

/** Parada del plan. Tachada y atenuada cuando está hecha. */
export function StopItem({ parada, color, hecha, onAlternar, onEliminar }: Props) {
  return (
    <li
      className={['flex gap-3 rounded-2xl border border-borde bg-tarjeta p-4 tarjeta-sombra transition', hecha ? 'opacity-60' : ''].join(' ')}
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="w-14 shrink-0 pt-0.5 text-sm font-semibold text-tinta2 [font-variant-numeric:tabular-nums]">
        {parada.hora ?? ''}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className={`text-base ${hecha ? 'line-through' : ''}`}>{parada.titulo}</h3>
        {parada.detalle && <p className="mt-1 text-sm text-tinta2">{parada.detalle}</p>}
        {parada.nota && <p className="mt-2 rounded-lg bg-superficie px-3 py-2 text-sm text-tinta2">{parada.nota}</p>}
      </div>

      <div className="flex shrink-0 flex-col items-center gap-2">
        <button
          type="button"
          onClick={onAlternar}
          aria-pressed={hecha}
          data-editable
          aria-label={hecha ? `Desmarcar ${parada.titulo}` : `Marcar ${parada.titulo} como hecha`}
          className="flex h-7 w-7 items-center justify-center rounded-full border-2 transition"
          style={{
            borderColor: hecha ? 'var(--ok)' : 'var(--tinta2)',
            background: hecha ? 'var(--ok)' : 'transparent',
          }}
        >
          {hecha && <Check size={16} strokeWidth={3} color="#FFFFFF" aria-hidden="true" />}
        </button>
        {onEliminar && (
          <button
            type="button"
            onClick={onEliminar}
            aria-label={`Eliminar ${parada.titulo}`}
            className="solo-editor text-tinta2 hover:text-acento"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}

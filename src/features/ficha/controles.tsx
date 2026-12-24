import type { ReactNode } from 'react';
import { Minus, Plus } from 'lucide-react';

/** Estilo común de campos de texto, fecha, hora y selección. */
export const campo =
  'w-full rounded-xl border border-borde bg-superficie px-3 py-2.5 text-base text-tinta placeholder:text-tinta2 focus:outline-none focus:ring-2 focus:ring-indigo';

/** Opción seleccionable en forma de píldora. */
export function Chip({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      data-editable
      onClick={onClick}
      className="rounded-full border px-3.5 py-2 text-left text-sm font-semibold transition"
      style={{
        background: activo ? 'var(--indigo)' : 'var(--tarjeta)',
        color: activo ? '#FFFFFF' : 'var(--tinta)',
        borderColor: activo ? 'var(--indigo)' : 'var(--borde)',
      }}
    >
      {children}
    </button>
  );
}

/** Contador con botones de menos y más. */
export function Stepper({
  valor,
  min,
  max,
  onChange,
  etiqueta,
}: {
  valor: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  etiqueta: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label={`Quitar: ${etiqueta}`}
        data-editable
        disabled={valor <= min}
        onClick={() => onChange(valor - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-borde bg-tarjeta text-tinta disabled:opacity-40"
      >
        <Minus size={18} aria-hidden="true" />
      </button>
      <span className="w-10 text-center text-lg font-bold text-indigo [font-variant-numeric:tabular-nums]">{valor}</span>
      <button
        type="button"
        aria-label={`Agregar: ${etiqueta}`}
        data-editable
        disabled={valor >= max}
        onClick={() => onChange(valor + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-borde bg-tarjeta text-tinta disabled:opacity-40"
      >
        <Plus size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

/** Interruptor de sí o no, con texto y detalle opcional. */
export function Interruptor({
  activo,
  onChange,
  etiqueta,
  detalle,
}: {
  activo: boolean;
  onChange: (v: boolean) => void;
  etiqueta: string;
  detalle?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      data-editable
      aria-checked={activo}
      onClick={() => onChange(!activo)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-borde bg-superficie p-3 text-left"
    >
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-tinta">{etiqueta}</span>
        {detalle && <span className="block text-xs text-tinta2">{detalle}</span>}
      </span>
      <span className="relative h-7 w-12 shrink-0 rounded-full transition" style={{ background: activo ? 'var(--ok)' : 'var(--borde)' }}>
        <span
          className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition"
          style={{ left: activo ? '1.375rem' : '0.125rem' }}
        />
      </span>
    </button>
  );
}

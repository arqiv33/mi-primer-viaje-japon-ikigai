import type { ReactNode } from 'react';

/** Cabecera de pantalla: título en negrita, subrayado de acento y subtítulo. */
export function PageHeader({ titulo, subtitulo }: { titulo: string; subtitulo?: string }) {
  return (
    <header className="px-5 pb-4 pt-6">
      <h1 className="text-[28px] text-indigo">{titulo}</h1>
      <span className="mt-2 block h-1 w-14 rounded bg-acento" aria-hidden="true" />
      {subtitulo && <p className="mt-3 text-sm text-tinta2">{subtitulo}</p>}
    </header>
  );
}

/** Etiqueta pequeña en mayúsculas para separar bloques dentro de una pantalla. */
export function Etiqueta({ children, derecha }: { children: ReactNode; derecha?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">{children}</p>
      {derecha && <span className="text-xs text-tinta2">{derecha}</span>}
    </div>
  );
}

/** Tarjeta blanca con borde fino y sombra suave. */
export function Tarjeta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`tarjeta-sombra rounded-2xl border border-borde bg-tarjeta p-4 ${className}`}>{children}</div>
  );
}

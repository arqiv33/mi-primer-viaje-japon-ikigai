import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variante = 'primario' | 'secundario' | 'indigo' | 'fantasma';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  icono?: ReactNode;
  bloque?: boolean;
}

const estilos: Record<Variante, string> = {
  primario: 'bg-acento text-acento-texto hover:brightness-95',
  secundario: 'bg-tarjeta text-tinta border border-borde hover:bg-superficie',
  indigo: 'bg-indigo text-indigo-texto hover:brightness-110',
  fantasma: 'bg-transparent text-tinta2 hover:text-tinta',
};

/** Botón de acción. Peso 600: ni título (700) ni cuerpo (400). */
export function Button({ variante = 'primario', icono, bloque = false, className = '', children, ...rest }: Props) {
  return (
    <button
      type="button"
      className={[
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-semibold transition active:scale-[0.99] disabled:opacity-50',
        bloque ? 'w-full' : '',
        estilos[variante],
        className,
      ].join(' ')}
      {...rest}
    >
      {icono}
      {children}
    </button>
  );
}

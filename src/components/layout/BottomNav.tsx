import { BedDouble, CalendarDays, Languages, LucideIcon, TrainFront, User, Wallet } from 'lucide-react';

export type Pantalla = 'ficha' | 'plan' | 'traductor' | 'transporte' | 'hospedaje' | 'gastos';

const ITEMS: { id: Pantalla; label: string; Icono: LucideIcon }[] = [
  { id: 'ficha', label: 'Ficha', Icono: User },
  { id: 'plan', label: 'Plan', Icono: CalendarDays },
  { id: 'traductor', label: 'Traductor', Icono: Languages },
  { id: 'transporte', label: 'Transporte', Icono: TrainFront },
  { id: 'hospedaje', label: 'Hospedaje', Icono: BedDouble },
  { id: 'gastos', label: 'Gastos', Icono: Wallet },
];

interface Props {
  actual: Pantalla;
  onCambiar: (p: Pantalla) => void;
}

/** Barra inferior en Azul Índigo. La pantalla activa usa la píldora blanca. */
export function BottomNav({ actual, onCambiar }: Props) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-20 bg-indigo pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(28,30,38,0.15)]"
    >
      <ul className="mx-auto flex max-w-[480px] justify-between gap-1 px-2 py-2">
        {ITEMS.map(({ id, label, Icono }) => {
          const activo = id === actual;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onCambiar(id)}
                aria-current={activo ? 'page' : undefined}
                className={[
                  'flex w-full flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold transition',
                  activo ? 'bg-tarjeta text-indigo' : 'text-[#C7D0DC] hover:text-white',
                ].join(' ')}
              >
                <Icono size={20} strokeWidth={1.8} aria-hidden="true" />
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

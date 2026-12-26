import { BedDouble, CalendarDays, Languages, LucideIcon, TrainFront, User, Wallet } from 'lucide-react';

export type Pantalla = 'ficha' | 'plan' | 'traductor' | 'transporte' | 'hospedaje' | 'gastos';

/** Orden de las pestañas: Ficha, ITI FULL, Hospedaje, JRPASS, Gastos, ことば. */
const ITEMS: { id: Pantalla; label: string; Icono: LucideIcon }[] = [
  { id: 'ficha', label: 'Ficha', Icono: User },
  { id: 'plan', label: 'ITI FULL', Icono: CalendarDays },
  { id: 'hospedaje', label: 'Hospedaje', Icono: BedDouble },
  { id: 'transporte', label: 'JRPASS', Icono: TrainFront },
  { id: 'gastos', label: 'Gastos', Icono: Wallet },
  { id: 'traductor', label: 'ことば', Icono: Languages },
];

interface Props {
  actual: Pantalla;
  onCambiar: (p: Pantalla) => void;
}

/** Barra inferior en rojo pastel. La pantalla activa usa la píldora blanca. */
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
                  activo ? 'bg-tarjeta text-indigo' : 'text-[#F3E3E3] hover:text-white',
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

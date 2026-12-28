import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { RECOMENDACIONES_DINERO } from '../../data/recomendacionesDinero';

/** Recomendaciones de dinero para el viaje, al principio de Gastos. */
export function RecomendacionesDinero() {
  return (
    <Tarjeta className="space-y-4">
      <Etiqueta>💴 Recomendaciones de Dinero en Japón</Etiqueta>
      <ol className="space-y-4">
        {RECOMENDACIONES_DINERO.map((r, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-superficie text-base" aria-hidden="true">
              {r.emoji}
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-sm text-tinta">
                <span className="font-bold text-indigo">{i + 1}. </span>
                {r.texto}
              </p>
              {r.nota && <p className="text-sm font-semibold text-acento">{r.nota}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Tarjeta>
  );
}

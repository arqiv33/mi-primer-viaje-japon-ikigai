import { Tarjeta } from '../../components/ui/Typography';
import { RECOMENDACIONES } from '../../data/recomendaciones';

/** Recomendaciones rápidas de Ikigai, debajo del mapa. */
export function RecomendacionesIkigai() {
  return (
    <Tarjeta className="space-y-4">
      <div>
        <h2 className="text-lg text-indigo">Recomendaciones de Ikigai</h2>
        <p className="mt-1 text-sm font-semibold text-tinta2">Las recomendaciones rápidas 🔥</p>
      </div>

      <ul className="space-y-3">
        {RECOMENDACIONES.map((r, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full bg-superficie px-2 text-lg"
              aria-hidden="true"
            >
              {r.emoji}
            </span>
            <p className="pt-1.5 text-sm text-tinta">{r.texto}</p>
          </li>
        ))}
      </ul>
    </Tarjeta>
  );
}

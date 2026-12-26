import { Plus, Trash2 } from 'lucide-react';
import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { campo } from './controles';
import { CIUDADES_PRINCIPALES, nombreCiudad } from '../../data/catalogos';
import { nochesEntre } from '../../lib/hospedajes';
import { nuevoId } from '../../lib/actividades';
import { resumenLight } from '../../lib/light';
import { fechaCorta } from '../../lib/format';
import type { TramoLight } from '../../types/trip';

interface Props {
  tramos: TramoLight[];
  /** Noches de la estadía completa (llegada a salida), para comparar. */
  nochesEstadia: number;
  onCambiar: (tramos: TramoLight[]) => void;
}

/** ITINERARIO LIGHT: ciudades y noches generales. Con esto se organizan los días del plan. */
export function ItinerarioLight({ tramos, nochesEstadia, onCambiar }: Props) {
  const resumen = resumenLight(tramos);
  const coincide = nochesEstadia > 0 && resumen.total === nochesEstadia;

  function agregar() {
    const ultima = tramos[tramos.length - 1];
    onCambiar([...tramos, { id: nuevoId(), ciudad: 'tokio', entrada: ultima?.salida ?? '', salida: '' }]);
  }

  function cambiar(id: string, cambio: Partial<TramoLight>) {
    onCambiar(tramos.map((t) => (t.id === id ? { ...t, ...cambio } : t)));
  }

  function eliminar(id: string) {
    onCambiar(tramos.filter((t) => t.id !== id));
  }

  return (
    <Tarjeta className="space-y-4">
      <Etiqueta>ITINERARIO LIGHT</Etiqueta>
      <p className="text-sm text-tinta2">
        Indica en qué ciudad duermes cada noche. Con estas fechas se organizan los días de la pestaña Plan.
      </p>

      {tramos.length === 0 && (
        <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">
          Aún no hay ciudades. Agrega la primera con AÑADIR CIUDAD.
        </p>
      )}

      <ul className="space-y-4">
        {tramos.map((t) => {
          const noches = nochesEntre(t.entrada, t.salida);
          return (
            <li key={t.id} className="space-y-3 rounded-xl border border-borde bg-superficie p-4">
              <div className="flex items-start justify-between gap-3">
                <label className="block flex-1 space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Ciudad</span>
                  <select className={campo} value={t.ciudad} onChange={(e) => cambiar(t.id, { ciudad: e.target.value as TramoLight['ciudad'] })}>
                    {CIUDADES_PRINCIPALES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" onClick={() => eliminar(t.id)} aria-label={`Eliminar ${nombreCiudad(t.ciudad)}`} className="mt-7 text-tinta2 hover:text-acento">
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Entrada</span>
                  <input type="date" className={campo} value={t.entrada} onChange={(e) => cambiar(t.id, { entrada: e.target.value })} />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Salida</span>
                  <input type="date" className={campo} value={t.salida} onChange={(e) => cambiar(t.id, { salida: e.target.value })} />
                </label>
              </div>

              <p className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">
                {noches > 0
                  ? `${noches} ${noches === 1 ? 'noche' : 'noches'} en ${nombreCiudad(t.ciudad)}${t.entrada && t.salida ? ` · ${fechaCorta(t.entrada)} al ${fechaCorta(t.salida)}` : ''}`
                  : 'Elige las fechas para ver las noches'}
              </p>
            </li>
          );
        })}
      </ul>

      {tramos.length > 0 && (
        <div className="rounded-xl bg-tarjeta px-4 py-3 text-sm">
          <p className="text-tinta">
            Noches del itinerario ligero: <span className="font-bold text-indigo [font-variant-numeric:tabular-nums]">{resumen.total}</span>
          </p>
          {nochesEstadia > 0 && !coincide && (
            <p className="mt-1 font-semibold text-acento">
              Tu estadía es de {nochesEstadia} {nochesEstadia === 1 ? 'noche' : 'noches'}. Revisa las fechas para que coincidan.
            </p>
          )}
        </div>
      )}

      <Button bloque variante="indigo" icono={<Plus size={18} />} onClick={agregar}>
        AÑADIR CIUDAD
      </Button>
    </Tarjeta>
  );
}

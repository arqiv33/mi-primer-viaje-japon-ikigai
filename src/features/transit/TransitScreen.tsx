import { useState } from 'react';
import { ArrowLeftRight, ChevronRight } from 'lucide-react';
import { PageHeader, Etiqueta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import type { Ruta } from '../../types/trip';
import { mxn, yenAMxn, yenes } from '../../lib/format';

interface Props {
  rutas: Ruta[];
  tasaYenPorMxn: number;
}

/** Compara en minúsculas y sin acentos, para que "tokio" encuentre "Tokio". */
const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

/** Transporte: trayectos guardados, con su precio en yenes y su equivalente en pesos. */
export function TransitScreen({ rutas, tasaYenPorMxn }: Props) {
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');
  const [seleccionada, setSeleccionada] = useState<Ruta | null>(null);
  const [error, setError] = useState('');

  function buscar() {
    if (!desde.trim() || !hasta.trim()) {
      setError('Escribe un origen y un destino.');
      setSeleccionada(null);
      return;
    }
    const d = normalizar(desde);
    const h = normalizar(hasta);
    const encontrada = rutas.find(
      (r) =>
        (normalizar(r.desde).includes(d) || d.includes(normalizar(r.desde))) &&
        (normalizar(r.hasta).includes(h) || h.includes(normalizar(r.hasta))),
    );
    if (encontrada) {
      setSeleccionada(encontrada);
      setError('');
    } else {
      setSeleccionada(null);
      setError('Ese trayecto no está en tu guía. La búsqueda en línea llegará con la conexión.');
    }
  }

  function intercambiar() {
    setDesde(hasta);
    setHasta(desde);
  }

  return (
    <div>
      <PageHeader titulo="Transporte" subtitulo="Andén, sentido y próximas salidas, paso a paso" />

      {/* Aviso de horarios */}
      <div className="mx-5 rounded-2xl border border-dashed border-indigo/40 bg-tarjeta p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo">Horarios orientativos</p>
        <p className="mt-2 text-sm text-tinta2">
          Los horarios de la app son orientativos y pueden cambiar. Confirma siempre la salida y el andén en los
          paneles de la estación antes de subir.
        </p>
      </div>

      {/* Buscador */}
      <div className="tarjeta-sombra mx-5 mt-4 space-y-4 rounded-2xl border border-borde bg-tarjeta p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 space-y-3">
            <label className="block">
              <span className="sr-only">Desde</span>
              <input
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                placeholder="Desde… (ej. Kioto)"
                className="w-full border-b border-borde bg-transparent py-2 text-base text-tinta placeholder:text-tinta2 focus:border-indigo focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="sr-only">Hasta</span>
              <input
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                placeholder="Hasta… (ej. Fushimi Inari)"
                className="w-full border-b border-borde bg-transparent py-2 text-base text-tinta placeholder:text-tinta2 focus:border-indigo focus:outline-none"
              />
            </label>
          </div>
          <button
            type="button"
            onClick={intercambiar}
            aria-label="Intercambiar origen y destino"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-superficie text-tinta2 hover:text-tinta"
          >
            <ArrowLeftRight size={18} aria-hidden="true" />
          </button>
        </div>
        <Button bloque onClick={buscar}>
          Ver cómo llegar
        </Button>
      </div>

      {error && <p className="mx-5 mt-3 text-sm text-tinta2">{error}</p>}

      {/* Resultado */}
      {seleccionada && (
        <section className="tarjeta-sombra mx-5 mt-4 space-y-3 rounded-2xl border border-ok bg-tarjeta p-4">
          <Etiqueta>Guardado en la app · sin internet</Etiqueta>
          <h2 className="text-xl text-indigo">{seleccionada.etiqueta}</h2>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div>
              <p className="text-tinta2">Duración</p>
              <p className="font-semibold text-tinta">{seleccionada.duracion}</p>
            </div>
            <div>
              <p className="text-tinta2">Precio</p>
              <p className="font-semibold text-indigo [font-variant-numeric:tabular-nums]">
                {yenes(seleccionada.precioYen)}
              </p>
              <p className="text-xs text-tinta2 [font-variant-numeric:tabular-nums]">
                ≈ {mxn(yenAMxn(seleccionada.precioYen, tasaYenPorMxn), 2)}
              </p>
            </div>
            <div>
              <p className="text-tinta2">Línea</p>
              <p className="font-semibold text-tinta">{seleccionada.lineas.join(', ')}</p>
            </div>
          </div>
          {seleccionada.consejo && <p className="text-sm text-tinta2">{seleccionada.consejo}</p>}
        </section>
      )}

      {/* Trayectos guardados */}
      <section className="mt-8 space-y-3 px-5 pb-8">
        <Etiqueta>Trayectos del viaje · sin internet</Etiqueta>
        <ul className="tarjeta-sombra divide-y divide-borde overflow-hidden rounded-2xl border border-borde bg-tarjeta">
          {rutas.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => {
                  setDesde(r.desde);
                  setHasta(r.hasta);
                  setSeleccionada(r);
                  setError('');
                }}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition hover:bg-superficie"
              >
                <span className="text-base text-tinta">{r.etiqueta}</span>
                <ChevronRight size={18} className="text-tinta2" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

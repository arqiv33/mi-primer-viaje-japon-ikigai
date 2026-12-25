import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import type { Gasto, Viaje } from '../../types/trip';
import { yenes } from '../../lib/format';
import iki from '../../assets/iki.webp';

interface Props {
  viaje: Viaje;
  /** Día seleccionado en el plan (índice). */
  diaIndex: number;
  /** Texto del día activo, por ejemplo "Día 3 · 10 may". */
  etiquetaDia: string;
  hayDias: boolean;
  gastos: Gasto[];
  onAnadir: (g: Omit<Gasto, 'id' | 'dia'>) => void;
  onBorrar: (id: string) => void;
}

const soloNumeros = (v: string) => v.replace(/[^\d]/g, '');

const campo =
  'w-full min-w-0 rounded-xl border border-borde bg-superficie px-3 py-2.5 text-sm text-tinta placeholder:text-tinta2 focus:outline-none focus:ring-2 focus:ring-indigo';

/** Gastos del día y presupuesto total del viaje. Todo en yenes. */
export function ExpensesScreen({ viaje, diaIndex, etiquetaDia, hayDias, gastos, onAnadir, onBorrar }: Props) {
  const diarioYen = viaje.presupuesto.diarioYen;
  const totalPresupuestoYen = viaje.presupuesto.totalYen;

  const [concepto, setConcepto] = useState('');
  const [importe, setImporte] = useState('');

  const gastosDia = gastos.filter((g) => g.dia === diaIndex);
  const totalDia = gastosDia.reduce((s, g) => s + g.yen, 0);
  const totalViajeYen = gastos.reduce((s, g) => s + g.yen, 0);
  const pctDia = Math.min(100, Math.round((totalDia / diarioYen) * 100));
  const pctViaje = Math.min(100, Math.round((totalViajeYen / totalPresupuestoYen) * 100));
  const restanteDia = diarioYen - totalDia;

  function registrar() {
    const n = Number(importe);
    if (!n || !hayDias) return;
    onAnadir({ concepto: concepto.trim() || 'Gasto', yen: n });
    setConcepto('');
    setImporte('');
  }

  return (
    <div>
      <PageHeader titulo="Gastos" subtitulo="Gastos del día y presupuesto del viaje, en yenes" />

      <div className="space-y-4 px-5 pb-8">
        {/* Gastos del día */}
        <Tarjeta>
          <div className="flex items-center justify-between gap-3">
            <Etiqueta>{etiquetaDia}</Etiqueta>
            <span className="text-xs text-tinta2">Total del viaje {yenes(totalViajeYen)}</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalDia)}</p>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-superficie"
            role="progressbar"
            aria-valuenow={pctDia}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pctDia}%`, background: totalDia > diarioYen ? 'var(--acento)' : 'var(--ok)' }}
            />
          </div>
          <p className="mt-2 text-sm text-tinta2">
            {restanteDia >= 0
              ? `Te quedan ${yenes(restanteDia)} de ${yenes(diarioYen)} para este día`
              : `Te pasaste del presupuesto por ${yenes(-restanteDia)}`}
          </p>

          <ul className="mt-4 divide-y divide-borde">
            {gastosDia.length === 0 && (
              <li className="flex items-center gap-3 py-3 text-sm text-tinta2">
                <img src={iki} alt="" className="h-10 w-10 rounded-full object-cover" aria-hidden="true" />
                {hayDias ? 'Sin gastos registrados en este día.' : 'Define primero la llegada y la salida en la Ficha.'}
              </li>
            )}
            {gastosDia.map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-3 py-3">
                <span className="text-sm text-tinta">{g.concepto}</span>
                <span className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">{yenes(g.yen)}</span>
                  <button
                    type="button"
                    onClick={() => onBorrar(g.id)}
                    aria-label={`Eliminar ${g.concepto}`}
                    className="solo-editor text-tinta2 hover:text-acento"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ul>

          <div className="solo-editor mt-4 grid grid-cols-[minmax(0,1fr)_6rem] gap-2">
            <input
              value={concepto}
              onChange={(e) => setConcepto(e.target.value)}
              placeholder="Concepto (ej. Ramen)"
              aria-label="Concepto del gasto"
              className={campo}
              disabled={!hayDias}
            />
            <input
              inputMode="numeric"
              value={importe}
              onChange={(e) => setImporte(soloNumeros(e.target.value))}
              placeholder="¥"
              aria-label="Importe en yenes"
              className={`${campo} [font-variant-numeric:tabular-nums]`}
              disabled={!hayDias}
            />
          </div>
          <Button bloque className="solo-editor mt-2" icono={<Plus size={18} />} onClick={registrar} disabled={!hayDias}>
            Registrar gasto
          </Button>
        </Tarjeta>

        {/* Presupuesto total */}
        <Tarjeta>
          <div className="flex items-center justify-between">
            <Etiqueta>Presupuesto total del viaje</Etiqueta>
            <span className="text-xs font-semibold text-ok">{pctViaje} % usado</span>
          </div>
          <p className="mt-3 text-3xl font-bold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalViajeYen)}</p>
          <p className="text-sm text-tinta2">de {yenes(totalPresupuestoYen)}</p>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-superficie"
            role="progressbar"
            aria-valuenow={pctViaje}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pctViaje}%`, background: totalViajeYen > totalPresupuestoYen ? 'var(--acento)' : 'var(--ok)' }}
            />
          </div>
          <p className="mt-2 text-xs text-tinta2">No incluye vuelos ni hospedaje.</p>
        </Tarjeta>
      </div>
    </div>
  );
}

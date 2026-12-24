import { useState } from 'react';
import { ArrowLeftRight, Plus, Trash2 } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import type { Gasto, Viaje } from '../../types/trip';
import { mxn, yenAMxn, yenes } from '../../lib/format';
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

/** Conversor yenes ↔ pesos, gastos del día y presupuesto total. */
export function ExpensesScreen({ viaje, diaIndex, etiquetaDia, hayDias, gastos, onAnadir, onBorrar }: Props) {
  const tasa = viaje.presupuesto.tasaYenPorMxn;
  const diarioYen = viaje.presupuesto.diarioYen;

  // Conversor: yenes ↔ pesos mexicanos
  const [modo, setModo] = useState<'yen' | 'mxn'>('yen');
  const [valor, setValor] = useState('');
  const numero = Number(valor) || 0;
  const resultado = modo === 'yen' ? yenAMxn(numero, tasa) : numero * tasa;

  // Nuevo gasto (siempre en yenes, la moneda de Japón)
  const [concepto, setConcepto] = useState('');
  const [importe, setImporte] = useState('');

  const gastosDia = gastos.filter((g) => g.dia === diaIndex);
  const totalDia = gastosDia.reduce((s, g) => s + g.yen, 0);
  const totalViajeYen = gastos.reduce((s, g) => s + g.yen, 0);
  const totalViajeMxn = yenAMxn(totalViajeYen, tasa);
  const pctDia = Math.min(100, Math.round((totalDia / diarioYen) * 100));
  const pctViaje = Math.min(100, Math.round((totalViajeMxn / viaje.presupuesto.totalMxn) * 100));
  const restanteDia = diarioYen - totalDia;

  function registrar() {
    const n = Number(importe);
    if (!n || !hayDias) return;
    onAnadir({ concepto: concepto.trim() || 'Gasto', yen: n });
    setConcepto('');
    setImporte('');
  }

  const presetsConversor = modo === 'yen' ? [100, 500, 1000, 3000, 5000, 10000] : [50, 100, 200, 500, 1000, 2000];

  return (
    <div>
      <PageHeader titulo="Gastos" subtitulo="Conversor, gastos y presupuesto en pesos mexicanos" />

      <div className="space-y-4 px-5 pb-8">
        {/* Conversor */}
        <Tarjeta>
          <div className="flex items-center justify-between">
            <Etiqueta>¿Cuánto es esto?</Etiqueta>
            <span className="text-xs text-tinta2">1 MXN = ¥{tasa.toFixed(2)}</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase text-tinta2">{modo === 'yen' ? 'Yenes' : 'Pesos MXN'}</p>
              <input
                inputMode="numeric"
                value={valor}
                onChange={(e) => setValor(soloNumeros(e.target.value))}
                placeholder="0"
                aria-label={modo === 'yen' ? 'Importe en yenes' : 'Importe en pesos mexicanos'}
                className="w-full bg-transparent text-3xl font-bold text-indigo placeholder:text-tinta2 focus:outline-none [font-variant-numeric:tabular-nums]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setModo((m) => (m === 'yen' ? 'mxn' : 'yen'));
                setValor('');
              }}
              aria-label="Cambiar sentido de la conversión"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-superficie text-tinta2 hover:text-tinta"
            >
              <ArrowLeftRight size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 border-t border-borde pt-4 text-2xl font-bold text-tinta [font-variant-numeric:tabular-nums]">
            {numero ? (modo === 'yen' ? mxn(resultado, 2) : yenes(resultado)) : '—'}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {presetsConversor.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setValor(String(n))}
                className="rounded-lg border border-borde bg-superficie px-3 py-1.5 text-sm font-semibold text-tinta [font-variant-numeric:tabular-nums]"
              >
                {modo === 'yen' ? yenes(n) : mxn(n)}
              </button>
            ))}
          </div>
        </Tarjeta>

        {/* Gastos del día */}
        <Tarjeta>
          <div className="flex items-center justify-between gap-3">
            <Etiqueta>{etiquetaDia}</Etiqueta>
            <span className="text-xs text-tinta2">Total del viaje {yenes(totalViajeYen)}</span>
          </div>

          <p className="mt-3 text-3xl font-bold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalDia)}</p>
          <p className="text-sm text-tinta2">≈ {mxn(yenAMxn(totalDia, tasa), 2)}</p>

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

          {/* Lista del día */}
          <ul className="mt-4 divide-y divide-borde">
            {gastosDia.length === 0 && (
              <li className="flex items-center gap-3 py-3 text-sm text-tinta2">
                <img src={iki} alt="" className="h-10 w-10 rounded-full object-cover" aria-hidden="true" />
                {hayDias ? 'Sin gastos registrados en este día.' : 'Define primero la duración del viaje en Plan.'}
              </li>
            )}
            {gastosDia.map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-3 py-3">
                <span className="text-sm text-tinta">{g.concepto}</span>
                <span className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">
                    {yenes(g.yen)}
                  </span>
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

          {/* Alta de gasto */}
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
          <p className="mt-3 text-3xl font-bold text-indigo [font-variant-numeric:tabular-nums]">{mxn(totalViajeMxn)}</p>
          <p className="text-sm text-tinta2">de {mxn(viaje.presupuesto.totalMxn)}</p>

          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-superficie"
            role="progressbar"
            aria-valuenow={pctViaje}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${pctViaje}%`,
                background: totalViajeMxn > viaje.presupuesto.totalMxn ? 'var(--acento)' : 'var(--ok)',
              }}
            />
          </div>
          <p className="mt-2 text-xs text-tinta2">No incluye vuelos ni hospedaje.</p>
        </Tarjeta>
      </div>
    </div>
  );
}

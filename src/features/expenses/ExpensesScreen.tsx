import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { RecomendacionesDinero } from './RecomendacionesDinero';
import { campo } from '../ficha/controles';
import { CATEGORIAS_GASTO, nombreCiudad, nombreCategoria } from '../../data/catalogos';
import { fechaCorta, yenes } from '../../lib/format';
import type { CategoriaGasto, DiaViaje, Gasto } from '../../types/trip';

interface Props {
  /** Días del plan, tomados de la pestaña Plan. */
  dias: DiaViaje[];
  /** Índice del día que estaba seleccionado en el plan. */
  diaInicial: number;
  gastos: Gasto[];
  onAnadir: (g: Omit<Gasto, 'id'>) => void;
  onBorrar: (id: string) => void;
}

const soloNumeros = (v: string) => v.replace(/[^\d]/g, '');

/** Gastos por día y por categoría. Lo pueden llenar el editor y el cliente. Todo en yenes. */
export function ExpensesScreen({ dias, diaInicial, gastos, onAnadir, onBorrar }: Props) {
  const hayDias = dias.length > 0;
  const [fechaElegida, setFechaElegida] = useState(dias[diaInicial]?.fecha ?? dias[0]?.fecha ?? '');
  const [categoria, setCategoria] = useState<CategoriaGasto>('transporte');
  const [concepto, setConcepto] = useState('');
  const [importe, setImporte] = useState('');
  const [error, setError] = useState('');

  // Si el plan cambia y el día elegido ya no existe, se usa el primero.
  const fecha = dias.some((d) => d.fecha === fechaElegida) ? fechaElegida : (dias[0]?.fecha ?? '');
  const indiceDia = dias.findIndex((d) => d.fecha === fecha);
  const diaActual = dias[indiceDia];

  const gastosDia = gastos.filter((g) => g.fecha === fecha);
  const totalDia = gastosDia.reduce((s, g) => s + g.yen, 0);
  const porCategoria = CATEGORIAS_GASTO.map((c) => ({
    ...c,
    total: gastos.filter((g) => g.categoria === c.id).reduce((s, g) => s + g.yen, 0),
  }));
  const totalViaje = porCategoria.reduce((s, c) => s + c.total, 0);

  function registrar() {
    const n = Number(importe);
    if (!hayDias) return;
    if (!fecha) {
      setError('Elige el día del gasto.');
      return;
    }
    if (!n) {
      setError('Escribe el importe en yenes.');
      return;
    }
    onAnadir({ fecha, categoria, concepto: concepto.trim() || nombreCategoria(categoria), yen: n });
    setConcepto('');
    setImporte('');
    setError('');
  }

  return (
    <div data-permite-edicion>
      <PageHeader titulo="Gastos" subtitulo="Registra los gastos de cada día. Todo en yenes." />

      <div className="space-y-4 px-5 pb-8">
        <RecomendacionesDinero />

        {/* Registrar gasto */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Registrar gasto</Etiqueta>

          {!hayDias && (
            <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">
              Define la llegada y la salida en la Ficha para ver los días del viaje.
            </p>
          )}

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Día</span>
            <select
              className={campo}
              value={fecha}
              disabled={!hayDias}
              onChange={(e) => setFechaElegida(e.target.value)}
            >
              {dias.map((d, i) => (
                <option key={d.fecha} value={d.fecha}>
                  Día {i + 1} · {fechaCorta(d.fecha)} · {nombreCiudad(d.ciudad)}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Categoría</span>
            <select
              className={campo}
              value={categoria}
              disabled={!hayDias}
              onChange={(e) => setCategoria(e.target.value as CategoriaGasto)}
            >
              {CATEGORIAS_GASTO.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Concepto</span>
            <input
              className={campo}
              value={concepto}
              disabled={!hayDias}
              onChange={(e) => setConcepto(e.target.value)}
              placeholder="Ej. Ramen en Shinjuku"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Importe (¥)</span>
            <input
              inputMode="numeric"
              className={`${campo} [font-variant-numeric:tabular-nums]`}
              value={importe}
              disabled={!hayDias}
              onChange={(e) => setImporte(soloNumeros(e.target.value).slice(0, 9))}
              placeholder="Ej. 1200"
            />
          </label>

          {error && <p className="text-sm font-semibold text-acento">{error}</p>}

          <Button bloque icono={<Plus size={18} />} onClick={registrar} disabled={!hayDias}>
            REGISTRAR GASTO
          </Button>
        </Tarjeta>

        {/* Gastos del día */}
        <Tarjeta className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <Etiqueta>{diaActual ? `Día ${indiceDia + 1} · ${fechaCorta(diaActual.fecha)}` : 'Sin día'}</Etiqueta>
            <span className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalDia)}</span>
          </div>

          {gastosDia.length === 0 ? (
            <p className="text-sm text-tinta2">Sin gastos registrados en este día.</p>
          ) : (
            <ul className="divide-y divide-borde">
              {gastosDia.map((g) => (
                <li key={g.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-tinta">{g.concepto}</p>
                    <p className="text-xs text-tinta2">{nombreCategoria(g.categoria)}</p>
                  </div>
                  <span className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">{yenes(g.yen)}</span>
                    <button
                      type="button"
                      onClick={() => onBorrar(g.id)}
                      aria-label={`Eliminar ${g.concepto}`}
                      className="text-tinta2 hover:text-acento"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>

        {/* Sumatoria por categoría */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Gastos por categoría</Etiqueta>
          <ul className="space-y-3">
            {porCategoria.map((c) => {
              const pct = totalViaje > 0 ? Math.round((c.total / totalViaje) * 100) : 0;
              return (
                <li key={c.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-tinta">{c.nombre}</span>
                    <span className="font-semibold text-indigo [font-variant-numeric:tabular-nums]">{yenes(c.total)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-superficie" aria-hidden="true">
                    <div className="h-full rounded-full bg-indigo transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Tarjeta>

        {/* Presupuesto estimado total */}
        <Tarjeta className="space-y-2">
          <Etiqueta>PRESUPUESTO ESTIMADO TOTAL DEL VIAJE</Etiqueta>
          <p className="text-3xl font-bold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalViaje)}</p>
          <p className="text-xs text-tinta2">Suma de todas las categorías. No incluye vuelos ni hospedaje.</p>
        </Tarjeta>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import type { CiudadId, Ciudad, Parada, Plan } from '../../types/trip';
import type { Pantalla } from '../../components/layout/BottomNav';
import { contarDias, diasConContenido, fechasDelRango, validarDuracion } from '../../lib/plan';
import { diaNumero, diaSemana, fechaCorta, fechaLarga } from '../../lib/format';
import { DetalleDia } from './DetalleDia';

interface Props {
  plan: Plan;
  ciudades: Record<CiudadId, Ciudad>;
  hechas: Set<string>;
  diaSeleccionado: number | null;
  onSeleccionarDia: (indice: number | null) => void;
  onCambiarDuracion: (inicio: string, fin: string) => void;
  onActualizarDia: (indice: number, cambio: { ciudad?: CiudadId; titulo?: string }) => void;
  onAgregarParada: (indice: number, parada: Omit<Parada, 'id'>) => void;
  onEliminarParada: (indice: number, id: string) => void;
  onAlternarParada: (id: string) => void;
  onNavegar: (p: Pantalla) => void;
}

const campoFecha =
  'w-full rounded-xl border border-borde bg-superficie px-3 py-2.5 text-base text-tinta focus:outline-none focus:ring-2 focus:ring-indigo';

/** Define la duración del viaje y, a partir de ella, el plan día a día. */
function DuracionForm({
  plan,
  onAplicar,
}: {
  plan: Plan;
  onAplicar: (inicio: string, fin: string) => void;
}) {
  const [inicio, setInicio] = useState(plan.inicio);
  const [fin, setFin] = useState(plan.fin);

  const error = validarDuracion(inicio, fin);
  const dias = error ? 0 : contarDias(inicio, fin);

  function cambiar(nuevoInicio: string, nuevoFin: string) {
    setInicio(nuevoInicio);
    setFin(nuevoFin);

    if (validarDuracion(nuevoInicio, nuevoFin)) return;
    if (nuevoInicio === plan.inicio && nuevoFin === plan.fin) return;

    // Si el viaje se acorta, avisa antes de quitar días con contenido.
    const nuevosFechas = new Set(fechasDelRango(nuevoInicio, nuevoFin));
    const perdidos = plan.dias.filter((d) => !nuevosFechas.has(d.fecha));
    const conContenido = diasConContenido(perdidos);
    if (conContenido > 0) {
      const ok = window.confirm(
        `Al acortar el viaje se quitarán ${conContenido} ${conContenido === 1 ? 'día' : 'días'} con actividades. ¿Continuar?`,
      );
      if (!ok) {
        setInicio(plan.inicio);
        setFin(plan.fin);
        return;
      }
    }
    onAplicar(nuevoInicio, nuevoFin);
  }

  return (
    <Tarjeta className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Salida</span>
          <input
            type="date"
            value={inicio}
            onChange={(e) => cambiar(e.target.value, fin)}
            className={campoFecha}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Regreso</span>
          <input type="date" value={fin} onChange={(e) => cambiar(inicio, e.target.value)} className={campoFecha} />
        </label>
      </div>

      {error ? (
        <p className="text-sm font-semibold text-acento">{error}</p>
      ) : (
        <p className="text-sm text-tinta2">
          <span className="font-semibold text-indigo">
            {dias} {dias === 1 ? 'día' : 'días'}
          </span>{' '}
          · del {fechaLarga(inicio)} al {fechaLarga(fin)}
        </p>
      )}
      <p className="text-xs text-tinta2">
        Al cambiar las fechas se conservan los días que siguen dentro del viaje.
      </p>
    </Tarjeta>
  );
}

export function PlanScreen(props: Props) {
  const { plan, ciudades, diaSeleccionado, onSeleccionarDia } = props;

  // Vista de un día concreto
  if (diaSeleccionado !== null && plan.dias[diaSeleccionado]) {
    return (
      <DetalleDia
        dias={plan.dias}
        indice={diaSeleccionado}
        ciudades={ciudades}
        hechas={props.hechas}
        onVolver={() => onSeleccionarDia(null)}
        onSeleccionar={onSeleccionarDia}
        onActualizar={(cambio) => props.onActualizarDia(diaSeleccionado, cambio)}
        onAgregarParada={(p) => props.onAgregarParada(diaSeleccionado, p)}
        onEliminarParada={(id) => props.onEliminarParada(diaSeleccionado, id)}
        onAlternarParada={props.onAlternarParada}
        onNavegar={props.onNavegar}
      />
    );
  }

  // Vista general del plan
  const sinDias = plan.dias.length === 0;

  return (
    <div>
      <PageHeader
        titulo="Plan"
        subtitulo="Primero define la duración del viaje; después arma el plan de cada día"
      />

      <section className="space-y-3 px-5">
        <Etiqueta>1 · Duración del viaje</Etiqueta>
        <DuracionForm plan={plan} onAplicar={props.onCambiarDuracion} />
      </section>

      <section className="mt-8 space-y-3 px-5 pb-8">
        <Etiqueta derecha={sinDias ? '' : `${plan.dias.length} ${plan.dias.length === 1 ? 'día' : 'días'}`}>
          2 · Plan general
        </Etiqueta>

        {sinDias ? (
          <p className="rounded-2xl border border-dashed border-borde bg-tarjeta p-4 text-sm text-tinta2">
            Aún no hay días. Define la fecha de salida y la de regreso para crear el plan.
          </p>
        ) : (
          <ul className="space-y-2">
            {plan.dias.map((dia, i) => {
              const ciudad = ciudades[dia.ciudad];
              return (
                <li key={dia.fecha}>
                  <button
                    type="button"
                    onClick={() => onSeleccionarDia(i)}
                    className="tarjeta-sombra flex w-full items-center gap-4 rounded-2xl border border-borde bg-tarjeta p-4 text-left transition hover:bg-superficie"
                  >
                    <span className="flex w-11 shrink-0 flex-col items-center">
                      <span className="text-[10px] font-semibold uppercase text-tinta2">{diaSemana(dia.fecha)}</span>
                      <span className="text-xl font-bold text-indigo [font-variant-numeric:tabular-nums]">
                        {diaNumero(dia.fecha)}
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-tinta2">
                        <span className="h-2 w-2 rounded-full" style={{ background: `var(--${dia.ciudad})` }} aria-hidden="true" />
                        {ciudad.nombre} · {fechaCorta(dia.fecha)}
                      </span>
                      <span className="mt-1 block text-base text-tinta">
                        {dia.titulo.trim() || 'Sin actividades todavía'}
                      </span>
                      <span className="block text-sm text-tinta2">
                        {dia.paradas.length} {dia.paradas.length === 1 ? 'parada' : 'paradas'}
                      </span>
                    </span>
                    <ChevronRight size={18} className="text-tinta2" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

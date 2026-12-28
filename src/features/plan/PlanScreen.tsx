import { ChevronRight, Plane } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { colorCiudad, etiquetaAeropuerto, nombreCiudad } from '../../data/catalogos';
import { diaNumero, diaSemana, fechaCorta, fechaLarga } from '../../lib/format';
import { contarDias } from '../../lib/plan';
import type { Actividad, Hospedaje, Ficha, Plan } from '../../types/trip';
import { DetalleDia } from './DetalleDia';
import { CalendarioViaje } from '../calendario/CalendarioViaje';
import { construirDias } from '../../lib/calendario';
import { ABREVIATURA_CIUDAD } from '../../data/catalogos';
import type { CambioDia } from '../../lib/plan';

interface Props {
  plan: Plan;
  ficha: Ficha;
  hospedajes: Hospedaje[];
  hechas: Set<string>;
  diaSeleccionado: number | null;
  onSeleccionarDia: (indice: number | null) => void;
  onActualizarDia: (indice: number, cambio: CambioDia) => void;
  onAgregarActividad: (indice: number, actividad: Omit<Actividad, 'id'>) => void;
  onEliminarActividad: (indice: number, id: string) => void;
  onEditarActividad: (indice: number, id: string, a: Omit<Actividad, 'id'>) => void;
  onAlternarActividad: (id: string) => void;
}

/** Qué datos de la Ficha faltan para armar el plan. */
function datosFaltantes(f: Ficha): string[] {
  const faltan: string[] = [];
  if (!f.vuelo.llegada.fecha) faltan.push('la fecha de llegada');
  if (!f.vuelo.llegada.aeropuerto) faltan.push('el aeropuerto de llegada');
  if (!f.vuelo.salida.fecha) faltan.push('la fecha de salida');
  if (!f.vuelo.salida.aeropuerto) faltan.push('el aeropuerto de salida');
  return faltan;
}

/** Pestaña Plan: la estadía sale de la Ficha y cada día se edita por separado. */
export function PlanScreen(props: Props) {
  const { plan, ficha, hospedajes, hechas, diaSeleccionado, onSeleccionarDia } = props;

  // Vista de un día concreto
  if (diaSeleccionado !== null && plan.dias[diaSeleccionado]) {
    return (
      <DetalleDia
        plan={plan}
        ficha={ficha}
        hospedajes={hospedajes}
        indice={diaSeleccionado}
        hechas={hechas}
        onVolver={() => onSeleccionarDia(null)}
        onSeleccionar={onSeleccionarDia}
        onActualizar={(cambio) => props.onActualizarDia(diaSeleccionado, cambio)}
        onAgregar={(a) => props.onAgregarActividad(diaSeleccionado, a)}
        onEliminar={(id) => props.onEliminarActividad(diaSeleccionado, id)}
        onEditar={(id, a) => props.onEditarActividad(diaSeleccionado, id, a)}
        onAlternar={props.onAlternarActividad}
      />
    );
  }

  // Vista general del plan
  const dias = contarDias(plan.inicio, plan.fin);
  const faltan = datosFaltantes(ficha);
  const sinPlan = plan.dias.length === 0;
  const llegada = ficha.vuelo.llegada;
  const salida = ficha.vuelo.salida;

  return (
    <div>
      <PageHeader titulo="ITINERARIO FULL" subtitulo="La estadía se ajusta sola con la llegada y la salida de la Ficha" />

      {/* Estadía */}
      <section className="space-y-3 px-5">
        <Etiqueta>Estadía en Japón</Etiqueta>
        <Tarjeta className="space-y-2">
          {sinPlan ? (
            <>
              <p className="text-base font-semibold text-indigo">Falta información en la Ficha</p>
              <p className="text-sm text-tinta2">
                Completa {faltan.length ? faltan.join(', ') : 'los datos de vuelo'} para armar el plan.
              </p>
            </>
          ) : (
            <>
              <p className="text-2xl font-bold text-indigo [font-variant-numeric:tabular-nums]">
                {dias} {dias === 1 ? 'día' : 'días'} en Japón
              </p>
              <p className="text-sm text-tinta2">
                del {fechaLarga(plan.inicio)} al {fechaLarga(plan.fin)}
              </p>
              <div className="grid grid-cols-1 gap-2 pt-2 text-sm">
                <p className="flex items-center gap-2 text-tinta">
                  <Plane size={16} className="shrink-0 text-indigo" aria-hidden="true" />
                  Llega a {etiquetaAeropuerto(llegada.aeropuerto)}
                  {llegada.hora ? ` a las ${llegada.hora}` : ''}
                </p>
                <p className="flex items-center gap-2 text-tinta">
                  <Plane size={16} className="shrink-0 rotate-90 text-indigo" aria-hidden="true" />
                  Sale desde {etiquetaAeropuerto(salida.aeropuerto)}
                  {salida.hora ? ` a las ${salida.hora}` : ''}
                </p>
              </div>
            </>
          )}
        </Tarjeta>
      </section>

      {/* Calendario con actividades por color */}
      <section className="mt-8 space-y-4 px-5">
        <Etiqueta>Calendario del viaje</Etiqueta>
        <CalendarioViaje
          dias={construirDias(ficha).map((d) => {
            const dia = plan.dias.find((x) => x.fecha === d.fecha);
            return dia?.cambio && dia.cambio.inicial !== dia.cambio.final
              ? { ...d, etiqueta: `${ABREVIATURA_CIUDAD[dia.cambio.inicial]}>${ABREVIATURA_CIUDAD[dia.cambio.final]}` }
              : d;
          })}
          titulosPorFecha={Object.fromEntries(plan.dias.map((d) => [d.fecha, d.titulo]))}
          onElegir={(fecha) => {
            const i = plan.dias.findIndex((d) => d.fecha === fecha);
            if (i >= 0) onSeleccionarDia(i);
          }}
        />
      </section>

      {/* Plan general */}
      <section className="mt-8 space-y-3 px-5 pb-8">
        <Etiqueta derecha={sinPlan ? '' : `${plan.dias.length} ${plan.dias.length === 1 ? 'día' : 'días'}`}>
          Plan general
        </Etiqueta>

        {!sinPlan && (
          <ul className="space-y-2">
            {plan.dias.map((dia, i) => {
              const esPrimero = i === 0;
              const esUltimo = i === plan.dias.length - 1;
              const etiqueta = esPrimero ? 'Llegada' : esUltimo ? 'Salida' : '';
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
                        <span className="h-2 w-2 rounded-full" style={{ background: colorCiudad(dia.ciudad) }} aria-hidden="true" />
                        {nombreCiudad(dia.ciudad)} · {fechaCorta(dia.fecha)}
                        {etiqueta && <span className="text-indigo">· {etiqueta}</span>}
                      </span>
                      <span className="mt-1 block text-base text-tinta">{dia.titulo.trim() || 'Sin título todavía'}</span>
                      <span className="block text-sm text-tinta2">
                        {dia.actividades.length} {dia.actividades.length === 1 ? 'actividad' : 'actividades'}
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

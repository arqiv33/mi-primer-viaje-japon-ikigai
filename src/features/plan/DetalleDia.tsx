import { useState } from 'react';
import { ArrowLeft, Plane, Plus } from 'lucide-react';
import { StationSign } from '../../components/trip/StationSign';
import { DayStrip } from '../../components/trip/DayStrip';
import { ActividadItem } from '../../components/trip/ActividadItem';
import { Button } from '../../components/ui/Button';
import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { campo } from '../ficha/controles';
import { CIUDADES_PRINCIPALES, colorCiudad, etiquetaAeropuerto, kanjiCiudad, nombreCiudad } from '../../data/catalogos';
import { costoTransporteDelDia, opcionesCiudad } from '../../lib/actividades';
import { yenes } from '../../lib/format';
import type { Actividad, CiudadPrincipalId, Ficha, Hospedaje, Plan } from '../../types/trip';
import type { CambioDia } from '../../lib/plan';
import { AgregarActividad } from './AgregarActividad';

interface Props {
  plan: Plan;
  ficha: Ficha;
  hospedajes: Hospedaje[];
  indice: number;
  hechas: Set<string>;
  onVolver: () => void;
  onSeleccionar: (indice: number) => void;
  onActualizar: (cambio: CambioDia) => void;
  onAgregar: (actividad: Omit<Actividad, 'id'>) => void;
  onEliminar: (id: string) => void;
  onEditar: (id: string, a: Omit<Actividad, 'id'>) => void;
  onAlternar: (id: string) => void;
}

/** Fila fija de llegada o salida: se toma de la Ficha y no se edita aquí. */
function ItemFijo({ etiqueta, aeropuerto, hora, color }: { etiqueta: string; aeropuerto: string; hora: string; color: string }) {
  return (
    <li
      className="tarjeta-sombra flex items-center gap-3 rounded-2xl border border-indigo/30 bg-superficie p-4"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tarjeta text-indigo">
        <Plane size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-tinta2">
          {etiqueta}
          {hora ? ` · ${hora}` : ''}
        </p>
        <h3 className="mt-0.5 text-base text-tinta">{aeropuerto || 'Aeropuerto por definir'}</h3>
        <p className="mt-1 text-xs text-tinta2">Tomado de la Ficha.</p>
      </div>
    </li>
  );
}

/** Ficha de un día: ciudad, título y actividades, con el botón AÑADIR ACTIVIDAD. */
export function DetalleDia({
  plan,
  ficha,
  hospedajes,
  indice,
  hechas,
  onVolver,
  onSeleccionar,
  onActualizar,
  onAgregar,
  onEliminar,
  onEditar,
  onAlternar,
}: Props) {
  const dia = plan.dias[indice];
  const esPrimero = indice === 0;
  const esUltimo = indice === plan.dias.length - 1;
  const color = colorCiudad(dia.ciudad);
  const opciones = opcionesCiudad(ficha, dia.ciudad);
  const costo = costoTransporteDelDia(dia);
  const totalHechas = dia.actividades.filter((a) => hechas.has(a.id)).length;
  const [agregando, setAgregando] = useState(false);
  const [editando, setEditando] = useState<Actividad | null>(null);

  const llegada = ficha.vuelo.llegada;
  const salida = ficha.vuelo.salida;
  const etiquetaCabecera = esPrimero ? 'Llegada a Japón' : esUltimo ? 'Salida de Japón' : '';

  return (
    <div>
      <div className="px-5 pt-4">
        <button
          type="button"
          onClick={onVolver}
          className="inline-flex items-center gap-2 text-sm font-semibold text-tinta2 hover:text-indigo"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Plan general
        </button>
      </div>

      <div className="mt-3">
        <StationSign
          numeroDia={indice + 1}
          fecha={dia.fecha}
          ciudad={nombreCiudad(dia.ciudad)}
          jp={kanjiCiudad(dia.ciudad)}
          etiqueta={etiquetaCabecera}
        />
      </div>

      <div className="pt-4">
        <DayStrip dias={plan.dias} actual={indice} onSeleccionar={onSeleccionar} />
      </div>

      <div className="space-y-6 px-5 pb-8">
        {/* Ficha del día */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Ficha del día</Etiqueta>

          <label className="flex items-center gap-3 rounded-xl bg-superficie px-4 py-3 text-sm font-semibold text-tinta">
            <input
              type="checkbox"
              className="h-4 w-4 accent-indigo"
              checked={Boolean(dia.cambio)}
              onChange={(e) => onActualizar({ cambio: e.target.checked ? { inicial: dia.ciudad, final: dia.ciudad } : null })}
            />
            Cambio de ciudad este día
          </label>

          {dia.cambio ? (
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-tinta">Ciudad inicial</span>
                <select className={campo} value={dia.cambio.inicial} onChange={(e) => onActualizar({ cambio: { ...dia.cambio!, inicial: e.target.value as CiudadPrincipalId } })}>
                  {CIUDADES_PRINCIPALES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-tinta">Ciudad final</span>
                <select
                  className={campo}
                  value={dia.cambio.final}
                  onChange={(e) => {
                    const v = e.target.value as CiudadPrincipalId;
                    onActualizar({ ciudad: v, cambio: { ...dia.cambio!, final: v } });
                  }}
                >
                  {CIUDADES_PRINCIPALES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nombre}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Ciudad</span>
              <select className={campo} value={dia.ciudad} onChange={(e) => onActualizar({ ciudad: e.target.value as CiudadPrincipalId })}>
                {opciones.map((id) => (
                  <option key={id} value={id}>
                    {nombreCiudad(id)}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Título del día</span>
            <input
              value={dia.titulo}
              onChange={(e) => onActualizar({ titulo: e.target.value })}
              placeholder="Ej. Recorrido por Asakusa"
              className={campo}
            />
          </label>
        </Tarjeta>

        {/* Actividades */}
        <section className="space-y-3">
          <Etiqueta derecha={`${totalHechas} de ${dia.actividades.length} hechas`}>Actividades</Etiqueta>

          {costo > 0 && (
            <p className="rounded-xl bg-superficie px-4 py-3 text-sm text-tinta2">
              Transporte del día:{' '}
              <span className="font-semibold text-indigo [font-variant-numeric:tabular-nums]">≈ {yenes(costo)}</span>
            </p>
          )}

          <Button
            bloque
            variante="indigo"
            className="solo-editor"
            icono={<Plus size={18} />}
            onClick={() => { setEditando(null); setAgregando((v) => !v); }}
          >
            {agregando ? 'CERRAR' : 'AÑADIR ACTIVIDAD'}
          </Button>

          {agregando && (
            <AgregarActividad
              key={editando?.id ?? 'nueva'}
              dia={dia}
              ficha={ficha}
              hospedajes={hospedajes}
              inicial={editando ?? undefined}
              onGuardar={(a) => {
                if (editando) onEditar(editando.id, a);
                else onAgregar(a);
                setAgregando(false);
                setEditando(null);
              }}
              onCancelar={() => {
                setAgregando(false);
                setEditando(null);
              }}
            />
          )}

          <ul className="space-y-3">
            {esPrimero && (
              <ItemFijo
                etiqueta="Llegada"
                aeropuerto={etiquetaAeropuerto(llegada.aeropuerto)}
                hora={llegada.hora}
                color={color}
              />
            )}

            {dia.actividades.length === 0 && !esPrimero && !esUltimo && (
              <p className="rounded-2xl border border-dashed border-borde bg-tarjeta p-4 text-sm text-tinta2">
                Aún no hay actividades. Usa AÑADIR ACTIVIDAD para empezar.
              </p>
            )}

            {dia.actividades.map((a) => (
              <ActividadItem
                key={a.id}
                actividad={a}
                hecha={hechas.has(a.id)}
                onAlternar={() => onAlternar(a.id)}
                onEliminar={() => onEliminar(a.id)}
                onEditar={() => {
                  setEditando(a);
                  setAgregando(true);
                }}
              />
            ))}

            {esUltimo && (
              <ItemFijo
                etiqueta="Salida"
                aeropuerto={etiquetaAeropuerto(salida.aeropuerto)}
                hora={salida.hora}
                color={color}
              />
            )}
          </ul>
        </section>

      </div>
    </div>
  );
}


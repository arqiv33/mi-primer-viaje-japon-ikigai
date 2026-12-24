import { useState } from 'react';
import { ArrowLeft, Languages, Plus, TrainFront } from 'lucide-react';
import { StationSign } from '../../components/trip/StationSign';
import { DayStrip } from '../../components/trip/DayStrip';
import { StopItem } from '../../components/trip/StopItem';
import { Button } from '../../components/ui/Button';
import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import type { Ciudad, CiudadId, DiaViaje, Parada } from '../../types/trip';
import type { Pantalla } from '../../components/layout/BottomNav';
import { fechaCorta } from '../../lib/format';

interface Props {
  dias: DiaViaje[];
  indice: number;
  ciudades: Record<CiudadId, Ciudad>;
  hechas: Set<string>;
  onVolver: () => void;
  onSeleccionar: (indice: number) => void;
  onActualizar: (cambio: { ciudad?: CiudadId; titulo?: string }) => void;
  onAgregarParada: (parada: Omit<Parada, 'id'>) => void;
  onEliminarParada: (id: string) => void;
  onAlternarParada: (id: string) => void;
  onNavegar: (p: Pantalla) => void;
}

const CIUDADES_ORDEN: CiudadId[] = ['vuelo', 'tokio', 'hakone', 'kioto', 'osaka'];

const campo =
  'w-full rounded-xl border border-borde bg-superficie px-3 py-2.5 text-base text-tinta placeholder:text-tinta2 focus:outline-none focus:ring-2 focus:ring-indigo';

/** Vista de un día: ciudad, título, paradas y edición de paradas. */
export function DetalleDia({
  dias,
  indice,
  ciudades,
  hechas,
  onVolver,
  onSeleccionar,
  onActualizar,
  onAgregarParada,
  onEliminarParada,
  onAlternarParada,
  onNavegar,
}: Props) {
  const dia = dias[indice];
  const ciudad = ciudades[dia.ciudad];
  const color = `var(--${dia.ciudad})`;
  const totalHechas = dia.paradas.filter((p) => hechas.has(p.id)).length;

  const [hora, setHora] = useState('');
  const [titulo, setTitulo] = useState('');
  const [detalle, setDetalle] = useState('');
  const [error, setError] = useState('');

  function agregar() {
    if (!titulo.trim()) {
      setError('Escribe el nombre de la parada.');
      return;
    }
    onAgregarParada({ hora: hora.trim() || undefined, titulo: titulo.trim(), detalle: detalle.trim() || undefined });
    setHora('');
    setTitulo('');
    setDetalle('');
    setError('');
  }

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
        <StationSign numeroDia={indice + 1} fecha={dia.fecha} ciudad={ciudad.nombre} jp={ciudad.jp} />
      </div>

      <div className="pt-4">
        <DayStrip dias={dias} actual={indice} ciudades={ciudades} onSeleccionar={onSeleccionar} />
      </div>

      <div className="space-y-6 px-5 pb-8">
        {/* Ciudad y título del día */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Ciudad del día</Etiqueta>
          <div className="flex flex-wrap gap-2">
            {CIUDADES_ORDEN.map((id) => {
              const activo = dia.ciudad === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activo}
                  data-editable
                  onClick={() => onActualizar({ ciudad: id })}
                  className="flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition"
                  style={{
                    background: activo ? `var(--${id})` : 'var(--tarjeta)',
                    color: activo ? '#FFFFFF' : 'var(--tinta)',
                    borderColor: activo ? `var(--${id})` : 'var(--borde)',
                  }}
                >
                  {ciudades[id].nombre}
                </button>
              );
            })}
          </div>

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

        {/* Accesos rápidos */}
        <div className="grid grid-cols-2 gap-2">
          <Button variante="primario" icono={<Languages size={18} />} onClick={() => onNavegar('traductor')}>
            Traductor
          </Button>
          <Button variante="indigo" icono={<TrainFront size={18} />} onClick={() => onNavegar('transporte')}>
            Transporte
          </Button>
        </div>

        {/* Paradas */}
        <section className="space-y-3">
          <Etiqueta derecha={`${totalHechas} de ${dia.paradas.length} hechas`}>
            Paradas · {fechaCorta(dia.fecha)}
          </Etiqueta>

          {dia.paradas.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-borde bg-tarjeta p-4 text-sm text-tinta2">
              Aún no hay paradas. Agrega la primera con el formulario de abajo.
            </p>
          ) : (
            <ul className="space-y-3">
              {dia.paradas.map((parada) => (
                <StopItem
                  key={parada.id}
                  parada={parada}
                  color={color}
                  hecha={hechas.has(parada.id)}
                  onAlternar={() => onAlternarParada(parada.id)}
                  onEliminar={() => onEliminarParada(parada.id)}
                />
              ))}
            </ul>
          )}
        </section>

        {/* Agregar parada */}
        <Tarjeta className="solo-editor space-y-4">
          <Etiqueta>Agregar parada</Etiqueta>
          <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2">
            <input
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              placeholder="Hora"
              aria-label="Hora o franja de la parada"
              className={`${campo} [font-variant-numeric:tabular-nums]`}
            />
            <input
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                setError('');
              }}
              placeholder="Nombre de la parada"
              aria-label="Nombre de la parada"
              className={campo}
            />
          </div>
          <input
            value={detalle}
            onChange={(e) => setDetalle(e.target.value)}
            placeholder="Detalle (opcional)"
            aria-label="Detalle de la parada"
            className={campo}
          />
          {error && <p className="text-sm font-semibold text-acento">{error}</p>}
          <Button bloque icono={<Plus size={18} />} onClick={agregar}>
            Agregar parada
          </Button>
        </Tarjeta>

        {/* Clima de ejemplo */}
        <Tarjeta>
          <Etiqueta>{ciudad.nombre} ahora mismo</Etiqueta>
          <div className="mt-3 flex items-end gap-3">
            <span className="text-4xl font-bold text-indigo [font-variant-numeric:tabular-nums]">22°</span>
            <span className="pb-1 text-base">Casi despejado</span>
          </div>
          <p className="mt-2 text-sm text-tinta2">Máx 24° · mín 15° · lluvia 10 % · viento 8 km/h</p>
          <p className="mt-2 text-xs text-tinta2">Datos de ejemplo. El clima real llegará con la conexión.</p>
        </Tarjeta>
      </div>
    </div>
  );
}

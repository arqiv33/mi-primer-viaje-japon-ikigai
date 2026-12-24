import { Minus, Plus } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { AEROPUERTOS, INTERESES } from '../../data/catalogos';
import type { Ficha } from '../../types/trip';

interface Props {
  ficha: Ficha;
  onCambiar: (f: Ficha) => void;
}

const MAX_PASAJEROS = 10;

const campo =
  'w-full rounded-xl border border-borde bg-superficie px-3 py-2.5 text-base text-tinta placeholder:text-tinta2 focus:outline-none focus:ring-2 focus:ring-indigo';

/** Ficha de la persona viajera: datos generales para armar el itinerario. */
export function FichaScreen({ ficha, onCambiar }: Props) {
  const cambiar = <K extends keyof Ficha>(clave: K, valor: Ficha[K]) => onCambiar({ ...ficha, [clave]: valor });

  const aeropuerto = AEROPUERTOS.find((a) => a.codigo === ficha.aeropuertoLlegada);

  function alternarInteres(interes: string) {
    cambiar(
      'intereses',
      ficha.intereses.includes(interes)
        ? ficha.intereses.filter((i) => i !== interes)
        : [...ficha.intereses, interes],
    );
  }

  return (
    <div>
      <PageHeader titulo="Ficha" subtitulo="Datos de la persona viajera para armar el itinerario" />

      <div className="space-y-4 px-5 pb-8">
        {/* Resumen */}
        <Tarjeta>
          <Etiqueta>Resumen</Etiqueta>
          <p className="mt-3 text-lg font-bold text-indigo">{ficha.nombre || 'Sin nombre'}</p>
          <p className="mt-1 text-sm text-tinta2">
            {ficha.nacionalidad || 'Nacionalidad por definir'} · {ficha.pasajeros}{' '}
            {ficha.pasajeros === 1 ? 'pasajero' : 'pasajeros'}
          </p>
          <p className="mt-1 text-sm text-tinta2">
            Llega a {aeropuerto ? aeropuerto.nombre : 'un aeropuerto por definir'}{' '}
            {ficha.horaLlegada ? `a las ${ficha.horaLlegada}` : 'con horario por definir'}
          </p>
        </Tarjeta>

        {/* Datos generales */}
        <Tarjeta className="space-y-5">
          <Etiqueta>Datos generales</Etiqueta>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Nombre</span>
            <input
              className={campo}
              value={ficha.nombre}
              onChange={(e) => cambiar('nombre', e.target.value)}
              placeholder="Ej. María López"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Nacionalidad</span>
            <input
              className={campo}
              value={ficha.nacionalidad}
              onChange={(e) => cambiar('nacionalidad', e.target.value)}
              placeholder="Ej. Mexicana"
            />
          </label>

          <div className="space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Número de pasajeros</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Quitar un pasajero"
                disabled={ficha.pasajeros <= 1}
                onClick={() => cambiar('pasajeros', Math.max(1, ficha.pasajeros - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-borde bg-tarjeta text-tinta disabled:opacity-40"
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-lg font-bold text-indigo [font-variant-numeric:tabular-nums]">
                {ficha.pasajeros}
              </span>
              <button
                type="button"
                aria-label="Agregar un pasajero"
                disabled={ficha.pasajeros >= MAX_PASAJEROS}
                onClick={() => cambiar('pasajeros', Math.min(MAX_PASAJEROS, ficha.pasajeros + 1))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-borde bg-tarjeta text-tinta disabled:opacity-40"
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Aeropuerto de llegada</span>
            <select
              className={campo}
              value={ficha.aeropuertoLlegada}
              onChange={(e) => cambiar('aeropuertoLlegada', e.target.value)}
            >
              <option value="">Selecciona un aeropuerto</option>
              {AEROPUERTOS.map((a) => (
                <option key={a.codigo} value={a.codigo}>
                  {a.nombre} ({a.codigo})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Horario de llegada</span>
            <input
              type="time"
              className={`${campo} [font-variant-numeric:tabular-nums]`}
              value={ficha.horaLlegada}
              onChange={(e) => cambiar('horaLlegada', e.target.value)}
            />
          </label>
        </Tarjeta>

        {/* Intereses */}
        <Tarjeta className="space-y-3">
          <Etiqueta>Intereses principales</Etiqueta>
          <p className="text-sm text-tinta2">Elige todos los que apliquen.</p>
          <div className="flex flex-wrap gap-2">
            {INTERESES.map((interes) => {
              const activo = ficha.intereses.includes(interes);
              return (
                <button
                  key={interes}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => alternarInteres(interes)}
                  className="rounded-full border px-3.5 py-2 text-sm font-semibold transition"
                  style={{
                    background: activo ? 'var(--indigo)' : 'var(--tarjeta)',
                    color: activo ? '#FFFFFF' : 'var(--tinta)',
                    borderColor: activo ? 'var(--indigo)' : 'var(--borde)',
                  }}
                >
                  {interes}
                </button>
              );
            })}
          </div>
        </Tarjeta>

        <p className="px-1 text-xs text-tinta2">
          Datos de ejemplo. Reemplázalos con los de la persona viajera antes de usar la app.
        </p>
      </div>
    </div>
  );
}

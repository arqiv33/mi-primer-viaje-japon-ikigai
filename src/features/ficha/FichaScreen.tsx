import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import {
  ATRACCIONES,
  CIUDADES_PRINCIPALES,
  CONCIERGE,
  INTERESES_GENERALES,
  SERVICIOS,
  etiquetaAeropuerto,
  nombreCiudad,
} from '../../data/catalogos';
import type { Ficha, TipoServicio } from '../../types/trip';
import { MAX_PAX, ajustarAdultos, ajustarPax, ciudadesDelMapa } from '../../lib/ficha';
import { fechaLarga } from '../../lib/format';
import { campo, Chip, Interruptor, Stepper } from './controles';
import { SeccionVuelo } from './SeccionVuelo';
import { MapaJapon } from './MapaJapon';

interface Props {
  ficha: Ficha;
  onCambiar: (f: Ficha) => void;
}

/** Agrega o quita un valor de una lista. */
function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor];
}

/** Ficha de la persona viajera: datos, vuelos, intereses, ciudades, mapa y notas. */
export function FichaScreen({ ficha, onCambiar }: Props) {
  const set = <K extends keyof Ficha>(clave: K, valor: Ficha[K]) => onCambiar({ ...ficha, [clave]: valor });

  const { elegidas, porAtraccion } = ciudadesDelMapa(ficha);
  const servicio = SERVICIOS.find((s) => s.id === ficha.servicio);
  const reservas = ATRACCIONES.filter((a) => a.tipo === 'reserva');
  const experiencias = ATRACCIONES.filter((a) => a.tipo === 'experiencia');

  const llegada = ficha.vuelo.llegada;
  const salida = ficha.vuelo.salida;

  function cambiarEdad(indice: number, valor: string) {
    const edades = [...ficha.edadesAdultos];
    edades[indice] = valor.replace(/\D/g, '').slice(0, 3);
    set('edadesAdultos', edades);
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
            {ficha.nacionalidad || 'Nacionalidad por definir'} · {ficha.pax} pax ·{' '}
            {ficha.adultos} {ficha.adultos === 1 ? 'adulto' : 'adultos'}
          </p>
          <p className="mt-1 text-sm text-tinta2">
            {servicio ? `${servicio.nombre} · ${servicio.japones} (${servicio.traduccion})` : 'Servicio por definir'}
            {ficha.concierge ? ` · ${CONCIERGE.nombre} ${CONCIERGE.japones} (${CONCIERGE.traduccion})` : ''}
          </p>
          <p className="mt-1 text-sm text-tinta2">
            Llegada: {llegada.fecha ? fechaLarga(llegada.fecha) : 'fecha por definir'}
            {llegada.hora ? `, ${llegada.hora}` : ''} · {etiquetaAeropuerto(llegada.aeropuerto) || 'aeropuerto por definir'}
          </p>
          <p className="mt-1 text-sm text-tinta2">
            Salida: {salida.fecha ? fechaLarga(salida.fecha) : 'fecha por definir'}
            {salida.hora ? `, ${salida.hora}` : ''} · {etiquetaAeropuerto(salida.aeropuerto) || 'aeropuerto por definir'}
          </p>
        </Tarjeta>

        {/* Datos generales */}
        <Tarjeta className="space-y-5">
          <Etiqueta>Datos generales</Etiqueta>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Nombre</span>
            <input className={campo} value={ficha.nombre} onChange={(e) => set('nombre', e.target.value)} placeholder="Ej. María López" />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Nacionalidad</span>
            <input className={campo} value={ficha.nacionalidad} onChange={(e) => set('nacionalidad', e.target.value)} placeholder="Ej. Mexicana" />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Tipo de servicio contratado</span>
            <select
              className={campo}
              value={ficha.servicio}
              onChange={(e) => set('servicio', e.target.value as TipoServicio)}
            >
              <option value="">Selecciona un servicio</option>
              {SERVICIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nombre} · {s.japones} ({s.traduccion})
                </option>
              ))}
            </select>
          </label>

          <Interruptor
            activo={ficha.concierge}
            onChange={(v) => set('concierge', v)}
            etiqueta={`Servicio adicional: ${CONCIERGE.nombre} ${CONCIERGE.japones} (${CONCIERGE.traduccion})`}
            detalle="Activa si se contrató el servicio Concierge."
          />

          <div className="space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Número de pax</span>
            <Stepper
              valor={ficha.pax}
              min={1}
              max={MAX_PAX}
              onChange={(v) => onCambiar(ajustarPax(ficha, v))}
              etiqueta="pax"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Número de adultos</span>
            <Stepper
              valor={ficha.adultos}
              min={0}
              max={ficha.pax}
              onChange={(v) => onCambiar(ajustarAdultos(ficha, v))}
              etiqueta="adultos"
            />
          </div>

          {ficha.edadesAdultos.length > 0 && (
            <div className="space-y-3">
              {ficha.edadesAdultos.map((edad, i) => (
                <label key={i} className="block space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Pax {i + 1}: edad</span>
                  <input
                    inputMode="numeric"
                    className={`${campo} [font-variant-numeric:tabular-nums]`}
                    value={edad}
                    onChange={(e) => cambiarEdad(i, e.target.value)}
                    placeholder="Ej. 34"
                    aria-label={`Pax ${i + 1}: edad`}
                  />
                </label>
              ))}
            </div>
          )}
        </Tarjeta>

        {/* Itinerario de vuelo */}
        <SeccionVuelo vuelo={ficha.vuelo} onCambiar={(vuelo) => set('vuelo', vuelo)} />

        {/* Intereses */}
        <Tarjeta className="space-y-5">
          <Etiqueta>Intereses principales</Etiqueta>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-tinta">Intereses generales</p>
            <div className="flex flex-wrap gap-2">
              {INTERESES_GENERALES.map((interes) => (
                <Chip
                  key={interes}
                  activo={ficha.interesesGenerales.includes(interes)}
                  onClick={() => set('interesesGenerales', alternar(ficha.interesesGenerales, interes))}
                >
                  {interes}
                </Chip>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-tinta">Atracciones con reserva especial</p>
              <p className="text-xs text-tinta2">Requieren reserva con anticipación.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {reservas.map((a) => (
                <Chip
                  key={a.id}
                  activo={ficha.atracciones.includes(a.id)}
                  onClick={() => set('atracciones', alternar(ficha.atracciones, a.id))}
                >
                  {a.nombre} ({nombreCiudad(a.ciudad)})
                </Chip>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-tinta">Experiencias con reserva</p>
            <div className="flex flex-wrap gap-2">
              {experiencias.map((a) => (
                <Chip
                  key={a.id}
                  activo={ficha.atracciones.includes(a.id)}
                  onClick={() => set('atracciones', alternar(ficha.atracciones, a.id))}
                >
                  {a.nombre} ({nombreCiudad(a.ciudad)})
                </Chip>
              ))}
            </div>
          </div>
        </Tarjeta>

        {/* Ciudades principales */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Ciudades principales</Etiqueta>
          <p className="text-sm text-tinta2">
            Elige las ciudades que quieres visitar. Las que aparecen con "por atracción" salen de las atracciones que elegiste.
          </p>
          <div className="flex flex-wrap gap-2">
            {CIUDADES_PRINCIPALES.map((c) => {
              const elegida = ficha.ciudades.includes(c.id);
              const implicita = porAtraccion.has(c.id);
              return (
                <Chip key={c.id} activo={elegida} onClick={() => set('ciudades', alternar(ficha.ciudades, c.id))}>
                  {c.nombre}
                  {implicita && !elegida && <span className="ml-1.5 text-[10px] uppercase opacity-70">· por atracción</span>}
                </Chip>
              );
            })}
          </div>
        </Tarjeta>

        {/* Mapa */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Mapa del viaje</Etiqueta>
          <MapaJapon elegidas={[...elegidas]} porAtraccion={[...porAtraccion]} />
        </Tarjeta>

        {/* Notas */}
        <Tarjeta className="space-y-3">
          <Etiqueta>Notas generales del cliente</Etiqueta>
          <textarea
            rows={5}
            className={`${campo} resize-y`}
            value={ficha.notas}
            onChange={(e) => set('notas', e.target.value)}
            placeholder="Preferencias, alergias, ritmo de viaje, cualquier detalle que debamos considerar."
          />
        </Tarjeta>

        <p className="px-1 text-xs text-tinta2">
          Datos de ejemplo. Reemplázalos con los de la persona viajera antes de usar la app.
        </p>
      </div>
    </div>
  );
}

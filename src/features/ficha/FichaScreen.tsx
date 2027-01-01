import { useMemo, useState } from 'react';
import { Map as MapIcon, MapPin } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import {
  ATRACCIONES,
  CIUDADES_PRINCIPALES,
  CONCIERGE,
  INTERESES_GENERALES,
  SERVICIOS,
  etiquetaAeropuerto,
  etiquetaAtraccion,
} from '../../data/catalogos';
import type { Ficha, Hospedaje, Plan, RutaShinkansen, TipoServicio } from '../../types/trip';
import { EDAD_ADULTO, MAX_PAX, adultosDe, ajustarMenores, ajustarPax, ciudadesDelMapa } from '../../lib/ficha';
import { fechaLarga } from '../../lib/format';
import { construirPinesViaje } from '../../lib/pinesMapa';
import { campo, Chip, Interruptor, Stepper } from './controles';
import { SeccionVuelo } from './SeccionVuelo';
import { MapaJapon } from './MapaJapon';
import { MapaGoogleViaje } from './MapaGoogleViaje';
import { RecomendacionesIkigai } from './RecomendacionesIkigai';
import { ItinerarioLight } from './ItinerarioLight';

interface Props {
  ficha: Ficha;
  plan?: Plan;
  hospedajes?: Hospedaje[];
  rutasJr?: RutaShinkansen[];
  onCambiar: (f: Ficha) => void;
}

/** Agrega o quita un valor de una lista. */
function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor];
}

/** Solo dígitos, máximo tres cifras. */
function soloEdad(valor: string): string {
  return valor.replace(/\D/g, '').slice(0, 3);
}

/** Ficha de la persona viajera: datos, vuelos, intereses, ciudades, mapa, recomendaciones y notas. */
export function FichaScreen({ ficha, plan, hospedajes, rutasJr, onCambiar }: Props) {
  const [vistaMapa, setVistaMapa] = useState<'google' | 'regiones'>('google');
  const set = <K extends keyof Ficha>(clave: K, valor: Ficha[K]) => onCambiar({ ...ficha, [clave]: valor });

  const { elegidas, porAtraccion } = ciudadesDelMapa(ficha);
  const pinesViaje = useMemo(
    () => construirPinesViaje({ ficha, plan, hospedajes, rutasJr }),
    [ficha, plan, hospedajes, rutasJr],
  );
  const servicio = SERVICIOS.find((s) => s.id === ficha.servicio);
  const reservas = ATRACCIONES.filter((a) => a.tipo === 'reserva');
  const experiencias = ATRACCIONES.filter((a) => a.tipo === 'experiencia');

  const adultos = adultosDe(ficha);
  const llegada = ficha.vuelo.llegada;
  const salida = ficha.vuelo.salida;

  function cambiarEdadMenor(indice: number, valor: string) {
    const edades = [...ficha.edadesMenores];
    edades[indice] = soloEdad(valor);
    set('edadesMenores', edades);
  }

  function cambiarEdadAdulto(indice: number, valor: string) {
    const edades = [...ficha.edadesAdultos];
    edades[indice] = soloEdad(valor);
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
            {ficha.nacionalidad || 'Nacionalidad por definir'} · {ficha.pax} pax · {adultos}{' '}
            {adultos === 1 ? 'adulto' : 'adultos'} · {ficha.menores} {ficha.menores === 1 ? 'menor' : 'menores'}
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
            <select className={campo} value={ficha.servicio} onChange={(e) => set('servicio', e.target.value as TipoServicio)}>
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
            <Stepper valor={ficha.pax} min={1} max={MAX_PAX} onChange={(v) => onCambiar(ajustarPax(ficha, v))} etiqueta="pax" />
            <p className="text-xs text-tinta2">Incluye adultos y menores.</p>
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Número de menores (menores de 12 años)</span>
            <Stepper
              valor={ficha.menores}
              min={0}
              max={ficha.pax}
              onChange={(v) => onCambiar(ajustarMenores(ficha, v))}
              etiqueta="menores"
            />
            <p className="text-xs text-tinta2">A partir de 12 años, la persona se cuenta como adulto.</p>
          </div>

          <div className="rounded-xl bg-superficie px-4 py-3">
            <p className="text-sm font-semibold text-tinta">
              Adultos: <span className="text-indigo [font-variant-numeric:tabular-nums]">{adultos}</span>
            </p>
            <p className="text-xs text-tinta2">Se calcula solo: pax menos menores.</p>
          </div>

          {ficha.edadesMenores.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-tinta">Edad de los menores</p>
              {ficha.edadesMenores.map((edad, i) => {
                const numero = Number(edad);
                const aviso = edad !== '' && numero >= EDAD_ADULTO ? 'A partir de 12 años se cuenta como adulto.' : '';
                return (
                  <label key={`m${i}`} className="block space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">Menor {i + 1}: edad</span>
                    <input
                      inputMode="numeric"
                      className={`${campo} [font-variant-numeric:tabular-nums]`}
                      value={edad}
                      onChange={(e) => cambiarEdadMenor(i, e.target.value)}
                      placeholder="Ej. 7"
                      aria-label={`Menor ${i + 1}: edad`}
                    />
                    {aviso && <span className="text-xs font-semibold text-acento">{aviso}</span>}
                  </label>
                );
              })}
            </div>
          )}

          {ficha.edadesAdultos.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-tinta">Edad de los adultos</p>
              {ficha.edadesAdultos.map((edad, i) => {
                const numero = Number(edad);
                const aviso = edad !== '' && numero < EDAD_ADULTO ? 'Menor de 12 años: cuéntalo como menor.' : '';
                return (
                  <label key={`a${i}`} className="block space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">Pax {i + 1}: edad</span>
                    <input
                      inputMode="numeric"
                      className={`${campo} [font-variant-numeric:tabular-nums]`}
                      value={edad}
                      onChange={(e) => cambiarEdadAdulto(i, e.target.value)}
                      placeholder="Ej. 34"
                      aria-label={`Pax ${i + 1}: edad`}
                    />
                    {aviso && <span className="text-xs font-semibold text-acento">{aviso}</span>}
                  </label>
                );
              })}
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
                  {etiquetaAtraccion(a)}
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
                  {etiquetaAtraccion(a)}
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

        {/* ITINERARIO LIGHT */}
        <ItinerarioLight ficha={ficha} onCambiar={(cambios) => onCambiar({ ...ficha, ...cambios })} />

        {/* Mapa */}
        <Tarjeta className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Etiqueta>Mapa del viaje</Etiqueta>
            <div className="inline-flex rounded-full border border-borde bg-superficie p-0.5" role="tablist" aria-label="Vista del mapa">
              <button
                type="button"
                role="tab"
                aria-selected={vistaMapa === 'google'}
                onClick={() => setVistaMapa('google')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  vistaMapa === 'google' ? 'bg-indigo text-indigo-texto shadow-sm' : 'text-tinta2 hover:text-tinta'
                }`}
              >
                <MapPin size={13} aria-hidden="true" />
                Google Maps
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={vistaMapa === 'regiones'}
                onClick={() => setVistaMapa('regiones')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  vistaMapa === 'regiones' ? 'bg-indigo text-indigo-texto shadow-sm' : 'text-tinta2 hover:text-tinta'
                }`}
              >
                <MapIcon size={13} aria-hidden="true" />
                Regiones
              </button>
            </div>
          </div>

          {vistaMapa === 'google' ? (
            <MapaGoogleViaje pines={pinesViaje} totalDias={plan?.dias.length ?? 0} />
          ) : (
            <MapaJapon elegidas={[...elegidas]} porAtraccion={[...porAtraccion]} />
          )}
        </Tarjeta>

        {/* Recomendaciones debajo del mapa */}
        <RecomendacionesIkigai />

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

      </div>
    </div>
  );
}

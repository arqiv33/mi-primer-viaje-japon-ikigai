import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Plus, Trash2 } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { campo } from '../ficha/controles';
import { CIUDADES_PRINCIPALES, colorCiudad, nombreCiudad, urlBusquedaMapa } from '../../data/catalogos';
import { enlaceMapaHospedaje, nochesEntre, validarFechas } from '../../lib/hospedajes';
import { fechaCorta, fechaEtiqueta } from '../../lib/format';
import type { CiudadPrincipalId, Hospedaje } from '../../types/trip';

interface Props {
  hospedajes: Hospedaje[];
  onAgregar: (h: Omit<Hospedaje, 'id'>) => void;
  onEliminar: (id: string) => void;
}

/** Hospedaje: alta con fechas, noches automáticas, ubicación de Google Maps y notas de check-in. */
export function HospedajeScreen({ hospedajes, onAgregar, onEliminar }: Props) {
  const [nombre, setNombre] = useState('');
  const [ciudad, setCiudad] = useState<CiudadPrincipalId>('tokio');
  const [entrada, setEntrada] = useState('');
  const [salida, setSalida] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [notas, setNotas] = useState('');
  const [error, setError] = useState('');

  const noches = nochesEntre(entrada, salida);
  const totalNoches = hospedajes.reduce((s, h) => s + nochesEntre(h.entrada, h.salida), 0);
  const ordenados = [...hospedajes].sort((a, b) => a.entrada.localeCompare(b.entrada));

  function guardar() {
    if (!nombre.trim()) {
      setError('Escribe el nombre del hospedaje.');
      return;
    }
    const errorFechas = validarFechas(entrada, salida);
    if (errorFechas) {
      setError(errorFechas);
      return;
    }
    onAgregar({
      ciudad,
      nombre: nombre.trim(),
      entrada,
      salida,
      ubicacion: ubicacion.trim(),
      notas: notas.trim(),
    });
    setNombre('');
    setEntrada('');
    setSalida('');
    setUbicacion('');
    setNotas('');
    setError('');
  }

  return (
    <div>
      <PageHeader
        titulo="Hospedaje"
        subtitulo={
          hospedajes.length
            ? `${hospedajes.length} ${hospedajes.length === 1 ? 'lugar' : 'lugares'} · ${totalNoches} noches`
            : 'Agrega tus hospedajes con fechas y ubicación'
        }
      />

      <div className="space-y-6 px-5 pb-8">
        {/* Alta de hospedaje */}
        <Tarjeta className="solo-editor space-y-4">
          <Etiqueta>Nuevo hospedaje</Etiqueta>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Nombre del hospedaje</span>
            <input
              className={campo}
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                setError('');
              }}
              placeholder="Ej. Hotel Gracery Shinjuku"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Ciudad</span>
            <select className={campo} value={ciudad} onChange={(e) => setCiudad(e.target.value as CiudadPrincipalId)}>
              {CIUDADES_PRINCIPALES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Fecha de entrada</span>
              <input
                type="date"
                className={campo}
                value={entrada}
                onChange={(e) => {
                  setEntrada(e.target.value);
                  setError('');
                }}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Fecha de salida</span>
              <input
                type="date"
                className={campo}
                value={salida}
                onChange={(e) => {
                  setSalida(e.target.value);
                  setError('');
                }}
              />
            </label>
          </div>

          <div className="rounded-xl bg-superficie px-4 py-3">
            <p className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">
              {noches > 0 ? `${noches} ${noches === 1 ? 'noche' : 'noches'}` : 'Elige las fechas para ver las noches'}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Ubicación</span>
              <input
                className={campo}
                value={ubicacion}
                onChange={(e) => setUbicacion(e.target.value)}
                placeholder="Pega aquí el enlace o la dirección de Google Maps"
              />
            </label>
            <a
              href={urlBusquedaMapa(nombre.trim() ? `${nombre.trim()}, ${nombreCiudad(ciudad)}` : nombreCiudad(ciudad))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo underline"
            >
              <MapPin size={16} aria-hidden="true" /> Buscar en Google Maps
            </a>
            <p className="text-xs text-tinta2">
              Busca el hospedaje en Google Maps, copia su enlace y pégalo en el campo de ubicación.
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Notas (opcional)</span>
            <input
              className={campo}
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej. Habitación doble con desayuno"
            />
          </label>

          {error && <p className="text-sm font-semibold text-acento">{error}</p>}

          <Button bloque icono={<Plus size={18} />} onClick={guardar}>
            Guardar hospedaje
          </Button>
        </Tarjeta>

        {/* Lista de hospedajes */}
        <section className="space-y-3">
          <Etiqueta>Hospedajes del viaje</Etiqueta>

          {ordenados.length === 0 && (
            <p className="rounded-2xl border border-dashed border-borde bg-tarjeta p-4 text-sm text-tinta2">
              Aún no hay hospedajes. Agrega el primero con el formulario de arriba.
            </p>
          )}

          {ordenados.map((h) => {
            const n = nochesEntre(h.entrada, h.salida);
            return (
              <Tarjeta key={h.id} className="space-y-3" >
                <div className="flex items-start justify-between gap-3" style={{ borderLeft: `3px solid ${colorCiudad(h.ciudad)}`, paddingLeft: 12 }}>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">{nombreCiudad(h.ciudad)}</p>
                    <h3 className="mt-1 text-lg text-indigo">{h.nombre}</h3>
                    <p className="mt-1 text-sm text-tinta2">
                      {n} {n === 1 ? 'noche' : 'noches'} · {fechaCorta(h.entrada)} → {fechaCorta(h.salida)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEliminar(h.id)}
                    aria-label={`Eliminar ${h.nombre}`}
                    className="solo-editor shrink-0 text-tinta2 hover:text-acento"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl bg-superficie px-3 py-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-tinta2">Entrada</p>
                    <p className="text-sm font-semibold text-tinta">{fechaEtiqueta(h.entrada)}</p>
                  </div>
                  <ArrowRight size={16} className="text-acento" aria-hidden="true" />
                  <div className="text-right">
                    <p className="text-[11px] font-semibold uppercase text-tinta2">Salida</p>
                    <p className="text-sm font-semibold text-tinta">{fechaEtiqueta(h.salida)}</p>
                  </div>
                </div>

                {h.ubicacion && <p className="break-all text-sm text-tinta2">{h.ubicacion.startsWith('http') ? 'Ubicación guardada en Google Maps' : h.ubicacion}</p>}
                {h.notas && <p className="text-sm text-tinta2">{h.notas}</p>}

                <a
                  href={enlaceMapaHospedaje(h, nombreCiudad(h.ciudad))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo py-3 text-sm font-semibold text-indigo-texto hover:brightness-110"
                >
                  <ExternalLink size={16} aria-hidden="true" /> Abrir en Google Maps
                </a>
              </Tarjeta>
            );
          })}
        </section>

        {/* Recomendaciones de Ikigai: nota adicional */}
        <section className="space-y-3">
          <Etiqueta>Recomendaciones de Ikigai</Etiqueta>
          <Tarjeta className="space-y-3">
            <p className="text-base font-bold text-indigo">🍙 Nota adicional</p>
            <p className="text-sm text-tinta">Es importante contemplar que:</p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-tinta">
              <li>El check-in en hospedajes japoneses normalmente es a partir de las 3 p. m.</li>
              <li>El check-out es a partir de las 11 a. m.</li>
              <li>
                Dependiendo de si es Airbnb u hotel, en algunos no hay resguardo de maletas antes del check-in ni después del
                check-out.
              </li>
              <li>En ciertas ocasiones deberán contemplar <em>coin lockers</em> en las estaciones para el resguardo de maletas.</li>
              <li>
                La gran mayoría de los hospedajes tipo Airbnb no son aptos para el servicio <em>takkyūbin</em>.
              </li>
            </ul>
          </Tarjeta>
        </section>
      </div>
    </div>
  );
}

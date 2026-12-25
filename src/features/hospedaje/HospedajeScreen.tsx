import { ArrowRight, MapPin, Monitor } from 'lucide-react';
import { PageHeader } from '../../components/ui/Typography';
import type { Alojamiento, Viaje } from '../../types/trip';
import { fechaCorta, fechaEtiqueta } from '../../lib/format';
import { colorCiudad, nombreCiudad } from '../../data/catalogos';

interface Props {
  viaje: Viaje;
}

const mapa = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Número de noches entre la entrada y la salida. */
function noches(a: Alojamiento): number {
  return Math.round((Date.parse(`${a.salida}T00:00:00`) - Date.parse(`${a.entrada}T00:00:00`)) / 86400000);
}

/** Hospedaje: alojamientos del viaje con fechas, dirección y mapa. */
export function HospedajeScreen({ viaje }: Props) {
  const total = viaje.alojamientos.reduce((n, a) => n + noches(a), 0);
  const ciudades = [...new Set(viaje.alojamientos.map((a) => nombreCiudad(a.ciudad)))].join(', ');

  return (
    <div>
      <PageHeader
        titulo="Hospedaje"
        subtitulo={`${viaje.alojamientos.length} lugares · ${total} noches · ${ciudades}`}
      />

      <ul className="space-y-4 px-5 pb-8">
        {viaje.alojamientos.map((a) => {
          const color = colorCiudad(a.ciudad);
          const n = noches(a);
          return (
            <li key={a.id} className="tarjeta-sombra overflow-hidden rounded-2xl border border-borde bg-tarjeta">
              {/* Cabecera */}
              <div
                className="flex items-start justify-between gap-3 border-b border-borde p-4"
                style={{ borderLeft: `3px solid ${color}` }}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">
                    {nombreCiudad(a.ciudad)}
                  </p>
                  <h2 className="mt-1 text-lg text-indigo">{a.nombre}</h2>
                  <p className="mt-1 text-sm text-tinta2">
                    {n} {n === 1 ? 'noche' : 'noches'} · {fechaCorta(a.entrada)} → {fechaCorta(a.salida)}
                  </p>
                </div>
                {a.reservado && (
                  <span className="shrink-0 rounded border border-ok px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ok">
                    Reservado
                  </span>
                )}
              </div>

              {/* Entrada y salida */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-borde px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-tinta2">Entrada</p>
                  <p className="font-semibold text-tinta">{fechaEtiqueta(a.entrada)}</p>
                </div>
                <ArrowRight size={18} className="text-acento" aria-hidden="true" />
                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase text-tinta2">Salida</p>
                  <p className="font-semibold text-tinta">{fechaEtiqueta(a.salida)}</p>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-tinta2">Dirección</p>
                  <p className="mt-1 text-sm text-tinta">{a.direccion}</p>
                </div>

                {a.direccionJp && (
                  <div className="flex items-center gap-2">
                    <p className="jp flex-1 rounded-lg bg-superficie px-3 py-2 text-base text-tinta">{a.direccionJp}</p>
                    <button
                      type="button"
                      disabled
                      title="Próximamente"
                      className="flex items-center gap-1 rounded-lg border border-borde px-3 py-2 text-sm font-semibold text-tinta2"
                    >
                      <Monitor size={16} aria-hidden="true" /> Mostrar
                    </button>
                  </div>
                )}

                <p className="text-sm text-tinta2">{a.detalle}</p>

                <a
                  href={mapa(`${a.nombre}, ${a.direccion}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo py-3 text-sm font-semibold text-indigo-texto hover:brightness-110"
                >
                  <MapPin size={16} aria-hidden="true" /> Abrir la dirección en Maps
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

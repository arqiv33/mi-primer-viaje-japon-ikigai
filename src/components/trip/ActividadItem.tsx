import { AlertTriangle, BedDouble, Check, MapPin, Pencil, StickyNote, Trash2, TrainFront, Utensils, CalendarCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Actividad, TipoActividad } from '../../types/trip';
import { nombreMedio, nombreTipo } from '../../lib/actividades';
import { colorActividad } from '../../data/catalogos';
import { lineaPorId } from '../../lib/catalogo';
import { enlaceMapsEnNota, quitarEnlaceMaps } from '../../lib/mapas';
import { yenes } from '../../lib/format';
import { MapaPreview } from './MapaPreview';

const ICONOS: Record<TipoActividad, LucideIcon> = {
  importante: AlertTriangle,
  transporte: TrainFront,
  hospedaje: BedDouble,
  alimentacion: Utensils,
  reserva: CalendarCheck,
  interes: MapPin,
  caminata: MapPin,
  libre: StickyNote,
};

/** Persona caminando, en trazo. Toma el color del texto. */
function IconoCaminata({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="13" cy="4" r="2" />
      <path d="M12 8l-2 6" />
      <path d="M11 9l-3 2" />
      <path d="M11 9l4 1" />
      <path d="M10 14l-3 5" />
      <path d="M10 14l3 3-1 4" />
    </svg>
  );
}

interface Props {
  actividad: Actividad;
  hecha: boolean;
  onAlternar: () => void;
  onEliminar: () => void;
  onEditar: () => void;
}

/** Una actividad del día. El color identifica su tipo; si la nota trae un enlace de Google Maps, se muestra el mapa. */
export function ActividadItem({ actividad, hecha, onAlternar, onEliminar, onEditar }: Props) {
  const Icono = ICONOS[actividad.tipo];
  const color = colorActividad(actividad);
  const linea = lineaPorId(actividad.lineaId);
  const enlaceMapa = enlaceMapsEnNota(actividad.nota);
  const notaTexto = enlaceMapa ? quitarEnlaceMaps(actividad.nota) : actividad.nota;

  return (
    <li
      className={`tarjeta-sombra flex gap-3 rounded-2xl border border-borde bg-tarjeta p-4 transition ${hecha ? 'opacity-60' : ''}`}
      style={{ borderLeft: `6px solid ${color.fondo}` }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: color.fondo, color: color.texto }}>
        {actividad.tipo === 'caminata' ? <IconoCaminata size={18} /> : <Icono size={18} aria-hidden="true" />}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-tinta2">
          {nombreTipo(actividad.tipo)}
          {actividad.hora ? ` · ${actividad.hora}` : ''}
        </p>
        <h3 className={`mt-0.5 text-base text-tinta ${hecha ? 'line-through' : ''}`}>{actividad.titulo}</h3>

        {actividad.tipo === 'transporte' && (
          <div className="mt-1 space-y-1 text-sm text-tinta2">
            <p>
              {actividad.medio ? nombreMedio(actividad.medio) : 'Transporte'}
              {actividad.conReserva ? ' · con reserva' : ''}
              {actividad.costoYen ? (
                <>
                  {' · '}
                  <span className="font-semibold text-indigo [font-variant-numeric:tabular-nums]">≈ {yenes(actividad.costoYen)}</span>
                </>
              ) : null}
            </p>
            {linea && (
              <p className="flex items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: linea.color }} aria-hidden="true" />
                {linea.clave} · {linea.nombre}
              </p>
            )}
          </div>
        )}

        {notaTexto && <p className="mt-2 rounded-lg bg-superficie px-3 py-2 text-sm text-tinta2">{notaTexto}</p>}
        {enlaceMapa && (
          <div className="mt-2">
            <MapaPreview url={enlaceMapa} />
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col items-center gap-2">
        <button
          type="button"
          onClick={onAlternar}
          aria-pressed={hecha}
          aria-label={hecha ? `Desmarcar ${actividad.titulo}` : `Marcar ${actividad.titulo} como hecha`}
          data-editable
          className="flex h-7 w-7 items-center justify-center rounded-full border-2 transition"
          style={{ borderColor: hecha ? 'var(--ok)' : 'var(--tinta2)', background: hecha ? 'var(--ok)' : 'transparent' }}
        >
          {hecha && <Check size={16} strokeWidth={3} color="#FFFFFF" aria-hidden="true" />}
        </button>
        <button type="button" onClick={onEditar} aria-label={`Editar ${actividad.titulo}`} className="solo-editor text-tinta2 hover:text-indigo">
          <Pencil size={16} aria-hidden="true" />
        </button>
        <button type="button" onClick={onEliminar} aria-label={`Eliminar ${actividad.titulo}`} className="solo-editor text-tinta2 hover:text-acento">
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

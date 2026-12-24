import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { AEROPUERTOS } from '../../data/catalogos';
import type { Ficha, TramoVuelo } from '../../types/trip';
import { campo } from './controles';

type Vuelo = Ficha['vuelo'];

interface Props {
  vuelo: Vuelo;
  onCambiar: (v: Vuelo) => void;
}

/** Un bloque de llegada o de salida: fecha, hora y aeropuerto. */
function Tramo({
  titulo,
  tramo,
  onChange,
}: {
  titulo: string;
  tramo: TramoVuelo;
  onChange: (t: TramoVuelo) => void;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-borde bg-superficie p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo">{titulo}</p>

      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Fecha</span>
          <input type="date" className={campo} value={tramo.fecha} onChange={(e) => onChange({ ...tramo, fecha: e.target.value })} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Hora</span>
          <input
            type="time"
            className={`${campo} [font-variant-numeric:tabular-nums]`}
            value={tramo.hora}
            onChange={(e) => onChange({ ...tramo, hora: e.target.value })}
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-tinta">Aeropuerto</span>
        <select className={campo} value={tramo.aeropuerto} onChange={(e) => onChange({ ...tramo, aeropuerto: e.target.value })}>
          <option value="">Selecciona un aeropuerto</option>
          {AEROPUERTOS.map((a) => (
            <option key={a.codigo} value={a.codigo}>
              {a.nombre} ({a.codigo})
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

/** Itinerario de vuelo: llegada y salida con fecha, hora y aeropuerto. */
export function SeccionVuelo({ vuelo, onCambiar }: Props) {
  return (
    <Tarjeta className="space-y-4">
      <Etiqueta>Itinerario de vuelo</Etiqueta>
      <Tramo
        titulo="Llegada"
        tramo={vuelo.llegada}
        onChange={(llegada) => onCambiar({ ...vuelo, llegada })}
      />
      <Tramo
        titulo="Salida"
        tramo={vuelo.salida}
        onChange={(salida) => onCambiar({ ...vuelo, salida })}
      />
    </Tarjeta>
  );
}

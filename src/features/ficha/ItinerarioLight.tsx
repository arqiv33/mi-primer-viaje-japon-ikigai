import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { campo } from './controles';
import { CIUDADES_PRINCIPALES, MEDIOS_CAMBIO, nombreCiudad } from '../../data/catalogos';
import { nochesEntre } from '../../lib/hospedajes';
import { nuevoId } from '../../lib/actividades';
import { resumenLight, ciudadDeLight } from '../../lib/light';
import { construirDias } from '../../lib/calendario';
import { fechaCorta } from '../../lib/format';
import type { CiudadPrincipalId, Ficha, MedioCambio, MovimientoCiudad, TramoLight } from '../../types/trip';
import { CalendarioViaje } from '../calendario/CalendarioViaje';

interface Props {
  ficha: Ficha;
  onCambiar: (cambios: Partial<Ficha>) => void;
}

interface Formulario {
  tipo: 'cambio' | 'excursion';
  fecha: string;
  destino: CiudadPrincipalId | '';
  transporte: MedioCambio;
}

/** Medios permitidos: el cambio de ciudad admite vuelo; la excursión no. */
const mediosPara = (tipo: 'cambio' | 'excursion') => MEDIOS_CAMBIO.filter((m) => tipo === 'cambio' || !m.soloCambio);

/** ITINERARIO LIGHT: calendario, excursiones, cambios de ciudad y noches por ciudad. */
export function ItinerarioLight({ ficha, onCambiar }: Props) {
  const [diaFecha, setDiaFecha] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<Formulario | null>(null);
  const [error, setError] = useState('');

  const tramos = ficha.itinerarioLight;
  const movimientos = ficha.movimientos ?? [];
  const dias = construirDias(ficha);
  const nochesEstadia = nochesEntre(ficha.vuelo.llegada.fecha, ficha.vuelo.salida.fecha);
  const resumen = resumenLight(tramos);
  const coincide = nochesEstadia > 0 && resumen.total === nochesEstadia;
  const diaElegido = dias.find((d) => d.fecha === diaFecha) ?? null;

  function setTramos(t: TramoLight[]) {
    onCambiar({ itinerarioLight: t });
  }

  function agregarCiudad() {
    const ultima = tramos[tramos.length - 1];
    setTramos([...tramos, { id: nuevoId(), ciudad: 'tokio', entrada: ultima?.salida ?? '', salida: '' }]);
  }

  function cambiarCiudad(id: string, cambio: Partial<TramoLight>) {
    setTramos(tramos.map((t) => (t.id === id ? { ...t, ...cambio } : t)));
  }

  function eliminarCiudad(id: string) {
    setTramos(tramos.filter((t) => t.id !== id));
  }

  function abrirFormulario(tipo: 'cambio' | 'excursion') {
    setError('');
    setFormulario({ tipo, fecha: diaElegido?.fecha ?? '', destino: '', transporte: 'shinkansen' });
  }

  function guardarMovimiento() {
    if (!formulario) return;
    if (!formulario.fecha || !dias.some((d) => d.fecha === formulario.fecha)) {
      setError('Elige una fecha dentro de tu viaje.');
      return;
    }
    const dia = dias.find((d) => d.fecha === formulario.fecha);
    if (formulario.tipo === 'excursion') {
      if (!formulario.destino) {
        setError('Elige la ciudad de la excursión.');
        return;
      }
      if (formulario.destino === dia?.ciudad) {
        setError('La excursión debe ir a una ciudad distinta a la de la noche.');
        return;
      }
    }
    const nuevo: MovimientoCiudad = {
      id: nuevoId(),
      tipo: formulario.tipo,
      fecha: formulario.fecha,
      transporte: formulario.transporte,
      ...(formulario.tipo === 'excursion' && formulario.destino ? { destino: formulario.destino } : {}),
    };
    // Un solo movimiento por día: el nuevo reemplaza al anterior.
    onCambiar({ movimientos: [...movimientos.filter((m) => m.fecha !== formulario.fecha), nuevo] });
    setFormulario(null);
    setError('');
  }

  function eliminarMovimiento(id: string) {
    onCambiar({ movimientos: movimientos.filter((m) => m.id !== id) });
  }

  const ciudadBaseForm = formulario ? ciudadDeLight(formulario.fecha, tramos) : undefined;

  return (
    <Tarjeta className="space-y-5">
      <Etiqueta>ITINERARIO LIGHT</Etiqueta>
      <p className="text-sm text-tinta2">
        Indica en qué ciudad duermes cada noche. El calendario se llena solo. Toca un día para agregar una excursión o un cambio de ciudad.
      </p>

      {/* Calendario */}
      <CalendarioViaje dias={dias} compacto seleccionado={diaFecha} onElegir={(f) => setDiaFecha(f === diaFecha ? null : f)} />

      {/* Día elegido */}
      {diaElegido && (
        <div className="space-y-3 rounded-xl bg-superficie p-4">
          <p className="text-sm font-bold text-indigo">
            Día {diaElegido.numero} · {fechaCorta(diaElegido.fecha)} · {diaElegido.etiqueta}
          </p>
          <p className="text-sm text-tinta2">
            {diaElegido.movimiento
              ? `${diaElegido.movimiento.tipo === 'cambio' ? 'Cambio de ciudad' : `Excursión a ${nombreCiudad(diaElegido.movimiento.destino ?? 'tokio')}`} en ${MEDIOS_CAMBIO.find((m) => m.id === diaElegido.movimiento?.transporte)?.nombre ?? ''}.`
              : 'Sin cambio de ciudad ni excursión este día.'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button variante="secundario" onClick={() => abrirFormulario('excursion')}>
              AÑADIR EXCURSIÓN
            </Button>
            <Button variante="indigo" onClick={() => abrirFormulario('cambio')}>
              CAMBIO DE CIUDAD
            </Button>
          </div>
        </div>
      )}

      {/* Formulario de cambio o excursión */}
      {formulario && (
        <div className="space-y-4 rounded-xl border border-indigo/30 bg-superficie p-4">
          <p className="text-sm font-bold text-indigo">{formulario.tipo === 'cambio' ? 'Cambio de ciudad' : 'Excursión'}</p>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Fecha</span>
            <input type="date" className={campo} value={formulario.fecha} onChange={(e) => setFormulario({ ...formulario, fecha: e.target.value })} />
          </label>

          {formulario.tipo === 'excursion' && (
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Ciudad de la excursión</span>
              <select className={campo} value={formulario.destino} onChange={(e) => setFormulario({ ...formulario, destino: e.target.value as CiudadPrincipalId })}>
                <option value="">Elige una ciudad</option>
                {CIUDADES_PRINCIPALES.filter((c) => c.id !== ciudadBaseForm).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Transporte</span>
            <select className={campo} value={formulario.transporte} onChange={(e) => setFormulario({ ...formulario, transporte: e.target.value as MedioCambio })}>
              {mediosPara(formulario.tipo).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nombre}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="text-sm font-semibold text-acento">{error}</p>}

          <div className="grid grid-cols-2 gap-2">
            <Button variante="secundario" onClick={() => setFormulario(null)}>
              Cancelar
            </Button>
            <Button onClick={guardarMovimiento}>Guardar</Button>
          </div>
        </div>
      )}

      {/* Movimientos registrados */}
      {movimientos.length > 0 && (
        <ul className="divide-y divide-borde rounded-xl border border-borde">
          {[...movimientos]
            .sort((a, b) => a.fecha.localeCompare(b.fecha))
            .map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-tinta">
                    {m.tipo === 'cambio' ? 'Cambio de ciudad' : `Excursión a ${nombreCiudad(m.destino ?? 'tokio')}`}
                  </p>
                  <p className="text-xs text-tinta2">
                    {fechaCorta(m.fecha)} · {MEDIOS_CAMBIO.find((x) => x.id === m.transporte)?.nombre}
                  </p>
                </div>
                <button type="button" onClick={() => eliminarMovimiento(m.id)} aria-label={`Eliminar movimiento del ${fechaCorta(m.fecha)}`} className="text-tinta2 hover:text-acento">
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
        </ul>
      )}

      {/* Ciudades y noches */}
      <div className="space-y-4">
        <Etiqueta>Ciudades y noches</Etiqueta>
        {tramos.length === 0 && (
          <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">Aún no hay ciudades. Agrega la primera con AÑADIR CIUDAD.</p>
        )}

        <ul className="space-y-4">
          {tramos.map((t) => {
            const noches = nochesEntre(t.entrada, t.salida);
            return (
              <li key={t.id} className="space-y-3 rounded-xl border border-borde bg-superficie p-4">
                <div className="flex items-start justify-between gap-3">
                  <label className="block flex-1 space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">Ciudad</span>
                    <select className={campo} value={t.ciudad} onChange={(e) => cambiarCiudad(t.id, { ciudad: e.target.value as CiudadPrincipalId })}>
                      {CIUDADES_PRINCIPALES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nombre}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button type="button" onClick={() => eliminarCiudad(t.id)} aria-label={`Eliminar ${nombreCiudad(t.ciudad)}`} className="mt-7 text-tinta2 hover:text-acento">
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">Entrada</span>
                    <input type="date" className={campo} value={t.entrada} onChange={(e) => cambiarCiudad(t.id, { entrada: e.target.value })} />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">Salida</span>
                    <input type="date" className={campo} value={t.salida} onChange={(e) => cambiarCiudad(t.id, { salida: e.target.value })} />
                  </label>
                </div>

                <p className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">
                  {noches > 0 ? `${noches} ${noches === 1 ? 'noche' : 'noches'} en ${nombreCiudad(t.ciudad)}` : 'Elige las fechas para ver las noches'}
                </p>
              </li>
            );
          })}
        </ul>

        {tramos.length > 0 && (
          <div className="rounded-xl bg-tarjeta px-4 py-3 text-sm">
            <p className="text-tinta">
              Noches del itinerario ligero: <span className="font-bold text-indigo [font-variant-numeric:tabular-nums]">{resumen.total}</span>
            </p>
            {nochesEstadia > 0 && !coincide && (
              <p className="mt-1 font-semibold text-acento">
                Tu estadía es de {nochesEstadia} {nochesEstadia === 1 ? 'noche' : 'noches'}. Revisa las fechas para que coincidan.
              </p>
            )}
          </div>
        )}

        <Button bloque variante="indigo" icono={<Plus size={18} />} onClick={agregarCiudad}>
          AÑADIR CIUDAD
        </Button>
      </div>
    </Tarjeta>
  );
}

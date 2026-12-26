import { useState } from 'react';
import { Chip } from '../ficha/controles';
import { campo } from '../ficha/controles';
import { ATRACCIONES, MEDIOS_TRANSPORTE, TIPOS_ACTIVIDAD, etiquetaAtraccion } from '../../data/catalogos';
import type { Actividad, Hospedaje, DiaViaje, Ficha, MedioTransporte, TipoActividad } from '../../types/trip';
import { Button } from '../../components/ui/Button';

interface Props {
  dia: DiaViaje;
  ficha: Ficha;
  hospedajes: Hospedaje[];
  onGuardar: (a: Omit<Actividad, 'id'>) => void;
  onCancelar: () => void;
}

const ETIQUETA_TITULO: Record<TipoActividad, string> = {
  interes: 'Nombre de la actividad',
  transporte: 'Trayecto',
  hospedaje: 'Nombre del hospedaje',
  alimentacion: 'Nombre del restaurante o comida',
  reserva: 'Nombre de la actividad bajo reserva',
  importante: 'Describe la actividad importante',
  libre: 'Escribe libremente',
};

/** Formulario para agregar una actividad al día: primero se elige el tipo y luego se llenan sus datos. */
export function AgregarActividad({ dia, ficha, hospedajes, onGuardar, onCancelar }: Props) {
  const [tipo, setTipo] = useState<TipoActividad>('interes');
  const [titulo, setTitulo] = useState('');
  const [hora, setHora] = useState('');
  const [nota, setNota] = useState('');
  const [medio, setMedio] = useState<MedioTransporte>('metro');
  const [costo, setCosto] = useState('');
  const [conReserva, setConReserva] = useState(false);
  const [error, setError] = useState('');

  // Sugerencias según la ciudad del día y lo que eligió la persona en la Ficha.
  const sugerenciasInteres = ATRACCIONES.filter((a) => a.ciudad === dia.ciudad && ficha.atracciones.includes(a.id)).map(
    etiquetaAtraccion,
  );
  const sugerenciasHospedaje = hospedajes.filter((a) => a.ciudad === dia.ciudad).map((a) => a.nombre);
  const listaId = `sugerencias-${dia.fecha}-${tipo}`;
  const sugerencias = tipo === 'interes' ? sugerenciasInteres : tipo === 'hospedaje' ? sugerenciasHospedaje : [];

  function guardar() {
    const texto = titulo.trim();
    if (!texto) {
      setError(tipo === 'libre' ? 'Escribe el texto de la nota.' : 'Escribe el nombre de la actividad.');
      return;
    }
    const base = { tipo, titulo: texto, hora, nota: nota.trim() };
    onGuardar(tipo === 'transporte' ? { ...base, medio, costoYen: Number(costo) || 0, conReserva } : base);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-indigo/30 bg-superficie p-4">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-tinta">Tipo de actividad</p>
        <div className="flex flex-wrap gap-2">
          {TIPOS_ACTIVIDAD.map((t) => (
            <Chip
              key={t.id}
              activo={tipo === t.id}
              onClick={() => {
                setTipo(t.id);
                setError('');
              }}
            >
              {t.nombre}
            </Chip>
          ))}
        </div>
      </div>

      {tipo === 'transporte' && (
        <label className="flex items-center gap-3 rounded-xl bg-tarjeta px-4 py-3 text-sm font-semibold text-tinta">
          <input type="checkbox" className="h-4 w-4 accent-indigo" checked={conReserva} onChange={(e) => setConReserva(e.target.checked)} />
          Transporte con reserva
        </label>
      )}

      {tipo === 'transporte' && (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Medio de transporte</span>
          <select className={campo} value={medio} onChange={(e) => setMedio(e.target.value as MedioTransporte)}>
            {MEDIOS_TRANSPORTE.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-tinta">{ETIQUETA_TITULO[tipo]}</span>
        {tipo === 'libre' ? (
          <textarea
            rows={4}
            className={`${campo} resize-y`}
            value={titulo}
            onChange={(e) => {
              setTitulo(e.target.value);
              setError('');
            }}
            placeholder="Lo que quieras recordar: ideas, reservas, pendientes…"
          />
        ) : (
          <>
            <input
              className={campo}
              list={sugerencias.length ? listaId : undefined}
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                setError('');
              }}
              placeholder={tipo === 'transporte' ? 'Ej. Shinjuku → Asakusa' : 'Escribe o elige una sugerencia'}
            />
            {sugerencias.length > 0 && (
              <datalist id={listaId}>
                {sugerencias.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            )}
          </>
        )}
      </label>

      {tipo !== 'libre' && (
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Hora (opcional)</span>
            <input
              type="time"
              className={`${campo} [font-variant-numeric:tabular-nums]`}
              value={hora}
              onChange={(e) => setHora(e.target.value)}
            />
          </label>
          {tipo === 'transporte' && (
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Costo aprox. (¥)</span>
              <input
                inputMode="numeric"
                className={`${campo} [font-variant-numeric:tabular-nums]`}
                value={costo}
                onChange={(e) => setCosto(e.target.value.replace(/\D/g, '').slice(0, 7))}
                placeholder="Ej. 1200"
              />
            </label>
          )}
        </div>
      )}

      {tipo !== 'libre' && (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">Nota (opcional)</span>
          <input className={campo} value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Reserva, consejo, detalle…" />
        </label>
      )}

      {error && <p className="text-sm font-semibold text-acento">{error}</p>}

      <div className="grid grid-cols-2 gap-2">
        <Button variante="secundario" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button onClick={guardar}>Guardar actividad</Button>
      </div>
    </div>
  );
}

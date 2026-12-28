import { useState } from 'react';
import { Chip, campo } from '../ficha/controles';
import { Button } from '../../components/ui/Button';
import { ATRACCIONES, MEDIOS_TRANSPORTE, TIPOS_ACTIVIDAD, etiquetaAtraccion, nombreCiudad } from '../../data/catalogos';
import { estacionDesdeValor, etiquetaInstancia, instanciasDeMedio, lineaPorId, nombresDeLinea, valorDeEstacion, valorEstacion } from '../../lib/catalogo';
import type { Actividad, DiaViaje, EstacionElegida, Ficha, Hospedaje, MedioTransporte, TipoActividad } from '../../types/trip';

interface Props {
  dia: DiaViaje;
  ficha: Ficha;
  hospedajes: Hospedaje[];
  /** Actividad que se edita. Si no existe, el formulario es para una nueva. */
  inicial?: Actividad;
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
  caminata: 'Destino de la caminata',
  libre: 'Escribe libremente',
};

/** Formulario para agregar o editar una actividad. En transporte, la ruta y las estaciones salen de los catálogos. */
export function AgregarActividad({ dia, ficha, hospedajes, inicial, onGuardar, onCancelar }: Props) {
  const [tipo, setTipo] = useState<TipoActividad>(inicial?.tipo ?? 'interes');
  const [titulo, setTitulo] = useState(inicial?.titulo ?? '');
  const [hora, setHora] = useState(inicial?.hora ?? '');
  const [nota, setNota] = useState(inicial?.nota ?? '');
  const [medio, setMedio] = useState<MedioTransporte>(inicial?.medio ?? 'metro');
  const [costo, setCosto] = useState(inicial?.costoYen ? String(inicial.costoYen) : '');
  const [conReserva, setConReserva] = useState(Boolean(inicial?.conReserva));
  const [nombreLinea, setNombreLinea] = useState(inicial ? (lineaPorId(inicial.lineaId)?.nombre ?? '') : '');
  const [salidaValor, setSalidaValor] = useState(valorDeEstacion(inicial?.salida));
  const [destinoValor, setDestinoValor] = useState(valorDeEstacion(inicial?.destino));
  const [salidaTexto, setSalidaTexto] = useState(inicial?.salida && !inicial.salida.lineaId ? inicial.salida.nombre : '');
  const [destinoTexto, setDestinoTexto] = useState(inicial?.destino && !inicial.destino.lineaId ? inicial.destino.nombre : '');
  const [error, setError] = useState('');

  const ciudad = dia.ciudad;
  const ciudades = dia.cambio && dia.cambio.inicial !== dia.cambio.final ? [dia.cambio.inicial, dia.cambio.final] : [ciudad];
  const esTransporte = tipo === 'transporte';
  const instancias = esTransporte ? instanciasDeMedio(medio, ciudades) : [];
  const hayCatalogo = instancias.length > 0;
  const rutas = nombresDeLinea(instancias);
  const instanciasFiltradas = nombreLinea ? instancias.filter((l) => l.nombre === nombreLinea) : instancias;
  const conCiudad = medio === 'shinkansen' || ciudades.length > 1;
  const etiquetaRuta = medio === 'shinkansen' ? 'Ruta de Shinkansen' : 'Línea';
  const rutaElegida = rutas.find((r) => r.nombre === nombreLinea);

  // Sugerencias para puntos de interés y hospedajes de la ciudad del día.
  const sugerenciasInteres = ATRACCIONES.filter((a) => a.ciudad === ciudad && ficha.atracciones.includes(a.id)).map(etiquetaAtraccion);
  const sugerenciasHospedaje = hospedajes.filter((h) => h.ciudad === ciudad).map((h) => h.nombre);
  const listaId = `sugerencias-${dia.fecha}-${tipo}`;
  const sugerencias = tipo === 'interes' ? sugerenciasInteres : tipo === 'hospedaje' ? sugerenciasHospedaje : [];

  function cambiarMedio(m: MedioTransporte) {
    setMedio(m);
    setNombreLinea('');
    setSalidaValor('');
    setDestinoValor('');
    setError('');
  }

  function cambiarRuta(nombre: string) {
    setNombreLinea(nombre);
    setSalidaValor('');
    setDestinoValor('');
    setError('');
  }

  function guardar() {
    if (esTransporte) {
      const salida: EstacionElegida | undefined = hayCatalogo
        ? estacionDesdeValor(salidaValor)
        : salidaTexto.trim() ? { lineaId: '', clave: '', nombre: salidaTexto.trim() } : undefined;
      const destino: EstacionElegida | undefined = hayCatalogo
        ? estacionDesdeValor(destinoValor)
        : destinoTexto.trim() ? { lineaId: '', clave: '', nombre: destinoTexto.trim() } : undefined;
      if (!salida || !destino) {
        setError('Elige la estación de salida y la de destino.');
        return;
      }
      onGuardar({
        tipo,
        titulo: `${salida.nombre} → ${destino.nombre}`,
        hora,
        nota: nota.trim(),
        medio,
        costoYen: Number(costo) || 0,
        conReserva,
        lineaId: salida.lineaId || instanciasFiltradas[0]?.id || undefined,
        salida,
        destino,
      });
      return;
    }
    const texto = titulo.trim();
    if (!texto) {
      setError(tipo === 'libre' ? 'Escribe el texto de la nota.' : 'Escribe el nombre de la actividad.');
      return;
    }
    onGuardar({ tipo, titulo: texto, hora, nota: nota.trim() });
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

      {esTransporte && (
        <>
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Medio de transporte</span>
            <select className={campo} value={medio} onChange={(e) => cambiarMedio(e.target.value as MedioTransporte)}>
              {MEDIOS_TRANSPORTE.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nombre}
                </option>
              ))}
            </select>
          </label>

          {hayCatalogo ? (
            <>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-tinta">
                  {etiquetaRuta}
                  {!conCiudad && ` · ${nombreCiudad(ciudad)}`}
                </span>
                <div className="flex items-center gap-2">
                  {rutaElegida && <span className="h-5 w-5 shrink-0 rounded" style={{ background: rutaElegida.color }} aria-hidden="true" />}
                  <select className={campo} value={nombreLinea} onChange={(e) => cambiarRuta(e.target.value)}>
                    <option value="">Todas las {medio === 'shinkansen' ? 'rutas' : 'líneas'}</option>
                    {rutas.map((r) => (
                      <option key={r.nombre} value={r.nombre}>
                        {r.clave} · {r.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              {(['salida', 'destino'] as const).map((c) => {
                const valor = c === 'salida' ? salidaValor : destinoValor;
                const setValor = c === 'salida' ? setSalidaValor : setDestinoValor;
                return (
                  <label key={c} className="block space-y-1.5">
                    <span className="text-sm font-semibold text-tinta">{c === 'salida' ? 'Estación de salida' : 'Estación de destino'}</span>
                    <select
                      className={campo}
                      value={valor}
                      onChange={(e) => {
                        setValor(e.target.value);
                        setError('');
                      }}
                    >
                      <option value="">Elige una estación</option>
                      {instanciasFiltradas.map((l) => (
                        <optgroup key={l.id} label={etiquetaInstancia(l, conCiudad)}>
                          {l.estaciones.map((est, i) => (
                            <option key={valorEstacion(l.id, i)} value={valorEstacion(l.id, i)}>
                              {est.clave} · {est.nombre}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                );
              })}
            </>
          ) : (
            <>
              <p className="rounded-lg bg-tarjeta px-3 py-2 text-xs text-tinta2">
                {`${nombreCiudad(ciudad)} todavía no tiene catálogo de este medio. Escribe las estaciones a mano, o usa Shinkansen, que tiene estaciones de varias ciudades.`}
              </p>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-tinta">Estación de salida</span>
                <input className={campo} value={salidaTexto} onChange={(e) => setSalidaTexto(e.target.value)} placeholder="Escribe la estación de salida" />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-tinta">Estación de destino</span>
                <input className={campo} value={destinoTexto} onChange={(e) => setDestinoTexto(e.target.value)} placeholder="Escribe la estación de destino" />
              </label>
            </>
          )}

          <label className="flex items-center gap-3 rounded-xl bg-tarjeta px-4 py-3 text-sm font-semibold text-tinta">
            <input type="checkbox" className="h-4 w-4 accent-indigo" checked={conReserva} onChange={(e) => setConReserva(e.target.checked)} />
            Transporte con reserva
          </label>
        </>
      )}

      {!esTransporte && (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-tinta">{ETIQUETA_TITULO[tipo]}</span>
          {tipo === 'libre' ? (
            <textarea rows={4} className={`${campo} resize-y`} value={titulo} onChange={(e) => { setTitulo(e.target.value); setError(''); }} placeholder="Lo que quieras recordar: ideas, reservas, pendientes…" />
          ) : (
            <>
              <input className={campo} list={sugerencias.length ? listaId : undefined} value={titulo} onChange={(e) => { setTitulo(e.target.value); setError(''); }} placeholder="Escribe o elige una sugerencia" />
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
      )}

      {tipo !== 'libre' && (
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-tinta">Hora (opcional)</span>
            <input type="time" className={`${campo} [font-variant-numeric:tabular-nums]`} value={hora} onChange={(e) => setHora(e.target.value)} />
          </label>
          {esTransporte && (
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Costo aprox. (¥)</span>
              <input inputMode="numeric" className={`${campo} [font-variant-numeric:tabular-nums]`} value={costo} onChange={(e) => setCosto(e.target.value.replace(/\D/g, '').slice(0, 7))} placeholder="Ej. 1200" />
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
        <Button onClick={guardar}>{inicial ? 'Guardar cambios' : 'Guardar actividad'}</Button>
      </div>
    </div>
  );
}

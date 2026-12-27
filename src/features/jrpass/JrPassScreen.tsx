import { useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { LINEAS_JR, nombreCiudad } from '../../data/catalogos';
import { CATALOGO_TRANSPORTE, type LineaCatalogo } from '../../data/catalogo-transporte';
import { campo } from '../ficha/controles';
import { estacionDesdeValor, lineaPorId, shinkansenUnicos, valorEstacion } from '../../lib/catalogo';
import { evaluarPases, sumarRutasAjenas, sumarRutasJr } from '../../lib/jrpass';
import { yenes } from '../../lib/format';
import type { RutaShinkansen } from '../../types/trip';

interface Props {
  rutas: RutaShinkansen[];
  recomendaciones: string;
  /** Días de estadía en Japón, tomados del plan. */
  diasEstadia: number;
  onAgregar: (ruta: Omit<RutaShinkansen, 'id'>) => void;
  onEliminar: (id: string) => void;
  onCambiarRecomendaciones: (texto: string) => void;
}

const soloNumeros = (v: string) => v.replace(/[^\d]/g, '');
const CIUDADES_CATALOGO = Object.keys(CATALOGO_TRANSPORTE) as (keyof typeof CATALOGO_TRANSPORTE)[];

/** Pestaña JRPASS: rutas elegidas del catálogo, viabilidad del pase y transporte ajeno a JR aparte. */
export function JrPassScreen({ rutas, recomendaciones, diasEstadia, onAgregar, onEliminar, onCambiarRecomendaciones }: Props) {
  // Valor del menú: "cat:<lineaId>" (catálogo), "pre:<id>" (lista fija) u "otra".
  const [seleccion, setSeleccion] = useState('');
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');
  const [costo, setCosto] = useState('');
  const [error, setError] = useState('');

  const rutasJr = rutas.filter((r) => !r.ajena);
  const rutasAjenas = rutas.filter((r) => r.ajena);
  const totalJr = sumarRutasJr(rutas);
  const totalAjeno = sumarRutasAjenas(rutas);
  const pases = evaluarPases(totalJr);
  const recomendado = pases.find((p) => p.viable);

  const [tipoSel, idSel] = seleccion.split(/:(.*)/s);
  const lineaCat: LineaCatalogo | undefined = tipoSel === 'cat' ? lineaPorId(idSel) : undefined;
  const preElegida = tipoSel === 'pre' ? LINEAS_JR.find((l) => l.id === idSel) : undefined;
  const esAjena = seleccion === 'otra';
  const costoSugerido = preElegida?.costoSugeridoYen;

  function elegir(valor: string) {
    setSeleccion(valor);
    setDesde('');
    setHasta('');
    const [t, id] = valor.split(/:(.*)/s);
    const pre = t === 'pre' ? LINEAS_JR.find((l) => l.id === id) : undefined;
    setCosto(pre?.costoSugeridoYen ? String(pre.costoSugeridoYen) : '');
    setError('');
  }

  function agregar() {
    if (!seleccion) {
      setError('Elige una ruta.');
      return;
    }
    let origen = desde.trim();
    let destino = hasta.trim();
    if (lineaCat) {
      const d = estacionDesdeValor(desde);
      const h = estacionDesdeValor(hasta);
      if (!d || !h) {
        setError('Elige la estación de salida y la de destino.');
        return;
      }
      origen = d.nombre;
      destino = h.nombre;
    }
    if (!origen || !destino) {
      setError('Escribe el origen y el destino.');
      return;
    }
    const costoYen = Number(costo);
    if (!costoYen) {
      setError('Escribe el costo estimado en yenes.');
      return;
    }
    const nombreLinea = lineaCat
      ? `${lineaCat.nombre} · ${nombreCiudad(lineaCat.ciudad)}`
      : esAjena
        ? 'Otra línea'
        : (preElegida?.nombre ?? 'Ruta JR');
    onAgregar({ linea: nombreLinea, desde: origen, hasta: destino, costoYen, ajena: esAjena });
    setDesde('');
    setHasta('');
    setCosto('');
    setSeleccion('');
    setError('');
  }

  function ListaRutas({ items }: { items: RutaShinkansen[] }) {
    return (
      <ul className="divide-y divide-borde">
        {items.map((r) => (
          <li key={r.id} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-tinta">{r.linea}</p>
              <p className="text-sm text-tinta2">
                {r.desde} → {r.hasta}
              </p>
            </div>
            <span className="flex items-center gap-3">
              <span className="text-sm font-semibold text-indigo [font-variant-numeric:tabular-nums]">{yenes(r.costoYen)}</span>
              <button type="button" onClick={() => onEliminar(r.id)} aria-label={`Eliminar ${r.desde} a ${r.hasta}`} className="solo-editor text-tinta2 hover:text-acento">
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <PageHeader titulo="JRPASS" subtitulo="¿Conviene el JR Pass para tus trayectos en Shinkansen?" />

      <div className="space-y-4 px-5 pb-8">
        {/* Información del pase */}
        <Tarjeta className="space-y-4">
          <h2 className="text-lg text-indigo">🎟 El Japan Rail Pass (JRPASS)</h2>
          <p className="text-sm text-tinta">
            Es un ticket dedicado para los turistas que visitan Japón, y es una forma ideal para recorrer y conocer las ciudades con el servicio ferroviario de la compañía JR, principalmente con el sistema Shinkansen (Tren Bala).
          </p>
          <p className="text-sm text-tinta">
            La recomendación es comprar el pase en la página oficial de Japan Railways, ya que el envío del voucher digital es al instante y para su intercambio se presenta dicho voucher digital en las oficinas JR.
          </p>

          <div className="space-y-2 rounded-xl border border-indigo/30 bg-superficie p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo">Solo hay una página oficial</p>
            <a href="https://japanrailpass.net/en/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 break-all text-sm font-semibold text-indigo underline">
              japanrailpass.net/en/ <ExternalLink size={14} aria-hidden="true" />
            </a>
            <p className="text-sm text-tinta">El resto son vendedores oficiales. No confundirlos.</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-tinta">💺 Las opciones para reservar asientos son:</p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-tinta">
              <li>Webapp</li>
              <li>Máquinas automáticas fuera de las oficinas de JR</li>
              <li>Oficinas JR con el personal</li>
            </ul>
          </div>

          <div className="space-y-2 rounded-xl border border-ok/40 bg-superficie p-4">
            <p className="text-sm font-bold text-tinta">⭐ PLUS</p>
            <p className="text-sm text-tinta">Al adquirir el pase, puedes usar todas las líneas JR de todo Japón: trenes locales, Rapid y Limited Express.</p>
            <p className="text-sm text-tinta">Entre las líneas más populares están la JR Yamanote de Tokio (la línea circular que cruza las zonas más turísticas) y la JR Osaka Loop Line.</p>
          </div>

          <div className="space-y-2 rounded-xl border border-acento/40 bg-superficie p-4">
            <p className="text-sm font-bold text-acento">⚠️ Guarda bien tu pase</p>
            <p className="text-sm text-tinta">Si lo pierdes, no se hace reimpresión ni se permite la compra de un nuevo pase asociado al mismo pasaporte.</p>
          </div>
        </Tarjeta>

        {/* Rutas del catálogo */}
        <Tarjeta className="space-y-4">
          <Etiqueta derecha={`${rutasJr.length} ${rutasJr.length === 1 ? 'ruta' : 'rutas'}`}>Rutas de Shinkansen - Limited Express</Etiqueta>

          <div className="solo-editor space-y-3">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Ruta</span>
              <select className={campo} value={seleccion} onChange={(e) => elegir(e.target.value)}>
                <option value="">Elige una ruta</option>
                <optgroup label="Shinkansen (catálogo)">
                  {shinkansenUnicos().map((l) => (
                    <option key={l.id} value={`cat:${l.id}`}>
                      {l.nombre}
                    </option>
                  ))}
                </optgroup>
                {CIUDADES_CATALOGO.map((ciudad) => {
                  const lineas = (CATALOGO_TRANSPORTE[ciudad] ?? []).filter((l) => l.categoria === 'Tren JR');
                  if (lineas.length === 0) return null;
                  return (
                    <optgroup key={ciudad} label={`Tren JR · ${nombreCiudad(ciudad)}`}>
                      {lineas.map((l) => (
                        <option key={l.id} value={`cat:${l.id}`}>
                          {l.clave} · {l.nombre}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
                <optgroup label="Trenes de aeropuerto">
                  {LINEAS_JR.filter((l) => l.grupo === 'aeropuerto').map((l) => (
                    <option key={l.id} value={`pre:${l.id}`}>
                      {l.nombre} · {l.tramo}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="No es JR (no cuenta para el JR Pass)">
                  <option value="otra">Otra línea</option>
                </optgroup>
              </select>
              {esAjena && <span className="text-xs font-semibold text-acento">Esta ruta no es de JR: se suma aparte en Transporte ajeno a JR.</span>}
              {costoSugerido && <span className="text-xs text-tinta2">Costo de referencia: {yenes(costoSugerido)} (aproximado). Puedes cambiarlo.</span>}
            </label>

            {lineaCat ? (
              <div className="grid grid-cols-1 gap-3">
                {(['desde', 'hasta'] as const).map((c) => {
                  const valor = c === 'desde' ? desde : hasta;
                  const set = c === 'desde' ? setDesde : setHasta;
                  return (
                    <label key={c} className="block space-y-1.5">
                      <span className="flex items-center gap-2 text-sm font-semibold text-tinta">
                        <span className="h-3 w-3 rounded-sm" style={{ background: lineaCat.color }} aria-hidden="true" />
                        {c === 'desde' ? 'Estación de salida' : 'Estación de destino'}
                      </span>
                      <select className={campo} value={valor} onChange={(e) => set(e.target.value)}>
                        <option value="">Elige una estación</option>
                        {lineaCat.estaciones.map((est, i) => (
                          <option key={valorEstacion(lineaCat.id, i)} value={valorEstacion(lineaCat.id, i)}>
                            {est.clave} · {est.nombre}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Desde</span>
                  <input className={campo} value={desde} onChange={(e) => setDesde(e.target.value)} placeholder="Ej. Tokio" />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold text-tinta">Hasta</span>
                  <input className={campo} value={hasta} onChange={(e) => setHasta(e.target.value)} placeholder="Ej. Kioto" />
                </label>
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-tinta">Costo estimado (¥)</span>
              <input inputMode="numeric" className={`${campo} [font-variant-numeric:tabular-nums]`} value={costo} onChange={(e) => setCosto(soloNumeros(e.target.value).slice(0, 7))} placeholder="Ej. 14170" />
            </label>

            {error && <p className="text-sm font-semibold text-acento">{error}</p>}
            <Button bloque icono={<Plus size={18} />} onClick={agregar}>
              Agregar ruta
            </Button>
          </div>

          {rutasJr.length === 0 ? (
            <p className="rounded-xl border border-dashed border-borde p-4 text-sm text-tinta2">Aún no hay rutas de JR. Agrega los trayectos que planeas tomar.</p>
          ) : (
            <ListaRutas items={rutasJr} />
          )}

          <div className="flex items-center justify-between rounded-xl bg-superficie px-4 py-3">
            <span className="text-sm font-semibold text-tinta">Total de rutas JR</span>
            <span className="text-lg font-bold text-indigo [font-variant-numeric:tabular-nums]">{yenes(totalJr)}</span>
          </div>
        </Tarjeta>

        {/* Transporte ajeno a JR: aparte, no cuenta para el pase */}
        <Tarjeta className="space-y-4">
          <Etiqueta derecha={yenes(totalAjeno)}>TRANSPORTE AJENO A JR</Etiqueta>
          {rutasAjenas.length === 0 ? <p className="text-sm text-tinta2">Sin transporte ajeno a JR. No cuenta para el JR Pass.</p> : <ListaRutas items={rutasAjenas} />}
          <p className="text-xs text-tinta2">Estos trayectos no cuentan para la viabilidad del JR Pass.</p>
        </Tarjeta>

        {/* Viabilidad */}
        <Tarjeta className="space-y-4">
          <Etiqueta>Viabilidad por pase</Etiqueta>
          <ul className="space-y-3">
            {pases.map((p) => (
              <li key={p.dias} className="space-y-2 rounded-xl border border-borde bg-tarjeta p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-indigo">JR Pass {p.dias} días</p>
                    <p className="text-sm text-tinta2 [font-variant-numeric:tabular-nums]">{yenes(p.precioYen)}</p>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white" style={{ background: p.viable ? 'var(--ok)' : 'var(--acento)' }}>
                    {p.viable ? 'ES VIABLE' : 'NO ES VIABLE'}
                  </span>
                </div>
                <p className="text-sm text-tinta2">
                  {p.viable ? `Ahorras ${yenes(p.ahorroYen)} frente a pagar cada trayecto.` : `Te faltan ${yenes(p.faltanteYen)} en trayectos JR para que valga la pena.`}
                </p>
                {p.viable && p.dias > diasEstadia && diasEstadia > 0 && <p className="text-xs font-semibold text-acento">El pase dura más que tu estadía de {diasEstadia} días.</p>}
              </li>
            ))}
          </ul>
          <p className="rounded-xl bg-superficie px-4 py-3 text-sm text-tinta">
            {recomendado ? `Pase más económico viable: JR Pass ${recomendado.dias} días.` : 'Con las rutas JR actuales, ningún pase es viable.'}
          </p>
        </Tarjeta>

        {/* Recomendaciones de Ikigai */}
        <Tarjeta className="space-y-3">
          <Etiqueta>Recomendaciones de Ikigai</Etiqueta>
          <textarea rows={6} className={`${campo} resize-y`} value={recomendaciones} onChange={(e) => onCambiarRecomendaciones(e.target.value)} placeholder="Escribe aquí las recomendaciones para el cliente sobre el JR Pass." />
        </Tarjeta>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { AlertCircle, Crosshair, ExternalLink, Loader2, MapPin } from 'lucide-react';
import {
  ESTILO_CATEGORIA_PIN,
  estiloDePin,
  type CategoriaPin,
  type Coordenada,
  type PinViaje,
} from '../../lib/pinesMapa';
import { buscarLugarProxy, type LugarResuelto } from '../../services/lugares';

interface Props {
  pines: PinViaje[];
  totalDias: number;
}

type FiltroCategoria = 'todos' | CategoriaPin;

interface PinConPosicion extends PinViaje {
  posicionFinal?: Coordenada;
  direccionResuelta?: string;
}

const CENTRO_JAPON: Coordenada = { lat: 36.2048, lng: 138.2529 };
const ZOOM_JAPON = 5;

/** Caché en memoria de la sesión para evitar búsquedas repetidas de los mismos lugares. */
const cacheSesion = new Map<string, LugarResuelto | null>();

const FILTROS: readonly { id: FiltroCategoria; etiqueta: string; color?: string }[] = [
  { id: 'todos', etiqueta: 'Todos' },
  { id: 'hospedaje', etiqueta: 'Hospedaje', color: ESTILO_CATEGORIA_PIN.hospedaje.fondo },
  { id: 'estacion', etiqueta: 'Estaciones', color: ESTILO_CATEGORIA_PIN.estacion.fondo },
  { id: 'interes', etiqueta: 'Interés', color: ESTILO_CATEGORIA_PIN.interes.fondo },
  { id: 'ciudad', etiqueta: 'Ciudades', color: ESTILO_CATEGORIA_PIN.ciudad.fondo },
];

/** Controla el encuadre automático y el enfoque cuando el viajero toca un pin o el botón de ajustar vista. */
function ControlCamara({
  posicionesKey,
  posiciones,
  enfoque,
  versionAjuste,
}: {
  posicionesKey: string;
  posiciones: Coordenada[];
  enfoque: { pos: Coordenada; zoom: number; seq: number } | null;
  versionAjuste: number;
}) {
  const map = useMap();
  const posicionesRef = useRef(posiciones);
  posicionesRef.current = posiciones;

  useEffect(() => {
    if (!map) return;
    const pts = posicionesRef.current;
    if (pts.length === 0) {
      map.panTo(CENTRO_JAPON);
      map.setZoom(ZOOM_JAPON);
      return;
    }
    if (pts.length === 1) {
      map.panTo(pts[0]);
      map.setZoom(13);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    for (const p of pts) bounds.extend(p);
    map.fitBounds(bounds, { top: 44, right: 44, bottom: 44, left: 44 });
  }, [map, posicionesKey, versionAjuste]);

  const enfoqueSeq = enfoque?.seq ?? 0;
  const enfoqueLat = enfoque?.pos.lat;
  const enfoqueLng = enfoque?.pos.lng;
  const enfoqueZoom = enfoque?.zoom;

  useEffect(() => {
    if (!map || enfoqueSeq === 0 || enfoqueLat === undefined || enfoqueLng === undefined || enfoqueZoom === undefined) {
      return;
    }
    map.panTo({ lat: enfoqueLat, lng: enfoqueLng });
    map.setZoom(enfoqueZoom);
  }, [map, enfoqueSeq, enfoqueLat, enfoqueLng, enfoqueZoom]);

  return null;
}

/** Mapa interactivo de Google Maps con pines automáticos de hospedaje, estaciones, puntos de interés y ciudades. */
export function MapaGoogleViaje({ pines, totalDias }: Props) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

  const [filtroCat, setFiltroCat] = useState<FiltroCategoria>('todos');
  const [filtroDia, setFiltroDia] = useState<number | null>(null);
  const [seleccionadoId, setSeleccionadoId] = useState<string | null>(null);
  const [enfoque, setEnfoque] = useState<{ pos: Coordenada; zoom: number; seq: number } | null>(null);
  const [versionAjuste, setVersionAjuste] = useState(0);
  const [errorAuth, setErrorAuth] = useState<string | null>(null);
  const [errorProxy, setErrorProxy] = useState<string | null>(null);
  const [ubicando, setUbicando] = useState(false);
  const [versionCache, setVersionCache] = useState(0);

  const enCursoRef = useRef<Set<string>>(new Set());
  const proxyBloqueadoRef = useRef(false);

  // Detecta fallos de autenticación de Google Maps JS (clave inválida, dominio no autorizado o cuota diaria).
  useEffect(() => {
    const w = window as unknown as { gm_authFailure?: () => void };
    const previo = w.gm_authFailure;
    w.gm_authFailure = () => {
      setErrorAuth(
        'No se pudo autenticar Google Maps. Revisa la clave de cliente, los dominios autorizados o el límite diario de carga.',
      );
    };
    return () => {
      w.gm_authFailure = previo;
    };
  }, []);

  // Lista serializada de consultas pendientes (dependencia primitiva para evitar ciclos de peticiones).
  const pendientesKey = useMemo(() => {
    const unicas: string[] = [];
    const vistas = new Set<string>();
    for (const p of pines) {
      if (p.posicion || !p.consulta) continue;
      if (cacheSesion.has(p.consulta) || vistas.has(p.consulta)) continue;
      vistas.add(p.consulta);
      unicas.push(p.consulta);
    }
    return unicas.join('||');
  }, [pines, versionCache]);

  const pinesRef = useRef(pines);
  pinesRef.current = pines;

  // Resuelve coordenadas reales mediante el proxy del servidor (/api/places/search), sin repetir peticiones ni reintentar en bucle.
  useEffect(() => {
    if (!pendientesKey || proxyBloqueadoRef.current) return;
    const consultas = pendientesKey.split('||').filter(Boolean);
    if (consultas.length === 0) return;

    let cancelado = false;
    setUbicando(true);

    (async () => {
      for (const consulta of consultas) {
        if (cancelado || proxyBloqueadoRef.current) break;
        if (cacheSesion.has(consulta) || enCursoRef.current.has(consulta)) continue;
        enCursoRef.current.add(consulta);

        const pinRef = pinesRef.current.find((x) => x.consulta === consulta);
        const res = await buscarLugarProxy(consulta, pinRef?.centroBusqueda);
        enCursoRef.current.delete(consulta);

        if (cancelado) break;
        if (!res.ok) {
          proxyBloqueadoRef.current = true;
          setErrorProxy(res.error);
          break;
        }
        cacheSesion.set(consulta, res.lugar);
        setVersionCache((v) => v + 1);
      }
      if (!cancelado) setUbicando(false);
    })();

    return () => {
      cancelado = true;
    };
  }, [pendientesKey]);

  // Combina los pines con las ubicaciones resueltas en memoria.
  const pinesResueltos: PinConPosicion[] = useMemo(() => {
    return pines.map((p) => {
      if (p.posicion) return { ...p, posicionFinal: p.posicion };
      const resuelto = p.consulta ? cacheSesion.get(p.consulta) : undefined;
      return {
        ...p,
        posicionFinal: resuelto?.posicion,
        direccionResuelta: resuelto?.direccion,
      };
    });
  }, [pines, versionCache]);

  // Días disponibles para filtrar (solo si hay actividades o estaciones ligadas a un día).
  const diasConPines = useMemo(() => {
    const set = new Set<number>();
    for (const p of pinesResueltos) {
      for (const d of p.dias) set.add(d);
    }
    return [...set].sort((a, b) => a - b);
  }, [pinesResueltos]);

  useEffect(() => {
    if (filtroDia !== null && !diasConPines.includes(filtroDia)) {
      setFiltroDia(null);
    }
  }, [diasConPines, filtroDia]);

  // Contadores por categoría (respetando filtro de día).
  const conteos = useMemo(() => {
    const base =
      filtroDia === null
        ? pinesResueltos
        : pinesResueltos.filter((p) => p.dias.includes(filtroDia) || p.categoria === 'hospedaje');
    return {
      todos: base.length,
      hospedaje: base.filter((p) => p.categoria === 'hospedaje').length,
      estacion: base.filter((p) => p.categoria === 'estacion').length,
      interes: base.filter((p) => p.categoria === 'interes').length,
      ciudad: base.filter((p) => p.categoria === 'ciudad').length,
    };
  }, [pinesResueltos, filtroDia]);

  const pinesFiltrados = useMemo(() => {
    return pinesResueltos.filter((p) => {
      if (filtroDia !== null && !p.dias.includes(filtroDia) && p.categoria !== 'hospedaje') return false;
      if (filtroCat !== 'todos' && p.categoria !== filtroCat) return false;
      return true;
    });
  }, [pinesResueltos, filtroCat, filtroDia]);

  const pinesEnMapa = useMemo(() => pinesFiltrados.filter((p) => Boolean(p.posicionFinal)), [pinesFiltrados]);
  const posicionesVisibles = useMemo(
    () => pinesEnMapa.map((p) => p.posicionFinal!),
    [pinesEnMapa],
  );
  const posicionesKey = useMemo(
    () => posicionesVisibles.map((p) => `${p.lat.toFixed(4)},${p.lng.toFixed(4)}`).join('|'),
    [posicionesVisibles],
  );

  const pinSeleccionado = pinesEnMapa.find((p) => p.id === seleccionadoId) ?? null;

  function enfocarPin(pin: PinConPosicion) {
    if (!pin.posicionFinal) return;
    setSeleccionadoId(pin.id);
    setEnfoque((prev) => ({
      pos: pin.posicionFinal!,
      zoom: pin.categoria === 'ciudad' ? 11 : 15,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }

  return (
    <div className="space-y-3">
      {/* Filtros por categoría (funcionan también en modo cliente) */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar pines por categoría">
        {FILTROS.map((f) => {
          const activo = filtroCat === f.id;
          const total = conteos[f.id];
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={activo}
              onClick={() => {
                setFiltroCat(f.id);
                setSeleccionadoId(null);
              }}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                activo
                  ? 'border-indigo bg-indigo text-indigo-texto'
                  : 'border-borde bg-superficie text-tinta hover:brightness-95'
              }`}
            >
              {f.color && (
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/80"
                  style={{ background: f.color }}
                  aria-hidden="true"
                />
              )}
              <span>{f.etiqueta}</span>
              <span className={`[font-variant-numeric:tabular-nums] ${activo ? 'opacity-90' : 'text-tinta2'}`}>
                {total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtro opcional por día cuando el plan tiene actividades o estaciones */}
      {totalDias > 0 && diasConPines.length > 0 && (
        <div className="sin-barra flex gap-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Filtrar pines por día">
          <button
            type="button"
            aria-pressed={filtroDia === null}
            onClick={() => {
              setFiltroDia(null);
              setSeleccionadoId(null);
            }}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${
              filtroDia === null ? 'border-acento bg-acento text-acento-texto' : 'border-borde bg-tarjeta text-tinta2'
            }`}
          >
            Todo el viaje
          </button>
          {diasConPines.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={filtroDia === d}
              onClick={() => {
                setFiltroDia(d);
                setSeleccionadoId(null);
              }}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold [font-variant-numeric:tabular-nums] ${
                filtroDia === d ? 'border-acento bg-acento text-acento-texto' : 'border-borde bg-tarjeta text-tinta2'
              }`}
            >
              Día {d}
            </button>
          ))}
        </div>
      )}

      {/* Aviso visible de errores de Google Maps API o del proxy de ubicaciones */}
      {(!apiKey || errorAuth) && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-acento/40 bg-acento/10 p-3 text-xs text-tinta"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-acento" aria-hidden="true" />
          <p>
            {errorAuth ??
              'Falta configurar VITE_GOOGLE_MAPS_API_KEY para cargar el mapa interactivo de Google Maps.'}
          </p>
        </div>
      )}

      {errorProxy && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-borde bg-superficie p-3 text-xs text-tinta2"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-indigo" aria-hidden="true" />
          <p>
            No se pudieron ubicar automáticamente algunos lugares sin coordenadas ({errorProxy}). Los puntos con
            coordenadas en su enlace de Google Maps y las ciudades siguen visibles; puedes abrir cualquier lugar directo
            en Google Maps desde la lista.
          </p>
        </div>
      )}

      {/* Mapa interactivo de Google Maps */}
      {apiKey && !errorAuth && (
        <div className="relative overflow-hidden rounded-2xl border border-borde bg-superficie">
          <APIProvider
            apiKey={apiKey}
            language="es"
            region="JP"
            onError={() =>
              setErrorAuth(
                'No se pudo cargar Google Maps. Revisa tu conexión a internet o los permisos de la clave. Puedes usar la pestaña "Regiones" sin conexión.',
              )
            }
          >
            <div style={{ width: '100%', height: '380px' }}>
              <GoogleMap
                defaultCenter={CENTRO_JAPON}
                defaultZoom={ZOOM_JAPON}
                mapId={mapId}
                internalUsageAttributionIds={['gmp_git_agentskills_v1']}
                gestureHandling="greedy"
                disableDefaultUI={false}
                streetViewControl={false}
                mapTypeControl={false}
                fullscreenControl={false}
                style={{ width: '100%', height: '100%' }}
                onClick={() => setSeleccionadoId(null)}
              >
                <ControlCamara
                  posicionesKey={posicionesKey}
                  posiciones={posicionesVisibles}
                  enfoque={enfoque}
                  versionAjuste={versionAjuste}
                />

                {pinesEnMapa.map((pin) => {
                  const est = estiloDePin(pin);
                  return (
                    <AdvancedMarker
                      key={pin.id}
                      position={pin.posicionFinal!}
                      title={pin.titulo}
                      onClick={() => setSeleccionadoId(pin.id)}
                    >
                      <Pin
                        background={est.fondo}
                        borderColor={est.borde}
                        glyphColor={est.texto}
                        glyphText={est.sigla}
                      />
                    </AdvancedMarker>
                  );
                })}

                {pinSeleccionado && pinSeleccionado.posicionFinal && (
                  <InfoWindow
                    position={pinSeleccionado.posicionFinal}
                    onCloseClick={() => setSeleccionadoId(null)}
                  >
                    <div className="max-w-[220px] space-y-1.5 pr-1 text-tinta">
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                        style={{
                          background: estiloDePin(pinSeleccionado).fondo,
                          color: estiloDePin(pinSeleccionado).texto,
                        }}
                      >
                        {estiloDePin(pinSeleccionado).etiqueta}
                      </span>
                      <p className="text-sm font-bold leading-snug text-tinta">{pinSeleccionado.titulo}</p>
                      <p className="text-xs text-tinta2">{pinSeleccionado.subtitulo}</p>
                      {pinSeleccionado.direccionResuelta && (
                        <p className="text-[11px] text-tinta2">{pinSeleccionado.direccionResuelta}</p>
                      )}
                      {pinSeleccionado.nota && (
                        <p className="text-xs text-tinta">{pinSeleccionado.nota}</p>
                      )}
                      <a
                        href={pinSeleccionado.urlMaps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo underline"
                      >
                        Abrir en Google Maps <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>
            </div>
          </APIProvider>

          {/* Botón flotante para encuadrar todos los pines visibles */}
          {pinesEnMapa.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSeleccionadoId(null);
                setVersionAjuste((v) => v + 1);
              }}
              aria-label="Ajustar vista a todos los pines"
              className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-full border border-borde bg-tarjeta/95 px-3 py-1.5 text-xs font-semibold text-indigo shadow"
            >
              <Crosshair size={14} aria-hidden="true" />
              Ajustar vista
            </button>
          )}

          {ubicando && (
            <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-tarjeta/95 px-3 py-1 text-xs font-semibold text-tinta shadow">
              <Loader2 size={13} className="animate-spin text-indigo" aria-hidden="true" />
              Ubicando puntos en Japón…
            </div>
          )}
        </div>
      )}

      {/* Lista interactiva de puntos del viaje */}
      {pinesFiltrados.length === 0 ? (
        <div className="rounded-xl border border-dashed border-borde bg-superficie/60 p-4 text-center text-sm text-tinta2">
          {pines.length === 0
            ? 'Agrega ciudades o atracciones en la Ficha, hospedajes en Hospedaje, o estaciones y actividades en ITI FULL para que aparezcan sus pines aquí.'
            : 'No hay puntos en esta categoría para el filtro elegido.'}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-tinta2">
            <span>
              {pinesEnMapa.length} de {pinesFiltrados.length}{' '}
              {pinesFiltrados.length === 1 ? 'punto ubicado' : 'puntos ubicados'} en el mapa
            </span>
            <span>Toca un punto para acercarlo</span>
          </div>

          <ul className="max-h-64 space-y-1.5 overflow-y-auto pr-0.5">
            {pinesFiltrados.map((pin) => {
              const est = estiloDePin(pin);
              const activo = pin.id === seleccionadoId;
              const ubicado = Boolean(pin.posicionFinal);
              return (
                <li
                  key={pin.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition ${
                    activo ? 'border-indigo bg-indigo/5' : 'border-borde bg-superficie/70'
                  }`}
                >
                  <button
                    type="button"
                    disabled={!ubicado}
                    onClick={() => enfocarPin(pin)}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left disabled:opacity-70"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-sm"
                      style={{ background: est.fondo, color: est.texto }}
                      aria-hidden="true"
                    >
                      {est.sigla}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-tinta">{pin.titulo}</span>
                      <span className="block truncate text-xs text-tinta2">
                        {pin.subtitulo}
                        {!ubicado && (ubicando ? ' · Ubicando…' : ' · Sin coordenadas en mapa')}
                      </span>
                    </span>
                  </button>
                  <a
                    href={pin.urlMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${pin.titulo} en Google Maps`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-borde bg-tarjeta text-indigo hover:brightness-95"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-tinta2">
        <MapPin size={13} className="shrink-0 text-indigo" aria-hidden="true" />
        Los hospedajes, estaciones, puntos de interés y ciudades se agregan solos conforme armas el itinerario.
      </p>
    </div>
  );
}

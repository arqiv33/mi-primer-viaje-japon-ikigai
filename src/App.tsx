import { useEffect, useRef, useState } from 'react';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav, type Pantalla } from './components/layout/BottomNav';
import { BarraItinerario, type EstadoGuardado } from './components/layout/BarraItinerario';
import { FRASES_POR_SITUACION } from './data/frases';
import { FichaScreen } from './features/ficha/FichaScreen';
import { PlanScreen } from './features/plan/PlanScreen';
import { TranslateScreen } from './features/translate/TranslateScreen';
import { JrPassScreen } from './features/jrpass/JrPassScreen';
import { HospedajeScreen } from './features/hospedaje/HospedajeScreen';
import { ExpensesScreen } from './features/expenses/ExpensesScreen';
import { generarCodigo, esCodigoValido } from './lib/codigo';
import { itinerarioDemo, itinerarioVacio, sinGastos, type DatosItinerario } from './lib/itinerario';
import { aplicarCambioDia, sincronizarPlan, type CambioDia } from './lib/plan';
import { nuevoId } from './lib/actividades';
import { backendConfigurado, guardarGastos, guardarItinerario, leerItinerario } from './services/itinerarios';
import type { Actividad, Ficha, Gasto, Hospedaje, RutaShinkansen } from './types/trip';

type EstadoCarga = 'cargando' | 'listo' | 'no-encontrado' | 'sin-conexion';

/** Lectura de la dirección: ?itinerario=CODIGO y, para el cliente, &espejo=1 (vista de cliente). */
const params = new URLSearchParams(window.location.search);
const codigoUrl = (params.get('itinerario') ?? '').trim().toUpperCase();
const codigoValido = codigoUrl !== '' && esCodigoValido(codigoUrl);
const esEspejo = codigoValido && params.get('espejo') === '1';
const CLAVE_LOCAL = 'ikigai.clave';

/**
 * Aplicación principal. Con código, carga el itinerario y lo guarda al cambiarlo.
 * El cliente (espejo) ve todo en solo lectura, salvo la pestaña Gastos, donde puede registrar.
 */
export default function App() {
  const [codigo, setCodigo] = useState(codigoValido ? codigoUrl : '');
  const [datos, setDatos] = useState<DatosItinerario>(() => (codigoValido ? itinerarioVacio() : itinerarioDemo()));
  const [estado, setEstado] = useState<EstadoCarga>(codigoValido ? 'cargando' : 'listo');
  const [guardado, setGuardado] = useState<EstadoGuardado>('reposo');
  const [clave, setClave] = useState(() => localStorage.getItem(CLAVE_LOCAL) ?? '');
  const [pantalla, setPantalla] = useState<Pantalla>('ficha');
  const [diaSeleccionado, setDiaSeleccionado] = useState<number | null>(null);
  const [copiado, setCopiado] = useState('');
  /** Último contenido sabido en el servidor, sin gastos. Evita guardar lo que no cambió. */
  const ultimoTexto = useRef('');
  /** Últimos gastos sabidos en el servidor. */
  const ultimoGastos = useRef('');

  // Carga inicial del itinerario por su código.
  useEffect(() => {
    if (!codigoValido) return;
    let vivo = true;
    leerItinerario(codigoUrl).then((r) => {
      if (!vivo) return;
      if (r.ok) {
        ultimoTexto.current = JSON.stringify(sinGastos(r.datos));
        ultimoGastos.current = JSON.stringify(r.datos.gastos);
        setDatos(r.datos);
        setEstado('listo');
      } else {
        setEstado(r.motivo === 'sin-conexion' ? 'sin-conexion' : 'no-encontrado');
      }
    });
    return () => {
      vivo = false;
    };
  }, []);

  // Guardado del itinerario (solo el editor, con clave). Los gastos tienen su propio guardado.
  useEffect(() => {
    if (esEspejo || !codigo || estado !== 'listo') return;
    const texto = JSON.stringify(sinGastos(datos));
    if (texto === ultimoTexto.current) return;
    setGuardado('guardando');
    const t = window.setTimeout(async () => {
      let claveUsada = clave;
      if (backendConfigurado() && !claveUsada) {
        const escrita = (window.prompt('Escribe la clave de edición de este itinerario:') ?? '').trim();
        if (!escrita) {
          setGuardado('clave');
          return;
        }
        claveUsada = escrita;
        localStorage.setItem(CLAVE_LOCAL, escrita);
        setClave(escrita);
      }
      const resultado = await guardarItinerario(codigo, datos, claveUsada);
      if (resultado === 'ok') {
        ultimoTexto.current = texto;
        setGuardado('guardado');
      } else if (resultado === 'clave') {
        localStorage.removeItem(CLAVE_LOCAL);
        setClave('');
        setGuardado('clave');
      } else {
        setGuardado('error');
      }
    }, 1200);
    return () => window.clearTimeout(t);
  }, [datos, codigo, estado]);

  // Guardado de gastos: lo pueden hacer el editor y el cliente, sin clave.
  useEffect(() => {
    if (!codigo || estado !== 'listo') return;
    const texto = JSON.stringify(datos.gastos);
    if (texto === ultimoGastos.current) return;
    const t = window.setTimeout(async () => {
      const resultado = await guardarGastos(codigo, datos.gastos);
      if (resultado === 'ok') ultimoGastos.current = texto;
    }, 800);
    return () => window.clearTimeout(t);
  }, [datos.gastos, codigo, estado]);

  /** Crea un itinerario nuevo con su propio código. El anterior se conserva. */
  function crearItinerario() {
    const nuevo = generarCodigo();
    ultimoTexto.current = '';
    ultimoGastos.current = '';
    setDatos(itinerarioVacio());
    setCodigo(nuevo);
    setEstado('listo');
    setGuardado('reposo');
    setPantalla('ficha');
    setDiaSeleccionado(null);
    window.history.replaceState(null, '', `${window.location.pathname}?itinerario=${nuevo}`);
  }

  function copiar(texto: string, etiqueta: string) {
    const fallback = () => window.prompt('Copia este enlace:', texto);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(texto).then(() => {
        setCopiado(etiqueta);
        window.setTimeout(() => setCopiado(''), 2000);
      }, fallback);
    } else {
      fallback();
    }
  }

  // Estado derivado del plan.
  const plan = datos.plan;
  const hechas = new Set(datos.hechas);
  const diaActivo = diaSeleccionado ?? 0;
  const enlaceCliente = codigo ? `${window.location.origin}${window.location.pathname}?itinerario=${codigo}&espejo=1` : '';

  /** Cambia la Ficha y ajusta el plan a sus fechas y aeropuertos. */
  function cambiarFicha(f: Ficha) {
    setDatos((d) => ({ ...d, ficha: f, plan: sincronizarPlan(f, d.plan) }));
  }

  function elegirDia(indice: number | null) {
    setDiaSeleccionado(indice);
    window.scrollTo({ top: 0 });
  }

  function actualizarDia(indice: number, cambio: CambioDia) {
    setDatos((d) => ({
      ...d,
      plan: { ...d.plan, dias: d.plan.dias.map((dia, i) => (i === indice ? aplicarCambioDia(dia, cambio) : dia)) },
    }));
  }

  function agregarActividad(indice: number, actividad: Omit<Actividad, 'id'>) {
    const nueva: Actividad = { ...actividad, id: nuevoId() };
    setDatos((d) => ({
      ...d,
      plan: {
        ...d.plan,
        dias: d.plan.dias.map((dia, i) => (i === indice ? { ...dia, actividades: [...dia.actividades, nueva] } : dia)),
      },
    }));
  }

  function eliminarActividad(indice: number, id: string) {
    setDatos((d) => ({
      ...d,
      hechas: d.hechas.filter((x) => x !== id),
      plan: {
        ...d.plan,
        dias: d.plan.dias.map((dia, i) =>
          i === indice ? { ...dia, actividades: dia.actividades.filter((a) => a.id !== id) } : dia,
        ),
      },
    }));
  }

  function editarActividad(indice: number, id: string, cambios: Omit<Actividad, 'id'>) {
    setDatos((d) => ({
      ...d,
      plan: {
        ...d.plan,
        dias: d.plan.dias.map((dia, i) =>
          i === indice ? { ...dia, actividades: dia.actividades.map((a) => (a.id === id ? { ...cambios, id } : a)) } : dia,
        ),
      },
    }));
  }

  function alternarActividad(id: string) {
    setDatos((d) => ({
      ...d,
      hechas: d.hechas.includes(id) ? d.hechas.filter((x) => x !== id) : [...d.hechas, id],
    }));
  }

  function agregarRutaJr(ruta: Omit<RutaShinkansen, 'id'>) {
    setDatos((d) => ({ ...d, jrpass: { ...d.jrpass, rutas: [...d.jrpass.rutas, { ...ruta, id: nuevoId() }] } }));
  }

  function eliminarRutaJr(id: string) {
    setDatos((d) => ({ ...d, jrpass: { ...d.jrpass, rutas: d.jrpass.rutas.filter((r) => r.id !== id) } }));
  }

  function cambiarRecomendacionesJr(texto: string) {
    setDatos((d) => ({ ...d, jrpass: { ...d.jrpass, recomendaciones: texto } }));
  }

  function agregarHospedaje(h: Omit<Hospedaje, 'id'>) {
    setDatos((d) => ({ ...d, hospedajes: [...d.hospedajes, { ...h, id: nuevoId() }] }));
  }

  function eliminarHospedaje(id: string) {
    setDatos((d) => ({ ...d, hospedajes: d.hospedajes.filter((h) => h.id !== id) }));
  }

  function anadirGasto(g: Omit<Gasto, 'id'>) {
    setDatos((d) => ({ ...d, gastos: [{ ...g, id: nuevoId() }, ...d.gastos] }));
  }

  function borrarGasto(id: string) {
    setDatos((d) => ({ ...d, gastos: d.gastos.filter((g) => g.id !== id) }));
  }

  // Pantallas de carga y de error.
  if (estado !== 'listo') {
    return (
      <div className="mx-auto min-h-dvh max-w-[480px]">
        <AppHeader />
        <div className="space-y-4 p-6 text-center">
          <p className="text-lg font-bold text-indigo">
            {estado === 'cargando'
              ? 'Cargando el itinerario…'
              : estado === 'sin-conexion'
                ? 'Sin conexión'
                : 'No encontramos este itinerario'}
          </p>
          <p className="text-sm text-tinta2">
            {estado === 'cargando'
              ? 'Espera un momento.'
              : estado === 'sin-conexion'
                ? 'Revisa tu conexión e intenta de nuevo.'
                : 'Revisa que el enlace esté completo o pide uno nuevo.'}
          </p>
          {estado !== 'cargando' && (
            <a
              href={`${window.location.origin}${window.location.pathname}`}
              className="inline-block rounded-xl bg-indigo px-4 py-3 font-semibold text-indigo-texto"
            >
              Ir a la app
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div data-lectura={esEspejo ? 'true' : 'false'} className="mx-auto min-h-dvh max-w-[480px] pb-28">
      <AppHeader />

      <BarraItinerario
        codigo={codigo}
        espejo={esEspejo}
        guardado={guardado}
        conBackend={backendConfigurado()}
        enlaceCliente={enlaceCliente}
        copiado={copiado}
        onCrear={crearItinerario}
        onCopiar={copiar}
      />

      {pantalla === 'ficha' && (
        <FichaScreen
          ficha={datos.ficha}
          plan={plan}
          hospedajes={datos.hospedajes}
          rutasJr={datos.jrpass.rutas}
          onCambiar={cambiarFicha}
        />
      )}

      {pantalla === 'plan' && (
        <PlanScreen
          plan={plan}
          ficha={datos.ficha}
          hospedajes={datos.hospedajes}
          hechas={hechas}
          diaSeleccionado={diaSeleccionado}
          onSeleccionarDia={elegirDia}
          onActualizarDia={actualizarDia}
          onAgregarActividad={agregarActividad}
          onEliminarActividad={eliminarActividad}
          onEditarActividad={editarActividad}
          onAlternarActividad={alternarActividad}
        />
      )}

      {pantalla === 'traductor' && <TranslateScreen categorias={FRASES_POR_SITUACION} />}

      {pantalla === 'transporte' && (
        <JrPassScreen
          rutas={datos.jrpass.rutas}
          recomendaciones={datos.jrpass.recomendaciones}
          diasEstadia={plan.dias.length}
          onAgregar={agregarRutaJr}
          onEliminar={eliminarRutaJr}
          onCambiarRecomendaciones={cambiarRecomendacionesJr}
        />
      )}

      {pantalla === 'hospedaje' && (
        <HospedajeScreen hospedajes={datos.hospedajes} onAgregar={agregarHospedaje} onEliminar={eliminarHospedaje} />
      )}

      {pantalla === 'gastos' && (
        <ExpensesScreen
          dias={plan.dias}
          diaInicial={diaActivo}
          gastos={datos.gastos}
          onAnadir={anadirGasto}
          onBorrar={borrarGasto}
        />
      )}

      <BottomNav actual={pantalla} onCambiar={setPantalla} />
    </div>
  );
}

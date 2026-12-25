import { useEffect, useRef, useState } from 'react';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav, type Pantalla } from './components/layout/BottomNav';
import { BarraItinerario, type EstadoGuardado } from './components/layout/BarraItinerario';
import { viaje } from './data/trip.example';
import { FichaScreen } from './features/ficha/FichaScreen';
import { PlanScreen } from './features/plan/PlanScreen';
import { TranslateScreen } from './features/translate/TranslateScreen';
import { JrPassScreen } from './features/jrpass/JrPassScreen';
import { HospedajeScreen } from './features/hospedaje/HospedajeScreen';
import { ExpensesScreen } from './features/expenses/ExpensesScreen';
import { generarCodigo, esCodigoValido } from './lib/codigo';
import { itinerarioDemo, itinerarioVacio, type DatosItinerario } from './lib/itinerario';
import { sincronizarPlan } from './lib/plan';
import { fechaCorta } from './lib/format';
import { backendConfigurado, guardarItinerario, leerItinerario } from './services/itinerarios';
import type { Actividad, CiudadPrincipalId, Ficha, Gasto, RutaShinkansen } from './types/trip';
import { nuevoId } from './lib/actividades';

type EstadoCarga = 'cargando' | 'listo' | 'no-encontrado' | 'sin-conexion';

/** Lectura de la dirección: ?itinerario=CODIGO y, para el cliente, &espejo=1 (solo lectura). */
const params = new URLSearchParams(window.location.search);
const codigoUrl = (params.get('itinerario') ?? '').trim().toUpperCase();
const codigoValido = codigoUrl !== '' && esCodigoValido(codigoUrl);
const esEspejo = codigoValido && params.get('espejo') === '1';
const CLAVE_LOCAL = 'ikigai.clave';

/**
 * Aplicación principal. Con código, carga el itinerario y lo guarda al cambiarlo.
 * Con el enlace de cliente (espejo), muestra la misma información sin permitir cambios.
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
  /** Último contenido sabido en el servidor. Sirve para no guardar datos que no cambiaron. */
  const ultimoTexto = useRef('');

  // Carga inicial del itinerario por su código.
  useEffect(() => {
    if (!codigoValido) return;
    let vivo = true;
    leerItinerario(codigoUrl).then((r) => {
      if (!vivo) return;
      if (r.ok) {
        ultimoTexto.current = JSON.stringify(r.datos);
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

  // Guardado automático, con una pausa para agrupar cambios seguidos.
  useEffect(() => {
    if (esEspejo || !codigo || estado !== 'listo') return;
    const texto = JSON.stringify(datos);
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

  /** Crea un itinerario nuevo con su propio código. El anterior se conserva. */
  function crearItinerario() {
    const nuevo = generarCodigo();
    ultimoTexto.current = '';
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

  // Cambios del itinerario.
  const plan = datos.plan;
  const hechas = new Set(datos.hechas);
  const diaActivo = diaSeleccionado ?? 0;
  const diaGastos = plan.dias[diaActivo];
  const etiquetaDia = diaGastos ? `Día ${diaActivo + 1} · ${fechaCorta(diaGastos.fecha)}` : 'Sin días definidos';

  /** Cambia la Ficha y ajusta el plan a sus fechas y aeropuertos. */
  function cambiarFicha(f: Ficha) {
    setDatos((d) => ({ ...d, ficha: f, plan: sincronizarPlan(f, d.plan) }));
  }

  function elegirDia(indice: number | null) {
    setDiaSeleccionado(indice);
    window.scrollTo({ top: 0 });
  }

  function actualizarDia(indice: number, cambio: { ciudad?: CiudadPrincipalId; titulo?: string }) {
    setDatos((d) => ({
      ...d,
      plan: { ...d.plan, dias: d.plan.dias.map((dia, i) => (i === indice ? { ...dia, ...cambio } : dia)) },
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

  function anadirGasto(g: Omit<Gasto, 'id' | 'dia'>) {
    setDatos((d) => ({ ...d, gastos: [{ ...g, id: `g${Date.now()}`, dia: diaActivo }, ...d.gastos] }));
  }

  function borrarGasto(id: string) {
    setDatos((d) => ({ ...d, gastos: d.gastos.filter((g) => g.id !== id) }));
  }

  const base = `${window.location.origin}${window.location.pathname}`;
  const enlaceCliente = codigo ? `${base}?itinerario=${codigo}&espejo=1` : '';

  // Estados de carga y de error.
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
            <a href={base} className="inline-block rounded-xl bg-indigo px-4 py-3 font-semibold text-indigo-texto">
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
        <FichaScreen ficha={datos.ficha} onCambiar={cambiarFicha} />
      )}

      {pantalla === 'plan' && (
        <PlanScreen
          plan={plan}
          ficha={datos.ficha}
          alojamientos={viaje.alojamientos}
          hechas={hechas}
          diaSeleccionado={diaSeleccionado}
          onSeleccionarDia={elegirDia}
          onActualizarDia={actualizarDia}
          onAgregarActividad={agregarActividad}
          onEliminarActividad={eliminarActividad}
          onAlternarActividad={alternarActividad}
        />
      )}

      {pantalla === 'traductor' && <TranslateScreen frases={viaje.frases} />}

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

      {pantalla === 'hospedaje' && <HospedajeScreen viaje={viaje} />}

      {pantalla === 'gastos' && (
        <ExpensesScreen
          viaje={viaje}
          diaIndex={diaActivo}
          etiquetaDia={etiquetaDia}
          hayDias={plan.dias.length > 0}
          gastos={datos.gastos}
          onAnadir={anadirGasto}
          onBorrar={borrarGasto}
        />
      )}

      <BottomNav actual={pantalla} onCambiar={setPantalla} />
    </div>
  );
}

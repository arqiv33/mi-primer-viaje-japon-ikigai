import { useEffect, useRef, useState } from 'react';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav, type Pantalla } from './components/layout/BottomNav';
import { BarraItinerario, type EstadoGuardado } from './components/layout/BarraItinerario';
import { viaje } from './data/trip.example';
import { FichaScreen } from './features/ficha/FichaScreen';
import { PlanScreen } from './features/plan/PlanScreen';
import { TranslateScreen } from './features/translate/TranslateScreen';
import { TransitScreen } from './features/transit/TransitScreen';
import { HospedajeScreen } from './features/hospedaje/HospedajeScreen';
import { ExpensesScreen } from './features/expenses/ExpensesScreen';
import { generarCodigo, esCodigoValido } from './lib/codigo';
import { itinerarioDemo, itinerarioVacio, type DatosItinerario } from './lib/itinerario';
import { generarDias } from './lib/plan';
import { fechaCorta } from './lib/format';
import { backendConfigurado, guardarItinerario, leerItinerario } from './services/itinerarios';
import type { CiudadId, Gasto, Parada, Plan } from './types/trip';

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

  function cambiarPlan(fn: (p: Plan) => Plan) {
    setDatos((d) => ({ ...d, plan: fn(d.plan) }));
  }

  function cambiarDuracion(inicio: string, fin: string) {
    cambiarPlan((p) => ({ inicio, fin, dias: generarDias(inicio, fin, p.dias) }));
    setDiaSeleccionado(null);
  }

  function elegirDia(indice: number | null) {
    setDiaSeleccionado(indice);
    window.scrollTo({ top: 0 });
  }

  function actualizarDia(indice: number, cambio: { ciudad?: CiudadId; titulo?: string }) {
    cambiarPlan((p) => ({ ...p, dias: p.dias.map((d, i) => (i === indice ? { ...d, ...cambio } : d)) }));
  }

  function agregarParada(indice: number, parada: Omit<Parada, 'id'>) {
    const nueva: Parada = { ...parada, id: `p${Date.now()}` };
    cambiarPlan((p) => ({ ...p, dias: p.dias.map((d, i) => (i === indice ? { ...d, paradas: [...d.paradas, nueva] } : d)) }));
  }

  function eliminarParada(indice: number, id: string) {
    cambiarPlan((p) => ({
      ...p,
      dias: p.dias.map((d, i) => (i === indice ? { ...d, paradas: d.paradas.filter((x) => x.id !== id) } : d)),
    }));
    setDatos((d) => ({ ...d, hechas: d.hechas.filter((x) => x !== id) }));
  }

  function alternarParada(id: string) {
    setDatos((d) => ({
      ...d,
      hechas: d.hechas.includes(id) ? d.hechas.filter((x) => x !== id) : [...d.hechas, id],
    }));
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
        <FichaScreen ficha={datos.ficha} onCambiar={(f) => setDatos((d) => ({ ...d, ficha: f }))} />
      )}

      {pantalla === 'plan' && (
        <PlanScreen
          plan={plan}
          ciudades={viaje.ciudades}
          hechas={hechas}
          diaSeleccionado={diaSeleccionado}
          onSeleccionarDia={elegirDia}
          onCambiarDuracion={cambiarDuracion}
          onActualizarDia={actualizarDia}
          onAgregarParada={agregarParada}
          onEliminarParada={eliminarParada}
          onAlternarParada={alternarParada}
          onNavegar={setPantalla}
        />
      )}

      {pantalla === 'traductor' && <TranslateScreen frases={viaje.frases} />}

      {pantalla === 'transporte' && (
        <TransitScreen rutas={viaje.rutas} tasaYenPorMxn={viaje.presupuesto.tasaYenPorMxn} />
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

import { useState } from 'react';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav, type Pantalla } from './components/layout/BottomNav';
import { diasEjemplo, duracionEjemplo, fichaEjemplo, viaje } from './data/trip.example';
import { FichaScreen } from './features/ficha/FichaScreen';
import { PlanScreen } from './features/plan/PlanScreen';
import { TranslateScreen } from './features/translate/TranslateScreen';
import { TransitScreen } from './features/transit/TransitScreen';
import { HospedajeScreen } from './features/hospedaje/HospedajeScreen';
import { ExpensesScreen } from './features/expenses/ExpensesScreen';
import type { CiudadId, Ficha, Gasto, Parada, Plan } from './types/trip';
import { generarDias } from './lib/plan';
import { fechaCorta } from './lib/format';

/**
 * Estado de la aplicación. Vive en memoria por ahora; la persistencia en el
 * celular (localStorage con esquema versionado) llegará en la siguiente fase.
 */
export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('ficha');
  const [ficha, setFicha] = useState<Ficha>(fichaEjemplo);
  const [plan, setPlan] = useState<Plan>(() => ({
    ...duracionEjemplo,
    dias: generarDias(duracionEjemplo.inicio, duracionEjemplo.fin, diasEjemplo),
  }));
  const [diaSeleccionado, setDiaSeleccionado] = useState<number | null>(null);
  const [hechas, setHechas] = useState<Set<string>>(() => new Set());
  const [gastos, setGastos] = useState<Gasto[]>([]);

  // El día activo para Gastos es el seleccionado en el plan, o el primero.
  const diaActivo = diaSeleccionado ?? 0;
  const diaGastos = plan.dias[diaActivo];
  const etiquetaDia = diaGastos ? `Día ${diaActivo + 1} · ${fechaCorta(diaGastos.fecha)}` : 'Sin días definidos';

  /** Abre un día (o vuelve a la lista) y sube la pantalla al inicio. */
  function elegirDia(indice: number | null) {
    setDiaSeleccionado(indice);
    window.scrollTo({ top: 0 });
  }

  function cambiarDuracion(inicio: string, fin: string) {
    setPlan((p) => ({ inicio, fin, dias: generarDias(inicio, fin, p.dias) }));
    setDiaSeleccionado(null);
  }

  function actualizarDia(indice: number, cambio: { ciudad?: CiudadId; titulo?: string }) {
    setPlan((p) => ({ ...p, dias: p.dias.map((d, i) => (i === indice ? { ...d, ...cambio } : d)) }));
  }

  function agregarParada(indice: number, parada: Omit<Parada, 'id'>) {
    const nueva: Parada = { ...parada, id: `p${Date.now()}` };
    setPlan((p) => ({ ...p, dias: p.dias.map((d, i) => (i === indice ? { ...d, paradas: [...d.paradas, nueva] } : d)) }));
  }

  function eliminarParada(indice: number, id: string) {
    setPlan((p) => ({
      ...p,
      dias: p.dias.map((d, i) => (i === indice ? { ...d, paradas: d.paradas.filter((x) => x.id !== id) } : d)),
    }));
    setHechas((prev) => {
      const siguiente = new Set(prev);
      siguiente.delete(id);
      return siguiente;
    });
  }

  function alternarParada(id: string) {
    setHechas((prev) => {
      const siguiente = new Set(prev);
      if (siguiente.has(id)) siguiente.delete(id);
      else siguiente.add(id);
      return siguiente;
    });
  }

  function anadirGasto(g: Omit<Gasto, 'id' | 'dia'>) {
    setGastos((prev) => [{ ...g, id: `g${Date.now()}`, dia: diaActivo }, ...prev]);
  }

  function borrarGasto(id: string) {
    setGastos((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <div className="mx-auto min-h-dvh max-w-[480px] pb-28">
      <AppHeader />

      {pantalla === 'ficha' && <FichaScreen ficha={ficha} onCambiar={setFicha} />}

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
          gastos={gastos}
          onAnadir={anadirGasto}
          onBorrar={borrarGasto}
        />
      )}

      <BottomNav actual={pantalla} onCambiar={setPantalla} />
    </div>
  );
}

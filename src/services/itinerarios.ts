import { BACKEND_URL } from '../config/backend';
import { normalizarDatos, sinGastos, type DatosItinerario } from '../lib/itinerario';
import type { Gasto } from '../types/trip';

export type ResultadoLectura =
  | { ok: true; datos: DatosItinerario }
  | { ok: false; motivo: 'no-encontrado' | 'sin-conexion' };

export type ResultadoGuardado = 'ok' | 'clave' | 'error';

/** ¿Hay un backend configurado? Si no, todo se guarda en el dispositivo. */
export function backendConfigurado(): boolean {
  return BACKEND_URL.trim() !== '';
}

const claveLocal = (codigo: string) => `ikigai.itinerario.${codigo}`;

function leerLocal(codigo: string): DatosItinerario | null {
  try {
    const texto = localStorage.getItem(claveLocal(codigo));
    return texto ? normalizarDatos(JSON.parse(texto)) : null;
  } catch {
    return null;
  }
}

/** Lee un itinerario por su código. */
export async function leerItinerario(codigo: string): Promise<ResultadoLectura> {
  if (!backendConfigurado()) {
    const datos = leerLocal(codigo);
    return datos ? { ok: true, datos } : { ok: false, motivo: 'no-encontrado' };
  }
  try {
    const respuesta = await fetch(`${BACKEND_URL}?accion=leer&codigo=${encodeURIComponent(codigo)}`);
    const json = await respuesta.json();
    return json.ok ? { ok: true, datos: normalizarDatos(json.datos) } : { ok: false, motivo: 'no-encontrado' };
  } catch {
    return { ok: false, motivo: 'sin-conexion' };
  }
}

/** Guarda el itinerario sin los gastos. Solo el editor lo puede hacer, con su clave. */
export async function guardarItinerario(
  codigo: string,
  datos: DatosItinerario,
  clave: string,
): Promise<ResultadoGuardado> {
  const cuerpo = sinGastos(datos);
  if (!backendConfigurado()) {
    try {
      const previo = leerLocal(codigo);
      const guardar = { ...datos, ...cuerpo, gastos: previo?.gastos ?? datos.gastos };
      localStorage.setItem(claveLocal(codigo), JSON.stringify(guardar));
      return 'ok';
    } catch {
      return 'error';
    }
  }
  try {
    const respuesta = await fetch(BACKEND_URL, {
      method: 'POST',
      // text/plain evita un paso extra de permisos del navegador con Apps Script.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'guardar', codigo, clave, datos: cuerpo }),
    });
    const json = await respuesta.json();
    if (json.ok) return 'ok';
    return json.motivo === 'clave-incorrecta' ? 'clave' : 'error';
  } catch {
    return 'error';
  }
}

/** Guarda solo los gastos. No requiere clave: lo pueden hacer el editor y el cliente. */
export async function guardarGastos(codigo: string, gastos: Gasto[]): Promise<'ok' | 'error'> {
  if (!backendConfigurado()) {
    const previo = leerLocal(codigo);
    if (!previo) return 'error';
    try {
      localStorage.setItem(claveLocal(codigo), JSON.stringify({ ...previo, gastos }));
      return 'ok';
    } catch {
      return 'error';
    }
  }
  try {
    const respuesta = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'guardar_gastos', codigo, gastos }),
    });
    const json = await respuesta.json();
    return json.ok ? 'ok' : 'error';
  } catch {
    return 'error';
  }
}

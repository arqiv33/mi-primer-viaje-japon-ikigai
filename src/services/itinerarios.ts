import { BACKEND_URL } from '../config/backend';
import { normalizarDatos, type DatosItinerario } from '../lib/itinerario';

export type ResultadoLectura =
  | { ok: true; datos: DatosItinerario }
  | { ok: false; motivo: 'no-encontrado' | 'sin-conexion' };

export type ResultadoGuardado = 'ok' | 'clave' | 'error';

/** ¿Hay un backend configurado? Si no, todo se guarda en el dispositivo. */
export function backendConfigurado(): boolean {
  return BACKEND_URL.trim() !== '';
}

const claveLocal = (codigo: string) => `ikigai.itinerario.${codigo}`;

/** Lee un itinerario por su código. */
export async function leerItinerario(codigo: string): Promise<ResultadoLectura> {
  if (!backendConfigurado()) {
    try {
      const texto = localStorage.getItem(claveLocal(codigo));
      return texto ? { ok: true, datos: normalizarDatos(JSON.parse(texto)) } : { ok: false, motivo: 'no-encontrado' };
    } catch {
      return { ok: false, motivo: 'no-encontrado' };
    }
  }
  try {
    const respuesta = await fetch(`${BACKEND_URL}?accion=leer&codigo=${encodeURIComponent(codigo)}`);
    const json = await respuesta.json();
    return json.ok ? { ok: true, datos: normalizarDatos(json.datos) } : { ok: false, motivo: 'no-encontrado' };
  } catch {
    return { ok: false, motivo: 'sin-conexion' };
  }
}

/** Guarda un itinerario. Solo el editor lo puede hacer, con su clave. */
export async function guardarItinerario(
  codigo: string,
  datos: DatosItinerario,
  clave: string,
): Promise<ResultadoGuardado> {
  if (!backendConfigurado()) {
    try {
      localStorage.setItem(claveLocal(codigo), JSON.stringify(datos));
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
      body: JSON.stringify({ accion: 'guardar', codigo, clave, datos }),
    });
    const json = await respuesta.json();
    if (json.ok) return 'ok';
    return json.motivo === 'clave-incorrecta' ? 'clave' : 'error';
  } catch {
    return 'error';
  }
}

import type { Coordenada } from '../lib/pinesMapa';

export interface LugarResuelto {
  placeId: string;
  nombre: string;
  direccion: string;
  posicion: Coordenada;
}

/**
 * Busca un lugar real en Japón a través del proxy del servidor (/api/places/search).
 * Nunca llama a Places API directamente desde el navegador ni inventa coordenadas.
 */
export async function buscarLugarProxy(
  consulta: string,
  centro?: Coordenada,
): Promise<{ ok: true; lugar: LugarResuelto | null } | { ok: false; error: string }> {
  try {
    const resp = await fetch('/api/places/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: consulta, center: centro, radiusMeters: 25000 }),
    });
    const contentType = resp.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        error: 'El servicio de búsqueda de ubicaciones no está disponible en esta vista estática.',
      };
    }
    const data = await resp.json().catch(() => null);
    if (!resp.ok) {
      return { ok: false, error: data?.error || `Error al ubicar lugares (${resp.status}).` };
    }
    const primero = Array.isArray(data?.places) ? data.places[0] : null;
    if (!primero?.location) return { ok: true, lugar: null };
    return {
      ok: true,
      lugar: {
        placeId: String(primero.id ?? ''),
        nombre: String(primero.displayName?.text ?? consulta),
        direccion: String(primero.formattedAddress ?? ''),
        posicion: {
          lat: Number(primero.location.latitude),
          lng: Number(primero.location.longitude),
        },
      },
    };
  } catch {
    return {
      ok: false,
      error: 'No se pudo conectar con el servicio de búsqueda de ubicaciones.',
    };
  }
}

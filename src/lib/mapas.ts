/** Enlaces de Google Maps: maps.app.goo.gl, goo.gl/maps, google.com/maps y maps.google.com. */
const REGEX_MAPS = /https?:\/\/[^\s]*(?:maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)[^\s]*/i;

/** Primer enlace de Google Maps que aparezca en el texto, o null. */
export function enlaceMapsEnNota(texto: string): string | null {
  const m = texto.match(REGEX_MAPS);
  return m ? m[0] : null;
}

/** El texto sin el enlace de Google Maps (el enlace se muestra como tarjeta). */
export function quitarEnlaceMaps(texto: string): string {
  return texto.replace(REGEX_MAPS, '').replace(/\s+/g, ' ').trim();
}

/**
 * Nombre del lugar y dirección para mostrar un mapa.
 * Si el enlace trae el nombre (/place/…) o coordenadas (@lat,lng), se puede mostrar el mapa.
 */
export function datosMapa(url: string): { nombre: string; embed: string } {
  let nombre = 'Ver ubicación en Google Maps';
  let consulta = '';
  try {
    const u = new URL(url);
    const partes = u.pathname.split('/').filter(Boolean);
    const i = partes.indexOf('place');
    if (i >= 0 && partes[i + 1]) {
      nombre = decodeURIComponent(partes[i + 1].replace(/\+/g, ' '));
      consulta = nombre;
    }
    const q = u.searchParams.get('q') ?? u.searchParams.get('query');
    if (!consulta && q) {
      nombre = q;
      consulta = q;
    }
    const coords = u.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (!consulta && coords) consulta = `${coords[1]},${coords[2]}`;
  } catch {
    // Enlace no válido: se muestra solo el enlace.
  }
  const embed = consulta ? `https://www.google.com/maps?q=${encodeURIComponent(consulta)}&output=embed` : '';
  return { nombre, embed };
}

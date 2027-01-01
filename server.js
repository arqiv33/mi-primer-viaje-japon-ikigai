// Source: Google Maps Platform Code Assist
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err?.code !== 'ENOENT') throw err;
}

const app = express();
app.use(express.json({ limit: '10kb' }));

const toLatLng = (c) => {
  const latitude = c?.latitude ?? c?.lat;
  const longitude = c?.longitude ?? c?.lng;
  return Number.isFinite(latitude) && Math.abs(latitude) <= 90 && Number.isFinite(longitude) && Math.abs(longitude) <= 180
    ? { latitude, longitude }
    : null;
};

async function forwardMaps(res, { url, fieldMask, body }) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Falta GOOGLE_MAPS_API_KEY en el servidor.' });
  try {
    const u = new URL(url);
    const resp = await fetch(u, {
      method: body ? 'POST' : 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(fieldMask ? { 'X-Goog-FieldMask': fieldMask } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return res.status(resp.status).json({ error: data?.error?.message ?? data?.error_message ?? 'Error en Google Maps API.' });
    }
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: 'No se pudo conectar con Google Maps API.' });
  }
}

/** Búsqueda de lugares en Japón con Places API (New) para ubicar hospedajes, estaciones y puntos de interés. */
app.post('/api/places/search', (req, res) => {
  const textQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  if (!textQuery || textQuery.length > 200) {
    return res.status(400).json({ error: 'Se requiere una consulta válida (1 a 200 caracteres).' });
  }
  const radius = Math.min(Math.max(Number(req.body?.radiusMeters) || 25000, 1), 50000);
  const center = toLatLng(req.body?.center);
  return forwardMaps(res, {
    url: 'https://places.googleapis.com/v1/places:searchText',
    fieldMask: 'places.id,places.displayName,places.formattedAddress,places.location',
    body: {
      textQuery,
      languageCode: 'es',
      regionCode: 'JP',
      pageSize: 3,
      ...(center ? { locationBias: { circle: { center, radius } } } : {}),
    },
  });
});

/** Geocodificación de direcciones con Geocoding API v4. */
app.get('/api/geocode', (req, res) => {
  const address = typeof req.query?.address === 'string' ? req.query.address.trim() : '';
  if (!address || address.length > 300) {
    return res.status(400).json({ error: 'Se requiere una dirección válida (1 a 300 caracteres).' });
  }
  const u = new URL('https://geocode.googleapis.com/v4/geocode/address');
  u.searchParams.set('address.addressLines', address);
  u.searchParams.set('regionCode', 'JP');
  u.searchParams.set('languageCode', 'es');
  return forwardMaps(res, {
    url: u.toString(),
    fieldMask: 'results.placeId,results.formattedAddress,results.location,results.viewport',
  });
});

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));
app.use((req, res, next) =>
  req.method !== 'GET' || req.path.startsWith('/api/')
    ? next()
    : res.sendFile(path.join(distDir, 'index.html'), (err) => err && next()),
);

const portArg = process.argv.find((a) => a.startsWith('--port='))?.split('=')[1];
const port = Number(process.env.PORT || portArg) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
app.listen(port, host, () => console.log(`Listening on http://${host}:${port}`));

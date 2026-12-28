# Mi primer viaje a Japón · Ikigai

Webapp para planear y llevar un viaje a Japón desde el celular: ficha de la persona viajera, plan día a día, traductor de frases, transporte, hospedaje y gastos. Pensada para usarse sin internet en lo esencial.

> **Estado:** fase de interfaz. Las pantallas funcionan con datos de ejemplo ficticios. La persistencia, la lógica de presupuesto y los servicios (traducción con IA, clima, voz) llegan en las siguientes fases.

Mascota: **Iki**, el perro shiba de Ikigai. Redes sociales de Ikigai en el encabezado.

## Requisitos

- Node.js 20 o superior
- npm (se instala con Node)

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (por ejemplo `http://localhost:5173`).

Para revisar tipos y generar la versión de producción:

```bash
npm run build
npm run preview
```

## Catálogo de transporte

Las líneas y estaciones de Tokio, Osaka, Kioto, Nagoya e Hiroshima están en `src/data/catalogo-transporte.ts`. Se generaron desde los archivos `CATALOGO_MAESTRO_LINEAS_Y_ESTACIONES_*.xlsx`. Para actualizarlo, vuelve a generar ese archivo con los nuevos Excel.

## Enlaces de Google Maps en actividades

Si la nota de una actividad trae un enlace de Google Maps, la app muestra una vista previa del mapa. El mapa se carga desde Google; si el enlace es corto (maps.app.goo.gl) y no trae el nombre del lugar, se muestra solo la tarjeta con el enlace.

## Pantallas

| Pantalla | Qué hace |
|---|---|
| **Ficha** | Datos de la persona viajera: nombre, nacionalidad, servicio y Concierge, pax, menores, itinerario de vuelo, intereses, ciudades, ITINERARIO LIGHT (noches por ciudad), mapa de Japón por regiones, recomendaciones y notas. |
| **ITI FULL** (antes Plan) | La estadía sale de la llegada y la salida de la Ficha. Calendario del viaje con las actividades de cada día, coloreadas por tipo. |
| **ことば** | Frases de una sola vía, agrupadas por situación, con japonés en hiragana o katakana, romaji y botón ESCUCHAR. |
| **JRPASS** | Viabilidad del JR Pass según las rutas de Shinkansen y trenes de aeropuerto agregados, con recomendaciones de Ikigai. |
| **Hospedaje** | Hospedajes con fechas de entrada y salida, noches automáticas, ubicación de Google Maps y notas de check-in. |
| **Gastos** | Gastos por día y por categoría. Sumatoria por categoría y presupuesto estimado total del viaje, en yenes. El cliente también puede registrar gastos. |

El orden de uso es: **Ficha → Plan → resto de pantallas**. Todos los precios se manejan en yenes.

## Base de datos y enlace para el cliente

Cada itinerario tiene un código (IKG-XXXX-XXXX). Los cambios se guardan con Google Sheets y Google Apps Script. Las instrucciones paso a paso están en **backend/README.md**.

- Con la clave de edición, puedes modificar el itinerario.
- El enlace para el cliente (con `&espejo=1`) muestra el mismo itinerario en solo lectura.

## Estructura

```
src/
├── App.tsx                  Estado de la aplicación, guardado y navegación
├── config/backend.ts        Dirección del backend (Google Apps Script)
├── services/itinerarios.ts  Lectura y guardado de itinerarios
├── main.tsx                 Punto de entrada y fuentes
├── vite-env.d.ts            Declaraciones de imágenes
├── assets/                  Logotipo de Ikigai e Iki, la mascota
├── styles/globals.css       Paleta "Washi & Torii" (tokens de color)
├── types/trip.ts            Tipos: ficha, plan, días, paradas, alojamientos…
├── data/
│   ├── trip.example.ts      Datos de ejemplo (ficticios)
│   └── catalogos.ts         Intereses y aeropuertos de la ficha
├── lib/
│   ├── plan.ts              Duración del viaje y generación del plan día a día
│   └── format.ts            Fechas en español, yenes y pesos mexicanos
├── components/
│   ├── ui/                  Botón, tarjeta y tipografía
│   ├── layout/              Encabezado y barra de navegación
│   └── trip/                Cartel del día, tira de días y paradas
└── features/
    ├── ficha/               Ficha de la persona viajera
    ├── plan/                Duración, plan general y vista de día
    ├── translate/           Traductor
    ├── transit/             Transporte
    ├── hospedaje/           Hospedaje
    └── expenses/            Gastos
```

## Decisiones de diseño

- **Paleta "Washi & Torii".** Fondo `#F9F6F0`, tarjetas `#FFFFFF`, texto `#1C1E26`, texto secundario `#525866`, acción principal `#D93829`, cabeceras y navegación `#233D58`, confirmados `#3A7D5C` y bordes `#E2DDD3`. Los tonos intermedios (superficies y colores de ciudad) están marcados como derivados en `globals.css`.
- **Tipografía sin patines.** Inter para la interfaz y Noto Sans JP para el japonés. Ambas se empaquetan con la app.
- **Jerarquía por peso.** Títulos y cabeceras en 700, botones y etiquetas en 600, cuerpo en 400.
- **Divisa.** Los importes en pesos mexicanos (MXN). El yen es la moneda de origen y el tipo de cambio es una referencia editable en `trip.example.ts` (`tasaYenPorMxn`).
- **Idioma.** Español latino neutro con tuteo (tú). Se usa "celular", "boleto", "registrar" y "tomar" en lugar de las formas de España. No se usa vosotros.

## Datos del viaje y privacidad

`src/data/trip.example.ts` contiene **datos ficticios**. Es la plantilla pública del repositorio.

Los datos reales del viaje (nombre, fechas, reservas) deben ir en un archivo privado, por ejemplo `src/data/trip.private.ts`. Ese archivo está en `.gitignore`, así que no se sube a GitHub. Para usarlo, cambia el import en `App.tsx` en la fase de persistencia.

## Backend

La carpeta **backend/** contiene el código para Google Apps Script y su guía de configuración.

## Subir el proyecto a GitHub

1. Crea un repositorio **privado** en GitHub con el nombre `mi-primer-viaje-japon-ikigai`.
2. Desde la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Versión de interfaz: ficha, plan, traductor, transporte, hospedaje y gastos"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mi-primer-viaje-japon-ikigai.git
git push -u origin main
```

Después, desde cualquier equipo basta con `git clone` para empezar y `git pull` para actualizar.

## Publicar como webapp (GitHub Pages)

El workflow `.github/workflows/pages.yml` compila la app y la publica en cada `push` a `main`.

1. En GitHub, entra a **Settings → Pages**.
2. En **Build and deployment**, elige **Source: GitHub Actions**.
3. Cada cambio que subas a `main` se publica solo. La dirección será `https://TU-USUARIO.github.io/mi-primer-viaje-japon-ikigai/`.

GitHub Pages gratuito solo funciona con repositorios **públicos**. Por eso la plantilla pública usa datos ficticios. Los datos reales no deben subirse al repositorio.

## Integración continua

`.github/workflows/ci.yml` instala dependencias y compila el proyecto en cada `push` a `main` y en cada pull request. Si el build falla, GitHub lo marca en rojo.

## Hoja de ruta

1. **Interfaz** (en curso): pantallas, paleta, navegación y edición básica del plan.
2. **Dominio**: rutas, próximas salidas, presupuesto y pruebas automáticas.
3. **Persistencia**: guardado en el celular con esquema versionado.
4. **Servicios**: traducción con IA, clima, tipo de cambio y voz, a través de un Worker propio.
5. **Celular**: empaquetado con Capacitor para iOS.

## Licencia

Uso privado. Todos los derechos reservados.

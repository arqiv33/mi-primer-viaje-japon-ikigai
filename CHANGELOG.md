# Registro de cambios

## 1.4.0 · Mapa del viaje con Google Maps y pines automáticos

- Ficha, Mapa del viaje: mapa interactivo de Google Maps con pines automáticos y coloreados para hospedajes, estaciones (ITI FULL y JRPASS), puntos de interés, atracciones y ciudades.
- Mapa del viaje: filtros por categoría con contadores en vivo, filtro por día del viaje, botón Ajustar vista, tarjetas emergentes con enlace directo a Google Maps y lista sincronizada debajo del mapa.
- Mapa del viaje: selector superior para alternar entre Google Maps y el mapa de regiones en pixel art (disponible sin conexión).
- Compatible con modo cliente (?espejo=1) y extracción directa de coordenadas desde enlaces de Google Maps pegados en hospedajes o notas.

## 1.3.0 · Mapas, cambio de ciudad, caminata y dinero en Japón

- Actividades: si la nota trae un enlace de Google Maps, se muestra una vista previa del mapa. Tocar la dirección abre Google Maps en ese lugar.
- ITI FULL, ficha del día: casilla de cambio de ciudad con ciudad inicial y ciudad final. Las líneas de transporte de ambas ciudades quedan disponibles, y el calendario muestra el cambio (por ejemplo OSA>KIO).
- Nuevo tipo de actividad: Caminata a, con icono azul de persona caminando.
- Gastos: recomendaciones de dinero en Japón al principio de la pestaña.

## 1.2.0 · Shinkansen y estaciones en el formulario de transporte

- Transporte: se agrega el medio Shinkansen. Sus rutas y estaciones vienen de los catálogos de todas las ciudades.
- Transporte: para Metro, Tren JR y Tren privado, al elegir la línea aparecen la estación de salida y la de destino, con clave y nombre del catálogo.
- Transporte: en ciudades sin catálogo para un medio, aparece un aviso y las estaciones se escriben a mano.

## 1.1.0 · Catálogo de líneas y estaciones, edición de actividades

- Catálogo maestro de Tokio, Osaka, Kioto, Nagoya e Hiroshima: 1,239 estaciones y sus líneas, con las claves y los colores oficiales del Excel.
- ITI FULL: el calendario muestra solo el título de cada día.
- Actividades: se pueden editar en cualquier momento, sin volver a crearlas.
- Transporte: medios Metro, Tren JR y Tren privado. Al elegir uno, aparece la línea del catálogo y, debajo, la estación de salida y la estación de destino, cada una en su propio cuadro.
- JRPASS: las rutas de Shinkansen y de trenes JR se eligen del catálogo, con estación de salida y de destino.

## 1.0.0 · Calendario, excursiones y ITINERARIO FULL

- Ficha: calendario del viaje dentro de ITINERARIO LIGHT. Muestra la ciudad de cada día (TOK, OSA…), el día de estancia en negritas y la fecha del mes. Cambios de ciudad como TOK>OSA y excursiones como OSA-HIR.
- Ficha: AÑADIR EXCURSIÓN y CAMBIO DE CIUDAD, con el medio de transporte de cada uno.
- ITINERARIO FULL (antes Plan): calendario con las actividades coloreadas por tipo. Rojo pastel: importante. Azul pastel: transporte. Azul pastel fuerte: transporte con reserva. Verde pastel: general. Verde pastel fuerte: bajo reserva. Naranja: restaurante o comida.
- Pestañas en el orden: Ficha, ITI FULL, Hospedaje, JRPASS, Gastos, ことば.

## 0.9.0 · Mapa por regiones, ITINERARIO LIGHT y tipos de actividad

- Ficha: ITINERARIO LIGHT, con ciudad, entrada y salida por parada. Organiza automáticamente la ciudad de cada día del plan.
- Ficha: mapa de Japón en pixel art, con más detalle y dividido en las ocho regiones. Al tocar una región aparecen su nombre y sus prefecturas; al tocar una ciudad, su nombre.
- Ficha: recomendación sobre el uso personal de tickets, JR Pass, IC Card y abonos.
- Plan: tipos de actividad Importante, Alimentación y Actividad con reserva. Se quitó Camino a.
- Plan: cada tipo de actividad tiene su color: Importante rojo pastel, Transporte azul pastel, Hospedaje morado pastel, Alimentación naranja pastel y Actividad con reserva verde fuerte.
- Plan: la ciudad de cada día es editable.
- JR Pass: Tokyo Monorail incluido en las rutas de JR.
- Diseño: el azul de encabezados, barras y botones cambia a rojo pastel.
- Se eliminaron los datos de ejemplo de la aplicación.

## 0.7.0 · Gastos por día y categoría, ことば por situación

- Gastos: se registran por día (tomado del plan) y por categoría: Transporte, Tours, Museos y atracciones, Alimentación, Souvenirs y Servicios. Todo en yenes.
- Gastos: sumatoria por categoría y PRESUPUESTO ESTIMADO TOTAL DEL VIAJE (suma de todas las categorías).
- Gastos: el cliente también puede registrar gastos desde su enlace. Esto requiere actualizar el backend (ver backend/README.md).
- ことば: frases agrupadas por situación, con hiragana o katakana, romaji, pronunciación y un tip de macrones.
- JR Pass y Hospedaje: se retiraron los ejemplos; todo se captura a mano.

## 0.6.0 · JR Pass con trenes de aeropuerto y Hospedaje editable

- JR Pass: se agregan el JR Narita Express (aeropuerto de Narita), el JR Haruka (aeropuerto de Kansai) y el JR Rapid Airport (aeropuerto de Shin-Chitose, Sapporo). Al elegir uno, su costo de referencia aparece en el campo de costo, que sigue siendo editable. Todos se suman a la viabilidad del pase.
- Hospedaje: se capturan nombre, ciudad, fecha de entrada y de salida, ubicación y notas. Las noches se calculan solas. Hay un botón para buscar en Google Maps y un campo para pegar el enlace.
- Hospedaje: se agregan las notas de check-in y check-out, resguardo de maletas, coin lockers y takkyūbin.

## 0.5.0 · Plan ligado a la Ficha, ことば y JR Pass

- Plan: la estadía se calcula sola desde la llegada y la salida de la Ficha. El primer día empieza en el aeropuerto de llegada y el último termina en el de salida.
- Ficha del día: ciudad (menú con las ciudades de la Ficha), título y lista de actividades con el botón AÑADIR ACTIVIDAD.
- Actividades: punto de interés, transporte (Metro, Tren, Tren JR, Bus, Ferry, Teleférico, Funicular, con costo aproximado en yenes), hospedaje, camino a y nota libre.
- Pestaña ことば (kotoba): frases clave en japonés con romaji y botón ESCUCHAR (voz del dispositivo).
- Pestaña JR Pass: viabilidad del JR Pass por rutas de Shinkansen, con menú de líneas, registro manual y recomendaciones de Ikigai.
- Todos los precios en yenes. Se retiraron los pesos mexicanos y el conversor de Gastos.

## 0.4.0 · Mapa en pixel art, base de datos y enlace para el cliente

- Ciudades: Sapporo, Hakodate y Utsunomiya.
- Mapa en pixel art, con zoom y arrastre. Cada ciudad del viaje tiene un enlace a Google Maps.
- Código de itinerario (IKG-XXXX-XXXX) para identificar a cada cliente.
- Guardado automático en Google Sheets con Google Apps Script (ver backend/README.md).
- Enlace para el cliente en modo solo lectura. Solo el editor puede cambiar la información.

## 0.3.0 · Ficha detallada, mapa kawaii y redes sociales

- Menores de 12 años: número de menores y edad de cada uno. Los menores cuentan como pax; a partir de 12 años se cuentan como adultos. Los adultos se calculan solos.
- Atracciones con reserva especial: Acuario de Osaka, Sanrio Puroland, Legoland, Kirby Café (Fukuoka y Tokio), Pokémon Café (Osaka y Tokio), FujiQ Highland y todos los TeamLab (Borderless, Planets y Biovortex).
- Experiencias con reserva: Daikoku PA, Tren a Kawaguchiko, Bus a Shirakawago y Tren a Takayama.
- Ciudades principales: Kobe, Himeji, Takayama, Kanazawa y Ciudad Narita. Se agregó Fujiyoshida para ubicar FujiQ.
- Mapa kawaii: mar con olas, espuma en la costa, Monte Fuji y zoom con botones y arrastre. Al acercar se centra en las ciudades del viaje.
- Encabezado con los enlaces a TikTok, Instagram, Facebook y la comunidad de Facebook.
- Recomendaciones de Ikigai debajo del mapa.

## 0.2.0 · Ficha ampliada

- Tipo de servicio contratado: Itinerario Light (うめ, Ciruelo) o Itinerario Full (たけ, Bambú).
- Servicio adicional Concierge (いちご, Ichigo), en forma de interruptor.
- "Número de pax" en lugar de "número de pasajeros", con número de adultos y edad de cada uno (Pax 1: edad, Pax 2: edad…).
- Itinerario de vuelo: llegada y salida con fecha, hora y aeropuerto. Se agregó Nueva Chitose (Sapporo).
- Intereses: generales, atracciones con reserva especial (Parque Ghibli, Museo Ghibli, USJ, Museo Nintendo, Pokepark) y experiencias (TeamLab en Tokio, Osaka y Kioto).
- Ciudades principales para elegir como interés, con el mapa esquemático de Japón. Las ciudades de las atracciones elegidas aparecen solas en el mapa.
- Notas generales del cliente.

## 0.1.0 · Interfaz inicial

- Pantallas: Ficha, Plan, Traductor, Transporte, Hospedaje y Gastos.
- Ficha de la persona viajera: nombre, nacionalidad, número de pasajeros, aeropuerto y horario de llegada, e intereses principales.
- Plan: primero la duración del viaje (salida y regreso), después el plan general día a día. En cada día se elige la ciudad, se pone título y se agregan o quitan paradas.
- Paleta "Washi & Torii" como tema único, con logotipo de Ikigai y la mascota Iki.
- Divisa en pesos mexicanos (MXN); el yen se mantiene para el tipo de cambio.
- Textos en español latino neutro con tuteo.
- Pantalla "Casas" renombrada a "Hospedaje"; pantalla "Hoy" reemplazada por "Ficha".

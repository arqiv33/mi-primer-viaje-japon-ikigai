/**
 * BeJapón · Ikigai: base de datos de itinerarios.
 * Guarda cada itinerario en una hoja de Google Sheets, identificado por su código.
 *
 * - "guardar": solo el editor, con la clave. No cambia los gastos.
 * - "guardar_gastos": el editor o el cliente, sin clave. Solo cambia los gastos.
 *
 * La clave de edición NO está en este archivo: se guarda en las propiedades del
 * script (ver backend/README.md).
 */

const NOMBRE_HOJA = 'Itinerarios';

/** Lectura pública: entrega un itinerario por su código. */
function doGet(e) {
  const accion = e.parameter.accion;
  if (accion === 'leer') {
    const datos = leerItinerario(e.parameter.codigo || '');
    return respuesta(datos ? { ok: true, datos: datos } : { ok: false, motivo: 'no-encontrado' });
  }
  return respuesta({ ok: false, motivo: 'accion-no-valida' });
}

/** Escritura: guardar datos (con clave) o solo gastos (sin clave). */
function doPost(e) {
  let peticion;
  try {
    peticion = JSON.parse(e.postData.contents);
  } catch (error) {
    return respuesta({ ok: false, motivo: 'peticion-no-valida' });
  }

  if (peticion.accion === 'guardar_gastos') {
    return respuesta(guardarGastos(peticion.codigo, peticion.gastos));
  }

  if (peticion.accion !== 'guardar') {
    return respuesta({ ok: false, motivo: 'accion-no-valida' });
  }

  const claveCorrecta = PropertiesService.getScriptProperties().getProperty('CLAVE_ADMIN');
  if (!claveCorrecta || peticion.clave !== claveCorrecta) {
    return respuesta({ ok: false, motivo: 'clave-incorrecta' });
  }

  guardarDatos(peticion.codigo, peticion.datos);
  return respuesta({ ok: true });
}

/** Guarda los datos del itinerario conservando los gastos que ya estaban guardados. */
function guardarDatos(codigo, datos) {
  const existente = leerItinerario(codigo);
  datos.gastos = existente && Array.isArray(existente.gastos) ? existente.gastos : [];
  escribirItinerario(codigo, datos);
}

/** Guarda solo los gastos del itinerario. */
function guardarGastos(codigo, gastos) {
  const existente = leerItinerario(codigo);
  if (!existente) {
    return { ok: false, motivo: 'no-encontrado' };
  }
  existente.gastos = Array.isArray(gastos) ? gastos : [];
  escribirItinerario(codigo, existente);
  return { ok: true };
}

function hoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(NOMBRE_HOJA);
  if (!h) {
    h = libro.insertSheet(NOMBRE_HOJA);
    h.appendRow(['codigo', 'datos', 'actualizado']);
  }
  return h;
}

function leerItinerario(codigo) {
  const filas = hoja().getDataRange().getValues();
  for (let i = 1; i < filas.length; i++) {
    if (filas[i][0] === codigo) {
      return JSON.parse(filas[i][1]);
    }
  }
  return null;
}

function escribirItinerario(codigo, datos) {
  const h = hoja();
  const filas = h.getDataRange().getValues();
  const texto = JSON.stringify(datos);
  for (let i = 1; i < filas.length; i++) {
    if (filas[i][0] === codigo) {
      h.getRange(i + 1, 2, 1, 2).setValues([[texto, new Date()]]);
      return;
    }
  }
  h.appendRow([codigo, texto, new Date()]);
}

function respuesta(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}

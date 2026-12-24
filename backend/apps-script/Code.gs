/**
 * BeJapón · Ikigai: base de datos de itinerarios.
 * Guarda cada itinerario en una hoja de Google Sheets, identificado por su código.
 *
 * La clave de edición NO está en este archivo: se guarda en las propiedades del
 * script (ver backend/README.md). Solo quien conozca esa clave puede guardar cambios.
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

/** Escritura protegida: solo guarda si la clave es correcta. */
function doPost(e) {
  let peticion;
  try {
    peticion = JSON.parse(e.postData.contents);
  } catch (error) {
    return respuesta({ ok: false, motivo: 'peticion-no-valida' });
  }
  if (peticion.accion !== 'guardar') {
    return respuesta({ ok: false, motivo: 'accion-no-valida' });
  }
  const claveCorrecta = PropertiesService.getScriptProperties().getProperty('CLAVE_ADMIN');
  if (!claveCorrecta || peticion.clave !== claveCorrecta) {
    return respuesta({ ok: false, motivo: 'clave-incorrecta' });
  }
  guardarItinerario(peticion.codigo, peticion.datos);
  return respuesta({ ok: true });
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

function guardarItinerario(codigo, datos) {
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

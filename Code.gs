function doPost(e) {
  // Cierre: viernes 25 de diciembre, 1:00 PM (hora de Honduras)
  if (new Date() >= new Date("2026-12-25T13:00:00-06:00")) return responder(false);

  const bloqueo = LockService.getScriptLock();
  bloqueo.waitLock(10000);

  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(["Fecha", "Nombre", "Asistencia", "Grupo"]);
    }
    hoja.getRange("D1").setValue("Grupo");

    let nombre = String(e.parameter.nombre || "").trim().slice(0, 80);
    // Evita que el texto se ejecute como fórmula
    if (/^[=+\-@]/.test(nombre)) nombre = "'" + nombre;

    const grupo = String(e.parameter.grupo || "").slice(0, 60).replace(/^[=+\-@]/, "");

    if (!nombre || !grupo) return responder(false);
    hoja.appendRow([new Date(), nombre, "Sí", grupo]);
    return responder(true);
  } finally {
    bloqueo.releaseLock();
  }
}

function responder(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}

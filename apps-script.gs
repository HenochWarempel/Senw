/**
 * Ontvangt albums vanuit "Suske & Wiske en de Doldwaze Database" en werkt blad "Collectie" bij.
 * Kolommen: Datum | Reeks | Nr | Titel | Jaar | Aantal | Bijzonderheden (kolom G) | Actie
 */
const BLAD = "Collectie";

function doPost(e) {
  const r = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(BLAD) || SpreadsheetApp.getActive().insertSheet(BLAD);
    if (sh.getLastRow() === 0) sh.appendRow(["Datum","Reeks","Nr","Titel","Jaar","Aantal","Bijzonderheden","Actie"]);
    const vals = sh.getDataRange().getValues();
    let rij = -1;
    for (let i = 1; i < vals.length; i++) {
      if (String(vals[i][1]) === String(r.reeks) && String(vals[i][2]) === String(r.nr)) { rij = i + 1; break; }
    }
    if (r.actie === "verwijderen") {
      if (rij > 0) sh.deleteRow(rij);
    } else {
      const regel = [r.datum, r.reeks, r.nr, r.titel, r.jaar, r.aantal, r.opmerking, r.actie];
      if (rij > 0) sh.getRange(rij, 1, 1, regel.length).setValues([regel]);
      else sh.appendRow(regel);
    }
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

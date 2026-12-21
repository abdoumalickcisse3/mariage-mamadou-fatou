// Collecte des confirmations de présence dans une Google Sheet.
// 1. Créer une Google Sheet, puis Extensions > Apps Script, et coller ce code.
// 2. Déployer > Nouveau déploiement > Application Web :
//    Exécuter en tant que : Moi ; Qui a accès : Tout le monde.
// 3. Copier l'URL de l'application Web dans SHEETS_URL (index.html).
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date', 'Nom', 'Présence', 'Personnes', 'Message']);
    sheet.getRange('G1').setValue('Total invités confirmés');
    sheet.getRange('G2').setFormula('=SUMIF(C:C,"oui",D:D)');
  }
  const p = e.parameter;
  sheet.appendRow([new Date(), p.nom || '', p.presence || '', Number(p.personnes) || 0, p.message || '']);
  return ContentService.createTextOutput('ok');
}

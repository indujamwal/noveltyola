/**
 * Novelty Ola – live prices for www.noveltyola.com
 * Reads the "Price List" tab of the OLA - Master Sheet and gives the website
 * ONLY the model names (column A) and the lowest Effective Ex-showroom Price (column E)
 * for each model. Nothing else from the Master Sheet is shared.
 */
const PRICE_SHEET_ID = '1MB2qi-TwAHFf9oBOY6zZXlKbEHenUFSVKyfQrFyzuFo';
const PRICE_TAB = 'Price List';

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || '';
  if (action !== 'prices') return ContentService.createTextOutput('ok');

  const cache = CacheService.getScriptCache();
  let json = cache.get('prices');
  if (!json) {
    const rows = SpreadsheetApp.openById(PRICE_SHEET_ID).getSheetByName(PRICE_TAB).getDataRange().getValues();
    const prices = {};
    rows.slice(1).forEach(r => {
      const key = String(r[0] || '').toLowerCase().replace(/^ola\s+/, '').replace(/\s*plus\b/g, '+').replace(/\s+/g, ' ').trim();
      const price = Number(String(r[4]).replace(/[^\d.]/g, ''));      // column E
      if (key && price > 0 && (!prices[key] || price < prices[key])) prices[key] = price;
    });
    json = JSON.stringify({ prices: prices, updated: new Date().toISOString() });
    cache.put('prices', json, 300);   // website sees sheet changes within 5 minutes
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor to check what the website will receive. */
function testPrices() {
  CacheService.getScriptCache().remove('prices');
  console.log(doGet({ parameter: { action: 'prices' } }).getContent());
}

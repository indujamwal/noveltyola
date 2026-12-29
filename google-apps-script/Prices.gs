/**
 * Novelty Ola – live prices for www.noveltyola.com
 * Reads the "Price List" tab of the OLA - Master Sheet and gives the website
 * ONLY the model names (column A), variant names (column B) and the Effective Ex-showroom
 * Price (column E). Nothing else from the Master Sheet is shared.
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
    const prices = {}, variants = {};
    rows.slice(1).forEach(r => {
      const model = String(r[0] || '').trim();
      const key = model.toLowerCase().replace(/^ola\s+/, '').replace(/\s*plus\b/g, '+').replace(/\s+/g, ' ').trim();
      const price = Number(String(r[4]).replace(/[^\d.]/g, ''));      // column E
      if (!key || !(price > 0)) return;
      if (!prices[key] || price < prices[key]) prices[key] = price;
      const name = String(r[1] || '');                                   // column B: variant
      const m = name.match(/(\d+(?:\.\d+)?)\s*kwh/i);
      const kwh = m ? Number(m[1]) : null;
      const label = kwh ? kwh + ' kWh' : (name.replace(model, '').replace(/3rd gen/i, '').trim() || 'Standard');
      (variants[key] = variants[key] || []).push({ label: label, kwh: kwh, price: price });
    });
    Object.keys(variants).forEach(k => {                                // drop rows without a battery size that repeat another row's price
      const list = variants[k];
      variants[k] = list.filter(v => v.kwh || !list.some(o => o !== v && o.kwh && o.price === v.price))
                        .sort((a, b) => a.price - b.price);
    });
    json = JSON.stringify({ prices: prices, variants: variants, updated: new Date().toISOString() });
    cache.put('prices', json, 300);   // website sees sheet changes within 5 minutes
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor to check what the website will receive. */
function testPrices() {
  CacheService.getScriptCache().remove('prices');
  console.log(doGet({ parameter: { action: 'prices' } }).getContent());
}

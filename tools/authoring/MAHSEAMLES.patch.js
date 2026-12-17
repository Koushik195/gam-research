// MAHSEAMLES: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (as NHPC.patch.js found):
// the value under Mar 2026 (22% / 17%) is FY25's and FY26's sits under TTM (25% / 19%). Check: FY26 tax Rs238 cr on
// PBT Rs939 cr = 25%; dividend Rs10 on EPS Rs52.34 = 19%; FY22 tax is -35% (PBT Rs511 cr, profit Rs692 cr: deferred-tax
// credit on the United Seamless Tubulaar merger), which Screener shows under Mar 2023. Both rows are moved one column back.
// No minority or share-count fix is needed: FY26 profit Rs701 cr / EPS Rs52.34 = 13.39 cr shares (13.40 cr in issue).
// Usage: node tools/authoring/MAHSEAMLES.patch.js (prints the check).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MAHSEAMLES.patch.js: annual Tax % and Dividend Payout % rows moved one column back. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const j = pl.periods.indexOf('Mar 2026'), pbt = pl.rows['Profit before tax'][j], np = pl.rows['Net Profit'][j];
  const trueTax = Math.round((pbt - np) / pbt * 100);
  if (pl.rows['Tax %'][j] !== trueTax && pl.rows['Tax %'][j + 1] === trueTax) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'MAHSEAMLES', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 tax %', pl.rows['Tax %'][i], 'payout %', pl.rows['Dividend Payout %'][i], 'FY22 tax %', pl.rows['Tax %'][pl.periods.indexOf('Mar 2022')], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

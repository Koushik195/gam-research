// TRIDENT: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 22% / 50%; FY26's 27% / 68% sits under TTM; checked against the annual report: FY26 tax
//    Rs142.8 cr on PBT Rs519.9 cr = 27.5%, dividend Rs254.8 cr on profit Rs377.1 cr = 67.6%). Re-aligned.
// 2. FY26 EPS to four decimals on the shares in issue (509.5956 cr of Re1; AR FY26 note 36), so the engine's share
//    count (FY26 profit / EPS) is 509.6 cr and not 377 / 0.74 = 509.5 cr. No minorities (nil at Mar-2026), no share
//    issue since. Excel reads the raw file and so uses 509.5 cr: a 0.03% difference, inside its rounding.
// Usage: node tools/authoring/TRIDENT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const SHARES = 509.5956; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'TRIDENT.patch.js: Tax % and Dividend Payout % rows re-aligned (one column late in the fetch); FY26 EPS to four decimals on 509.5956 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('TRIDENT patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'TRIDENT', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'Tax %', pl.rows['Tax %'].slice(-4).join('|'), 'payout', pl.rows['Dividend Payout %'].slice(-4).join('|'));
}

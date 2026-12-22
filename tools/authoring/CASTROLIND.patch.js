// CASTROLIND: in-memory fix to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch: the value under
//    Dec 2025 is CY24's (Tax 26%; payout 149%) and CY25's sits under TTM (26% / 91%). Check against the annual reports:
//      Tax %  CY22 (1,093 - 815) / 1,093 = 25%; CY23 (1,181 - 864) / 1,181 = 27%; CY24 26.3%; CY25 332.38 / 1,282.31 = 25.9%
//      Payout CY20 5.50 / 5.89 = 93%; CY21 5.50 / 7.66 = 72%; CY22 6.50 / 8.24 = 79%; CY23 7.50 / 8.74 = 86%;
//             CY24 13.00 / 9.37 = 139% (incl. ₹4.50 special for Castrol's 125th year; Screener shows 149);
//             CY25 8.75 / 9.60 = 91% (interim 3.50 + final 5.25)
//    Both rows are shifted back one column; CY24 payout set to the AR-based 139%.
// 2. Not patched: the CY25 exceptional charge (₹22.53 cr, new Labour Codes) that Screener nets into "Other Income"
//    (₹45 cr = AR other income ₹67.43 cr less ₹22.53 cr; Q4CY25 other income -₹9 cr). It is 1.7% of CY25 PBT before it (₹0.17 of EPS after tax), so the
//    P/E median is left on reported EPS (₹9.60; ₹9.77 before the charge) and the gap is shown as a sensitivity.
// 3. Not used anywhere: the Sep-2026 quarter and the TTM column (after the 30-Sep-2026 as-of date; the engine freezes them out).
// Shares: 98.91 crore (98,91,22,384 of ₹5; unchanged since the 2017 bonus).
// Usage: node tools/authoring/CASTROLIND.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'CASTROLIND', 'screener.json');
const SHARES = 98.9122384;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CASTROLIND.patch.js: annual Tax % and Dividend Payout % shifted back one column (Screener lag); CY24 payout = 139% (AR). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const j24 = pl.periods.indexOf('Dec 2024'), j25 = pl.periods.indexOf('Dec 2025');
  if (j24 < 0 || j25 < 0) throw new Error('CASTROLIND patch: no Dec 2024 / Dec 2025 column');
  if (pl.rows['Dividend Payout %'][j25] !== 149) throw new Error('CASTROLIND patch: payout row no longer lagged as expected; re-check before shifting');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j24] = 139;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-6).join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'EPS in Rs']) console.log(k, pl.rows[k].slice(-6).join(' | '));
}

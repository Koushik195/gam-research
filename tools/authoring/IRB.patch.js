// IRB: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Share count. Screener rounds FY26 EPS to Rs0.70; profit Rs850 cr / 0.70 gives 1,214 cr shares, but 1,207.8 cr are in
//    issue after the 1:1 bonus allotted on 2-Apr-2026 (annual report FY26, note 35: 12,078,000,000 shares). FY26 EPS is set
//    to profit / 1,207.8 cr (Rs0.704) so the engine's share count is exact. Screener's per-share history is already
//    adjusted for the 2023 split (Rs10 to Re1) and the 2026 bonus (FY25 EPS Rs5.37 = Rs6,481 cr / 1,207.8 cr).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's 6% / 3%; FY26's 32% sits under TTM). Re-aligned as NHPC.patch.js does. FY26 payout = Rs187 cr of dividends
//    (Q4FY26 call) / Rs850 cr = 22%.
// Nothing else is changed: no minorities, and the Dec-2024 fair-value gain (Rs5,804 cr after deferred tax, inside FY25
// "Other Income" and net profit on Screener) is left as reported and explained in the report.
// Usage: node tools/authoring/IRB.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'IRB', 'screener.json');
const SHARES = 1207.8; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IRB.patch.js: FY26 EPS on 1,207.8 cr shares; Tax % and Dividend Payout % re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('IRB patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 22;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k, pl.rows[k].slice(-4).join(' | '));
  console.log('implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(1));
}

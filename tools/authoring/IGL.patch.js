// IGL: put Screener's consolidated "Net Profit" on the attributable basis (profit for EPS). Applied in memory by
// src/model.js on every build (a fresh Screener fetch cannot undo it). Basis is unchanged: consolidated.
// Why: Screener's "Net Profit" is profit BEFORE minorities (FY26 ₹1,544 cr) while "EPS in Rs" (₹11.07) is on profit
// attributable to owners (₹1,549.62 cr; AR FY26 consolidated P&L: the 51% subsidiary IGL Genesis Technologies made a
// loss, so minorities were −₹6.11 cr). The engine infers shares as Net Profit ÷ EPS, which gives 139.5 cr instead of
// the actual 140.0 cr (after the 1:1 bonus of Feb-2025). We replace the annual (and, where Screener gives it, the
// quarterly) Net Profit with Screener's own "Profit for EPS" schedule. Originals are kept under _gamPatch.
// Usage (check only): node tools/authoring/IGL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'IGL', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) continue; // a tab without the schedule keeps its reported row
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('patched tabs', Object.keys(S._gamPatch.original).join(', '), '| FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2));
}

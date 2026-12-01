// AEGISVOPAK: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs342 cr) while "EPS in Rs" is AFTER
// them (Rs2.80). The engine infers shares as Net Profit / EPS, which would give ~122 cr shares instead of the real 110.80 cr
// (equity capital Rs1,107.99 cr of Rs10 shares, Q4FY26 presentation). AVTL's minorities: 25% of Hindustan Aegis LPG
// (consolidated from Jan-2026, restated back to FY25) and the outside holders of Aegis Terminal (Pipavav) Ltd, the ammonia
// company (Itochu 10%). Screener minority share: FY25 Rs24 cr, FY26 Rs31 cr, Q1FY27 Rs3 cr. We replace the row with
// Screener's own "Profit for EPS" schedule (= profit attributable to owners), as UPL / MOTHERSON / AEGISLOG patches do.
// FY26: 310 / 2.80 = 110.7 cr shares. EPS needs no patch. Applied in memory by src/model.js on every build (patchRaw); the
// original row is kept under _gamPatch. No balance-sheet change (Excel reads raw screener.json; brief: avoid BS patches).
// Usage (check only): node tools/authoring/AEGISVOPAK.patch.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISVOPAK', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`AEGISVOPAK patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Second correction: drop the pre-JV shell years (Mar 2016/2018/2021 standalone and Mar 2022, all ~zero: AVTL was formed in
  // Nov-2021 and FY23 is its first operating year). Left in, the Excel Model sheet divides by zero revenue in its unguarded
  // history growth formulas (56 #DIV/0! cells). Forecasts are unaffected (base year FY26); schedules are matched by period name.
  keep.droppedPeriods = {};
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab]; if (!T) continue;
    const ok = T.periods.map(p => !/^Mar (2016|2018|2021|2022)/.test(p));
    keep.droppedPeriods[tab] = T.periods.filter((_, i) => !ok[i]);
    T.periods = T.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => ok[i]);
  }
  // Third correction: FY23 profit is a loss of Rs0.07 cr (AR FY26 five-year table: PAT (0.07); Q1FY27 presentation: -Rs0.75 mn),
  // which Screener rounds to 0. A zero breaks the Excel ratio FCF / net profit (#DIV/0!); we use the reported figure.
  const pl = S.tables['profit-loss'], j23 = pl.periods.indexOf('Mar 2023');
  if (j23 >= 0 && pl.rows['Net Profit'][j23] === 0) { keep.fy23Pat = 0; pl.rows['Net Profit'][j23] = -0.07; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => { if (/Mar 202[3-6]/.test(p)) console.log(p, 'NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)); });
}

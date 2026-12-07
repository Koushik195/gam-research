// Dalmia Bharat: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Dalmia consolidates Dalmia Cement (North East) Ltd at ~95%, so Screener's consolidated "Net Profit" row is profit
// BEFORE minorities (FY26 ₹1,157 cr) while "EPS in Rs" is AFTER minorities (₹60.73 on ₹1,139 cr). The engine infers shares
// as Net Profit ÷ EPS, which gives 19.05 cr instead of the real 18.76 cr (AR FY26 note 15: 18,75,65,953). We replace the row
// with Screener's own "Profit for EPS" schedule (= PATMI), as UPL/MOTHERSON/ULTRACEMCO/JKCEMENT do. The original row is kept
// under _gamPatch.
// Applied in memory by src/model.js on every build; the screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'DALBHARAT', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`DALBHARAT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Second correction (AEGISVOPAK precedent): drop Mar 2015-2018. FY15-16 are empty standalone placeholders (all zeros, which
  // make the Excel Model sheet's unguarded history growth formulas divide by zero) and FY17-18 belong to the pre-2019
  // restructuring entity (equity capital ₹6,654 cr; EPS ₹8,800 / ₹58,400). Forecasts (base FY26) and the valuation history
  // (from Apr-2021, using FY19 onwards) are unaffected; schedules are matched by period name.
  keep.droppedPeriods = {};
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab]; if (!T) continue;
    const ok = T.periods.map(p => !/^Mar (2015|2016|2017|2018)/.test(p));
    keep.droppedPeriods[tab] = T.periods.filter((_, i) => !ok[i]);
    T.periods = T.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => ok[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

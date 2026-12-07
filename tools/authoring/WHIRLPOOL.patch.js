// WHIRLPOOL: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs295 cr) while "EPS in Rs" is AFTER
// minorities (Rs23.15). The engine infers shares as Net Profit / EPS, which gives 12.74 cr shares instead of the real
// 12.687 cr (12,68,71,830 shares of Rs10, AR FY26). The minority was the 12.75% of Elica PB Whirlpool Kitchen Appliances held by
// others from Sep-2021 until Whirlpool of India bought it in two steps (9.56% on 19-Sep-2024, 3.18% on 10-Mar-2026; AR FY25,
// AR FY26): non-controlling interest Rs155 cr at Mar-2024, Rs41 cr at Mar-2025, nil at Mar-2026; minority share of profit
// Rs2-7 cr a year FY23-FY26, nil from Q1FY27. We replace the row with Screener's own
// "Profit for EPS" schedule (= PATMI), as UPL.patch.js / ASIANPAINT.patch.js do. Forecasts carry no minority.
// Applied in memory by src/model.js on every build (patchRaw); the file on disk is never changed.
// Usage: node tools/authoring/WHIRLPOOL.patch.js   (prints the check only)
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'WHIRLPOOL', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`WHIRLPOOL patch: no Profit for EPS schedule for ${tab}`);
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
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '(actual 12.687)');
}

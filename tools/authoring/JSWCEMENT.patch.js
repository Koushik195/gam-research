// JSW Cement: put Screener's "Net Profit" on the attributable basis and pin the share count (in-memory, idempotent).
// 1) Attributable profit. JSW Cement consolidates Shiva Cement (66.23%, listed on BSE, loss-making: FY26 loss ₹125.5 cr, AR
//    FY26 Form AOC-1), so Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 −₹799 cr) while the
//    minorities absorb part of Shiva's losses (FY26 ₹42 cr). We replace the row with Screener's own "Profit for EPS"
//    schedule (= profit to owners; FY26 −₹756 cr, Q1FY27 ₹161 cr), as UPL / ULTRACEMCO / JKCEMENT do.
// 2) Share count. The engine infers shares as FY26 Net Profit ÷ EPS. Screener's FY26 EPS (−5.55) is rounded, which gives
//    136.2 cr. The real count on 30-Sep-2026 is 1,36,33,64,936 issued shares (AR FY26 note 19: 98.6 cr before the IPO +
//    23.57 cr from the CCPS conversion on 24-Jul-2025 + 10.88 cr fresh issue in Aug-2025; 2.21 cr of them held by the ESOP
//    trust; PL's Q1FY27 note: 1,363.37 mn shares outstanding). We restate FY26 EPS unrounded on 136.34 cr so that every
//    forecast EPS and the target use the full issued count (treasury shares in the ESOP trust are counted: they are
//    reserved for employee options and are dilutive).
// Applied in memory by src/model.js on every build; the screener.json file itself is never edited (originals under _gamPatch).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWCEMENT', 'screener.json');
const SHARES = 136.3364936; // crore, issued and fully paid at 31-Mar-2026, unchanged to 30-Sep-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (after minorities); FY26 EPS restated unrounded on 136.34 cr issued shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JSWCEMENT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i].toFixed(4), 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

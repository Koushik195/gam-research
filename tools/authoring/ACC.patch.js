// ACC: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// ACC changed its year-end from December to March after the Adani takeover (FY23 = 15 months, Jan-2022 to Mar-2023).
// Screener calls that P&L period 'Mar 2023 15m' while the balance sheet, cash flow, ratios and schedules call it 'Mar 2023',
// so the engine would drop the FY23 balance-sheet and cash-flow values (and Excel's FY23 debt/equity would divide by zero).
// We align the labels (LINDEINDIA.patch.js / AMBUJACEM.patch.js precedent). Labels only; values unchanged.
// No profit patch: non-controlling interests are ₹4 cr (Bulk Cement Corporation's 5.35% outside stake), so Screener's
// "Net Profit" equals "Profit for EPS" (FY26 ₹2,137 cr = ₹113.80 × 18.78 cr shares). No share-count patch: 18,77,87,263 shares,
// unchanged since 2022; the merger shares (3.28 Ambuja per ACC) are issued by Ambuja, not ACC.
// The screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ACC', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const OLD = 'Mar 2023', NEW = 'Mar 2023 15m';
  for (const [k, t] of Object.entries(S.tables || {})) if (k !== 'profit-loss' && k !== 'quarters') t.periods = t.periods.map(p => (p === OLD ? NEW : p));
  for (const [sec, o] of Object.entries(S.schedules || {})) {
    if (sec === 'quarters') continue;
    for (const par of Object.values(o || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object' && OLD in item) { item[NEW] = item[OLD]; delete item[OLD]; }
  }
  S._gamPatch = { note: 'FY23 (15-month) labels aligned across tables and schedules. Values unchanged.', fetchedAt: S.fetchedAt };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  console.log('balance-sheet periods:', S.tables['balance-sheet'].periods.join(' | '));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

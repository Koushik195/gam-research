// SIEMENS: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. The screener.json file is never edited.
// Siemens Ltd moved from a September to a March year-end: the period after FY25 (Oct-2024 to Sep-2025) was an 18-month
// financial year, 1-Oct-2024 to 31-Mar-2026 (AR 2024-26; Q6 FY2026 analyst presentation, 28-May-2026). Screener shows it as
// 'Mar 2026 18m' in the P&L, and the engine would use those 18 months as the FY26 base for FY27E growth.
// What we do (the engine is built on March years, FY27E = Apr-2026 to Mar-2027, the first full March year):
//  1. P&L: the 'Mar 2026 18m' column becomes 'Mar 2026' = the twelve months Apr-2025 to Mar-2026, the SUM OF THE FOUR
//     REPORTED QUARTERS Jun-2025, Sep-2025, Dec-2025 and Mar-2026 (Screener quarterly table; continuing operations as restated
//     in the Q1FY27 filing, i.e. excluding the Energy business demerged in 2025 and the Low Voltage Motors business sold on
//     1-Jun-2026; net profit includes discontinued operations, as Screener reports it). The 18-month column equals the six
//     quarters Dec-2024 to Mar-2026 exactly (revenue ₹24,846 cr, net profit ₹2,754 cr), which is how we know the quarters tie.
//     Ratios (OPM, tax rate) are recomputed from the sums; the dividend payout uses the ₹/share declared for the period.
//  2. P&L line-item schedules keyed 'Mar 2026' (18-month values) are replaced the same way from the quarterly schedules
//     (cost percentages sales-weighted; amounts summed). The original 18-month values are kept under _gamPatch.
//  3. Balance sheet 'Mar 2026' (31-Mar-2026, audited) is the FY26 year-end: unchanged. Cash flow 'Mar 2026' is the 18-month
//     statement (no 12-month cash flow is published): unchanged and flagged in the report.
//  4. Earlier years keep Screener's September labels (Sep15 ... Sep25), as ACC/LINDEINDIA keep their December years. Sep24 and
//     Sep25 revenue are continuing operations (ex-Energy); Sep15-Sep23 include Energy. Sep25 (Oct-24 to Sep-25) overlaps FY26
//     (Apr-25 to Mar-26) by six months, so the engine's FY26 growth rates are not like-for-like (flagged in the notes).
// Excel limitation: the workbook reads Screener's raw schedules, so its FY26 'other income' split shows the 18-month values
// (history only; forecasts and the target price do not use them).
const FY = ['Jun 2025', 'Sep 2025', 'Dec 2025', 'Mar 2026'];

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  const j = pl.periods.indexOf('Mar 2026 18m');
  if (j < 0) return S;
  const qi = FY.map(p => q.periods.indexOf(p));
  if (qi.some(i => i < 0)) throw new Error('SIEMENS.patch: FY26 quarters missing');
  const keep = { note: 'FY26 = Apr-2025 to Mar-2026, built from the four reported quarters (replaces the 18-month column). Balance sheet unchanged.', fetchedAt: S.fetchedAt, original18m: {} };
  const qsum = k => Math.round(qi.reduce((s, i) => s + (q.rows[k][i] || 0), 0) * 100) / 100;
  const set = (k, v) => { if (pl.rows[k]) { keep.original18m[k] = pl.rows[k][j]; pl.rows[k][j] = v; } };
  const sales = qsum('Sales'), exp = qsum('Expenses'), op = qsum('Operating Profit'), pbt = qsum('Profit before tax'), np = qsum('Net Profit'), eps = qsum('EPS in Rs');
  const prevSales = pl.rows.Sales[j - 1];
  set('Sales', sales); set('Expenses', exp); set('Operating Profit', op); set('OPM %', Math.round(op / sales * 100));
  set('Other Income', qsum('Other Income')); set('Interest', qsum('Interest')); set('Depreciation', qsum('Depreciation'));
  set('Profit before tax', pbt); set('Tax %', Math.round((pbt - np) / pbt * 100)); set('Net Profit', np); set('EPS in Rs', eps);
  set('Sales growth', Math.round((sales / prevSales - 1) * 100));
  if (pl.rows['Dividend Payout %']) set('Dividend Payout %', PAYOUT_FY26);
  pl.periods[j] = 'Mar 2026';
  // line-item schedules
  const sq = S.schedules.quarters, sp = S.schedules['profit-loss'];
  const w = qi.map(i => q.rows.Sales[i]), wt = w.reduce((s, x) => s + x, 0);
  for (const [par, o] of Object.entries(sp)) for (const [item, v] of Object.entries(o)) {
    if (!v || typeof v !== 'object' || !('Mar 2026' in v)) continue;
    const src = sq?.[par]?.[item]; if (!src) continue;
    keep.original18m[`${par}/${item}`] = v['Mar 2026'];
    const vals = FY.map(p => src[p]);
    if (vals.some(x => typeof x !== 'number')) { v['Mar 2026'] = null; continue; }
    v['Mar 2026'] = /%/.test(item) ? (/Growth/.test(item) ? null : Math.round(vals.reduce((s, x, k) => s + x * w[k], 0) / wt * 10) / 10) : Math.round(vals.reduce((s, x) => s + x, 0) * 100) / 100;
  }
  S._gamPatch = keep;
  return S;
}

// FY26 dividend payout: final dividend for the 18-month period declared ₹/share ÷ FY26 EPS is not a clean ratio (the dividend
// covers 18 months); we show the 18-month payout Screener reports (dividend ÷ 18-month EPS).
const PAYOUT_FY26 = 23;

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'SIEMENS', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(pl.periods.join(' | '));
  for (const k of Object.keys(pl.rows)) console.log(k, pl.rows[k][i], '(18m:', S._gamPatch.original18m[k], ')');
  console.log('implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

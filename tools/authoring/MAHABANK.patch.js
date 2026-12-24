// MAHABANK: in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. FY24 tax. In Screener's annual FY24 column the ₹304 cr income-tax provision sits inside "Expenses" (provisions and
//    contingencies incl. tax), so "Profit before tax" equals net profit (₹4,072 cr). The lender engine reads Expenses as
//    opex + provisions (excl. tax), so FY24 opex would be overstated by ₹304 cr. We move it out: Expenses −304,
//    PBT +304 (Q4FY24 investor presentation p.12: provisions & contingencies ₹3,646 cr, provision for taxes ₹304 cr,
//    operating profit ₹8,005 cr). FY19-FY22 show the same lumping but are before our provisions history (no effect on
//    ratios we show); left as fetched.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (FY23's 24% tax sits under FY24;
//    FY26's payout under TTM) — realigned as NHPC.patch.js does. FY24 tax % recomputed after point 1 (304 ÷ 4,376 = 7%).
//    FY26 payout = DPS ₹2.20 (interim ₹1.00 + final ₹1.20; Angel One 20-Apr-2026) ÷ EPS ₹9.12 = 24% (Screener's 13%
//    counts only the final dividend).
// Shares: 769.16 cr (AR FY26); Screener FY26 profit ÷ EPS gives 769.4 cr: no share-count patch needed. Market Cap on
// Screener (₹66,763 cr at ₹86.8) implies 769.2 cr: no issue after 30-Sep-2026 to correct.
const FY24_TAX = 304;
// 3. Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results): Screener's price series is
//    weekly and has no 27-Oct point, so the NSE close that day (₹80.00) is inserted from Screener's daily series
//    (api/company/397/chart/?q=Price&days=365, fetched 22-Dec-2026). Points after an as-of are dropped by src/model.js.
const DAILY = [['2026-10-27', 80.0]];

function patchRaw(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'];
  const keep = { note: 'MAHABANK.patch.js: FY24 tax moved out of Expenses; Tax % and Dividend Payout % realigned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const j = pl.periods.indexOf('Mar 2024'), k26 = pl.periods.indexOf('Mar 2026');
  if (j < 0 || k26 < 0) throw new Error('MAHABANK patch: missing Mar 2024 / Mar 2026 column');
  keep.original.fy24 = { Expenses: pl.rows.Expenses[j], pbt: pl.rows['Profit before tax'][j] };
  if (pl.rows['Profit before tax'][j] === pl.rows['Net Profit'][j]) {
    pl.rows.Expenses[j] -= FY24_TAX;
    pl.rows['Profit before tax'][j] += FY24_TAX;
    if (pl.rows['Financing Profit']) pl.rows['Financing Profit'][j] += FY24_TAX;
  }
  for (const key of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[key]; if (!r) continue; keep.original[key] = r.slice();
    pl.rows[key] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j] = Math.round(FY24_TAX / pl.rows['Profit before tax'][j] * 100);
  pl.rows['Dividend Payout %'][k26] = Math.round(2.2 / pl.rows['EPS in Rs'][k26] * 100);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'MAHABANK', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Revenue', 'Interest', 'Expenses', 'Other Income', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.periods.slice(-6).map((p, i) => pl.rows[k][pl.periods.length - 6 + i]).join(' | '));
}

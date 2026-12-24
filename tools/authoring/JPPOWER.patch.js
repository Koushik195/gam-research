// Jaiprakash Power Ventures: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Shares. The engine fixes the share count at FY26 profit ÷ EPS (₹451 cr ÷ ₹0.66 = ~683 cr). Shares in issue are
//    685,34,58,827 (AR FY26 directors' report §6; unchanged since Jan-2020). We set FY25/FY26 EPS to profit ÷ 685.346 cr.
//    The company's own EPS (₹0.48 standalone / ₹0.49 consolidated FY26) also counts 225.7 cr shares "compulsorily
//    issuable" on the ₹3,805.53 cr 0.01% CCCPs at a fair value of ₹16.86 (AR FY26 note 63); we treat the CCCPs as a
//    fixed-value claim in EV instead (they convert at the market price of the day), see JPPOWER.ctx.js.
// 2. Screener's annual "Tax %" row arrives one column late (the value under Mar 2025 is FY24's 18%; FY26's 40% sits
//    under TTM). Re-aligned as NHPC.patch.js does. Dividend payout is zero throughout.
// 3. Q1FY27 (Jun 2026) revenue and expenses: Screener now shows ₹1,724 cr / ₹965 cr, re-classified after the as-of date;
//    the results filed on 20-Jul-2026 show revenue ₹1,775.70 cr and operating expenses ₹1,016.68 cr (cost of operation
//    ₹882.61 cr + employees ₹37.17 cr + other ₹96.90 cr), EBITDA ₹759.02 cr (unchanged). We restore the filed figures.
//    Q1 "other income" −₹163 cr = other income ₹30.73 cr less the ₹193.63 cr exceptional provision for surrendering the
//    Amelia (North) and Bandha North coal mines (Screener folds exceptional items into other income; kept).
const SHARES = 685.3458827; // crore
const Q1 = { Sales: 1775.70, Expenses: 1016.68 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'JPPOWER.patch.js: EPS on 685.35 cr shares; Tax % re-aligned; Q1FY27 revenue/expenses as filed. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const eps = pl.rows['EPS in Rs'];
  keep.original.eps = eps.slice();
  pl.periods.forEach((p, i) => { if (p === 'Mar 2025' || p === 'Mar 2026') eps[i] = Math.round(pl.rows['Net Profit'][i] / SHARES * 1e6) / 1e6; });
  const t = pl.rows['Tax %'];
  keep.original.tax = t.slice();
  pl.rows['Tax %'] = t.map((v, i) => (i < t.length - 1 ? t[i + 1] : v));
  const Qt = S.tables.quarters, j = Qt.periods.indexOf('Jun 2026');
  if (j < 0) throw new Error('JPPOWER.patch: no Jun 2026 quarter');
  keep.original.q1 = { Sales: Qt.rows.Sales[j], Expenses: Qt.rows.Expenses[j], 'OPM %': Qt.rows['OPM %'][j], 'YoY Sales growth': Qt.rows['YoY Sales growth'][j] };
  Qt.rows.Sales[j] = Q1.Sales; Qt.rows.Expenses[j] = Q1.Expenses;
  Qt.rows['OPM %'][j] = Math.round((Q1.Sales - Q1.Expenses) / Q1.Sales * 100);
  const jp = Qt.periods.indexOf('Jun 2025');
  if (jp >= 0) Qt.rows['YoY Sales growth'][j] = Math.round((Q1.Sales / Qt.rows.Sales[jp] - 1) * 100);
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'JPPOWER', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log('EPS', pl.rows['EPS in Rs'].slice(-4), 'Tax %', pl.rows['Tax %'].slice(-5), 'Q1', S.tables.quarters.rows.Sales.slice(-3));
}

// MARICO: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// (1) Net Profit on the attributable basis. Screener's consolidated "Net Profit" is profit BEFORE non-controlling interests
//     (FY26 ₹1,813 cr = AR FY26 "profit for the year") while "EPS in Rs" is after them (owners ₹1,762 cr; NCI ₹51 cr: the 10%
//     public holders of Marico Bangladesh Ltd and the minority holders of Plix (40%), Cosmix (40%) and 4700BC (5.98%)). The
//     engine infers shares as Net Profit / EPS, so we replace the row with Screener's own "Profit for EPS" schedule
//     (UPL / TATACHEM / BRITANNIA precedent). Implied FY26 shares 1,762 / 13.57 = 129.8 cr, the actual count.
// (2) Revenue on the restated basis. From Q1FY27 (results and deck of 4-Aug-2026, slide 24) Marico nets certain
//     customer-related advertising and promotion against revenue (change in accounting policy) and restated FY26:
//     revenue ₹13,611 cr -> ₹13,478 cr, quarters Q1-Q4FY26 ₹3,221 / 3,450 / 3,506 / 3,301 cr; A&P fell by the same amount,
//     so EBITDA, profit and EPS are unchanged. Screener already carries the restated Jun-25, Sep-25 and Mar-26 quarters but
//     not FY26 or Dec-25; we restate those two so FY27E growth is measured on the base the company guides on ("double-digit
//     growth to cross ₹15,000 cr"). FY25 and earlier were not restated by the company (FY26 growth is therefore ~1pp
//     understated). The Sep-2026 quarter and balance-sheet columns in the 26-Nov fetch are dropped by the as-of freeze.
// (3) Q2FY27 results update: ₹878.40 is the 3-Nov-2026 close from Screener's daily series (api/company/2014/chart, days=365,
//     fetched 22-Dec-2026); inserted so a model as of 3-Nov prices on that day (the weekly series has no 3-Nov point). Points
//     dated after an as-of are dropped by src/model.js as usual (BRITANNIA.patch.js precedent).
const DAILY = [['2026-11-03', 878.4]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
const FY26 = { sales: 13478, src: 'Q1FY27 deck slide 24 (4-Aug-2026)' };
const Q3FY26 = { period: 'Dec 2025', sales: 3506, chartDate: '2025-12-31' };

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MARICO.patch.js: Net Profit = Profit for EPS; FY26 and Dec-25 revenue restated (A&P netting). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`MARICO patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[`${tab}.Net Profit`] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Restated revenue: sales and expenses move together (operating profit unchanged); OPM % and growth recomputed
  const restate = (tab, period, sales, prevPeriod) => {
    const T = S.tables[tab], i = T.periods.indexOf(period);
    if (i < 0) throw new Error(`MARICO patch: ${period} missing in ${tab}`);
    const R = T.rows, op = R['Operating Profit'][i];
    keep.original[`${tab}.${period}`] = { sales: R.Sales[i], expenses: R.Expenses[i] };
    R.Sales[i] = sales; R.Expenses[i] = sales - op;
    if (R['OPM %']) R['OPM %'][i] = Math.round(op / sales * 100);
    const gk = R['Sales growth'] ? 'Sales growth' : R['YoY Sales growth'] ? 'YoY Sales growth' : null, j = T.periods.indexOf(prevPeriod);
    if (gk && j >= 0) R[gk][i] = Math.round((sales / R.Sales[j] - 1) * 100);
  };
  restate('profit-loss', 'Mar 2026', FY26.sales, 'Mar 2025');
  restate('quarters', Q3FY26.period, Q3FY26.sales, 'Dec 2024');
  // Screener's quarterly margins chart (used for the EV/EBITDA history): same restatement for Dec-25
  const M = S.charts?.margins;
  if (M?.['Quarter Sales'] && M.OPM) {
    const qs = M['Quarter Sales'].find(([d]) => d === Q3FY26.chartDate), om = M.OPM.find(([d]) => d === Q3FY26.chartDate);
    if (qs && om) { const e = qs[1] * om[1] / 100; keep.original.marginsDec25 = [qs[1], om[1]]; qs[1] = Q3FY26.sales; om[1] = Math.round(e / Q3FY26.sales * 10000) / 100; }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, FY26, Q3FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'MARICO', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) {
    const T = S.tables[t], last = T.periods.length;
    console.log(t, T.periods.slice(-6).join(' | '));
    for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Net Profit', 'EPS in Rs']) console.log('  ', k.padEnd(17), T.rows[k].slice(last - 6).join(' | '));
  }
}

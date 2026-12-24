// BATAINDIA: align the FY15 period label. Screener labels Bata's FY15 profit-and-loss and cash-flow column "Mar 2015 15m"
// (a 15-month year after a change of year-end) but the balance-sheet column "Mar 2015", so the engine finds no FY15 net worth
// and the Excel model's FY15 debt/equity cell divides by zero. We relabel the P&L / cash-flow period "Mar 2015" (figures
// unchanged; FY15 is outside every chart and valuation window). The original labels are kept under _gamPatch.
// Applied in memory by src/model.js on every build, so a fresh Screener fetch cannot undo it.
//
// Q2FY27 results update: Rs637.65 is the 5-Nov-2026 close from Screener's daily series (api/company/408/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 5-Nov-2026 prices on that day (the weekly series has no 5-Nov point).
// Points dated after an as-of are dropped by src/model.js as usual (DMART.patch.js precedent). Idempotent.
const DAILY = [['2026-11-05', 637.65]];
function addDaily(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Period "Mar 2015 15m" relabelled "Mar 2015" to match the balance sheet.', fetchedAt: S.fetchedAt, original: {} };
  for (const [tab, T] of Object.entries(S.tables || {})) {
    if (!T || !Array.isArray(T.periods) || !T.periods.includes('Mar 2015 15m')) continue;
    keep.original[tab] = T.periods.slice();
    T.periods = T.periods.map(p => (p === 'Mar 2015 15m' ? 'Mar 2015' : p));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

// BATAINDIA: align the FY15 period label. Screener labels Bata's FY15 profit-and-loss and cash-flow column "Mar 2015 15m"
// (a 15-month year after a change of year-end) but the balance-sheet column "Mar 2015", so the engine finds no FY15 net worth
// and the Excel model's FY15 debt/equity cell divides by zero. We relabel the P&L / cash-flow period "Mar 2015" (figures
// unchanged; FY15 is outside every chart and valuation window). The original labels are kept under _gamPatch.
// Applied in memory by src/model.js on every build, so a fresh Screener fetch cannot undo it.
function patchRaw(S) {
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

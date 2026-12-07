// SUPREMEIND: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Supreme changed its year-end from June to March in 2016: Screener labels the P&L column 'Mar 2016 9m' (Jul-2015 to Mar-2016)
// but the balance sheet, cash flow, ratios and the P&L schedules use 'Mar 2016'. The engine matches columns by label, so the
// FY16 balance sheet came through empty and the Excel Model sheet showed #DIV/0! in FY16 debt/equity. We relabel the P&L column
// 'Mar 2016' (values unchanged; still nine months, flagged in the statement notes). FY16 is outside every window we use
// (forward P/E from Apr-2021, charts from FY20), so nothing in the valuation changes.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: "P&L period 'Mar 2016 9m' relabelled 'Mar 2016' to match the balance sheet (nine months Jul-15 to Mar-16).", fetchedAt: S.fetchedAt, relabelled: [] };
  for (const tab of ['profit-loss', 'cash-flow', 'ratios', 'balance-sheet']) {
    const T = S.tables[tab]; if (!T) continue;
    const j = T.periods.indexOf('Mar 2016 9m');
    if (j >= 0) { T.periods[j] = 'Mar 2016'; keep.relabelled.push(tab); }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

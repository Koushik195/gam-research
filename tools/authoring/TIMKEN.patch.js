// TIMKEN: strip Screener's " (S)" suffix from period labels (FY15-FY24 columns of the annual tables, early quarters).
// Why: Timken India bought Timken GGB Technology on 01-Dec-2025 (common control, pooled from FY25), so Screener's consolidated
// page shows FY25 onward as consolidated and earlier years as standalone, marked "Mar 2024 (S)". The suffix stops the engine
// matching those columns to the balance-sheet / cash-flow schedules (keyed "Mar 2024"), leaving cash, receivables, inventories,
// capex and dividends blank for FY15-FY24. Before FY25 there was no subsidiary, so standalone = the whole company and the
// figures are unchanged; only the labels are cleaned. No minorities, no share changes; forecast inputs are unaffected.
// In memory only (src/model.js applies patchRaw on every build); screener.json itself is never edited.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  let n = 0;
  for (const tab of Object.keys(S.tables || {})) {
    const T = S.tables[tab];
    if (!Array.isArray(T?.periods)) continue;
    T.periods = T.periods.map(p => { const q = String(p).replace(/ \(S\)$/, ''); if (q !== p) n++; return q; });
  }
  S._gamPatch = { note: 'Stripped " (S)" from period labels (standalone years before the FY25 consolidation).', fetchedAt: S.fetchedAt, relabelled: n };
  return S;
}
module.exports = { patchRaw };

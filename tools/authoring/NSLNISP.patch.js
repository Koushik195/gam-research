// NSLNISP: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Share count. The engine fixes the share count at FY26 profit ÷ EPS. Screener rounds FY26 EPS to ₹0.20 (profit
//    ₹59 cr), which gives 295.0 cr shares; the actual count is 293.06 cr (2,93,06,05,850 shares of ₹10, AR FY25/FY26).
//    We restate FY26 EPS, unrounded, to profit ÷ 293.060585 cr (₹0.2013) so every forecast EPS and per-share value is on
//    the true share count (as BHARATFORG.patch.js does for its QIP).
// 2) Pre-commissioning years. Screener's annual tables start at Mar-2020 with zero revenue, profit and cash flow until the
//    plant started (31-Aug-2023): FY20-FY21 are empty shells and FY22-FY23 are a project under construction. Zero-revenue
//    years make the Excel model divide by zero (growth, margin and per-share rows), so the annual history starts at FY24,
//    the first operating year. The report never uses the earlier columns.
// No forecast input and no balance-sheet item is changed: dues to NMDC and the deferred tax asset are handled through
// `otherTreasury` in assumptions.json, which the Excel model reads too.
const SHARES = 293.060585; // crore
const FIRST = 'Mar 2024';

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('NSLNISP patch: no Mar 2026 column');
  const keep = { note: 'FY26 EPS restated unrounded on 293.06 cr shares (Screener shows 0.2); annual columns before Mar 2024 dropped (plant not operating).', fetchedAt: S.fetchedAt, original: { eps: pl.rows['EPS in Rs'].slice(), dropped: {} } };
  pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES;
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab]; if (!T) continue;
    const cut = T.periods.indexOf(FIRST);
    if (cut <= 0) continue;
    keep.original.dropped[tab] = T.periods.slice(0, cut);
    T.periods = T.periods.slice(cut);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].slice(cut);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };

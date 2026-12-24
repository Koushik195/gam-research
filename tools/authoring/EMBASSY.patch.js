// EMBASSY (Embassy Office Parks REIT): three in-memory fixes applied by src/model.js on every build (idempotent).
// 1) History starts at FY20. The REIT listed on 1-Apr-2019. Screener's "Mar 2016 (S)" to "Mar 2018 (S)" columns are
//    the pre-REIT standalone accounts of a sponsor SPV, and "Mar 2019" is the trust before it owned anything
//    (revenue 0, so growth rates and ratios divide by zero). They are dropped from every annual table, as MRF.patch.js
//    and the "empty early years" practice (AETHER, CROMPTON) do.
// 2) Unit count. The engine fixes shares at FY26 profit ÷ EPS (₹339 cr ÷ ₹3.57 = 94.96 cr). Embassy has exactly
//    94,78,93,743 units (Q4FY26 presentation p35), unchanged since the Dec-2020 ETV issue. FY26 EPS is restated
//    unrounded (₹339 cr ÷ 94.7894 cr = ₹3.5764) so every per-unit forecast uses the true count. Net Profit already
//    equals Screener's "Profit for EPS" (no minorities).
// 3) As-of price. REIT units trade in the NSE "RR" series, which is not in data/market/closes/2026-09-30.json
//    (EQ/BE only), so the engine would fall back to the weekly point of 25-Sep (₹437.66). We add the NSE close of
//    30-Sep-2026, ₹434.42 (Screener's daily price series; BSE bhavcopy close ₹434.30).
const DROP = /^(Mar 2016|Mar 2017|Mar 2018|Mar 2019)/;
const UNITS = 94.7893743; // crore
const CLOSE = ['2026-09-30', 434.42];

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY16-FY19 columns dropped; FY26 EPS on 94.789 cr units; 30-Sep-2026 NSE close added.', fetchedAt: S.fetchedAt, dropped: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) { keep.epsFY26 = pl.rows['EPS in Rs'][j]; pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / UNITS * 10000) / 10000; }
  // 4) DPU history. Screener's "Dividend Payout %" for the REIT does not reproduce DPU (FY26 2150% of EPS); we set it to
  //    DPU / EPS so the model's history DPS equals the declared DPU (distribution history page; FY26 EPS as restated).
  const DPU = { 'Mar 2020': 24.39, 'Mar 2021': 21.48, 'Mar 2022': 21.76, 'Mar 2023': 21.71, 'Mar 2024': 21.33, 'Mar 2025': 23.01, 'Mar 2026': 25.28 };
  keep.payout = pl.rows['Dividend Payout %'] ? pl.rows['Dividend Payout %'].slice() : null;
  if (pl.rows['Dividend Payout %']) pl.periods.forEach((p, i) => { const e = pl.rows['EPS in Rs'][i]; if (DPU[p] && e > 0) pl.rows['Dividend Payout %'][i] = Math.round(DPU[p] / e * 1e6) / 1e4; });
  // 5) Unitholding. Screener has no unitholding pattern for the REIT. Jun-2026 split from the Q1FY27 presentation p30
  //    (as of 30-Jun-2026): sponsors 8% (shown as promoters), FIIs 37%, mutual funds 30% + insurers 5% (DIIs),
  //    individuals 16% + others 3% (public); about 150,000 unitholders.
  if (!S.shareholding?.quarterly) S.shareholding = { quarterly: { periods: ['Jun 2026'], rows: { Promoters: [8], FIIs: [37], DIIs: [35], Government: [0], Public: [19], 'No. of Shareholders': [150000] } } };
  const P = S.charts?.price?.Price;
  if (P && !P.some(([d]) => d === CLOSE[0])) { P.push(CLOSE); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, UNITS, CLOSE };

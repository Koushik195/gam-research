// MINDSPACE (Mindspace Business Parks REIT): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json.
// 1) As-of close. REIT units trade in NSE's "RR" series, which data/market/closes/2026-09-30.json (EQ/BE series only) does not
//    carry, so the freeze would fall back to Screener's weekly point of 25-Sep-2026 (Rs508.08). We add the 30-Sep-2026 close of
//    Rs500.66 from Screener's daily NSE price series (chart API, days=365), the same source the EMBASSY report uses. Memo: the
//    BSE close that day was Rs501.05 (BhavCopy_BSE_CM_0_0_0_20260930_F_0000, scrip 543217, ISIN INE0CCU25019).
// 2) Attributable profit. Screener's consolidated "Net Profit" is before non-controlling interests (TSIIC's 11% of the Madhapur
//    SPVs; from May-2026 the 49% of Radial IT Park held by 360 ONE affiliates). We use Screener's own "Profit for EPS"
//    (FY26 Rs652 cr), as UPL / BIRET do.
// 3) Unit count. 1,36,71,136 units were issued on a preferential basis in May-2026 (Q1FY27 investor presentation p22), taking
//    units to 66,19,93,482 at 30-Jun-2026 (64,83,42,976 at 31-Mar-2026, Q4FY26 presentation p19). The engine fixes the count at
//    FY26 profit / EPS, so FY26 EPS is restated to a pro forma Rs9.85 (Rs652 cr / 66.1993 cr units); reported FY26 EPU was
//    Rs10.05 on weighted-average units (statement note in the report).
// 4) FY18 ("Mar 2018 (S)"), FY19 and FY20 are pre-REIT columns (FY20 is empty) and FY21 holds only Aug-2020 to Mar-2021 (the
//    trust listed in August 2020): all four are dropped, as BIRET drops its part-year FY21. History starts at FY22.
const ASOF = '2026-09-30', CLOSE = 500.66, CLOSE_BSE = 501.05;
const UNITS = 66.1993482; // crore, 30-Jun-2026
const DPU = { 'Mar 2022': 18.45, 'Mar 2023': 19.10, 'Mar 2024': 19.16, 'Mar 2025': 21.95, 'Mar 2026': 24.09 };
const DROP =/^(Mar 2018|Mar 2019|Mar 2020|Mar 2021)/;

function dropCols(T) {
  if (!T?.periods) return;
  const keep = T.periods.map(p => !DROP.test(p));
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NSE close of 30-Sep-2026 added; Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 66.20 cr units; FY18-FY21 dropped.', fetchedAt: S.fetchedAt, original: {} };
  const P = S.charts?.price?.Price;
  if (Array.isArray(P) && !P.some(([d]) => d === ASOF)) {
    const i = P.findIndex(([d]) => d > ASOF);
    if (i < 0) P.push([ASOF, CLOSE]); else P.splice(i, 0, [ASOF, CLOSE]);
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`MINDSPACE patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / UNITS * 100) / 100;
  }
  // 5) Payout: Screener's "Dividend Payout %" counts only the dividend part of the distribution (and lags a column), so the
  //    engine's DPS was not DPU. We set payout = DPU / EPS for FY22-FY26 so that DPS = the full distribution per unit
  //    (Q1FY27 investor presentation p71: 18.45 / 19.10 / 19.16 / 21.95 / 24.09).
  const po = pl.rows['Dividend Payout %'];
  if (po) {
    keep.original.payout = po.slice();
    for (const [p, d] of Object.entries(DPU)) { const k = pl.periods.indexOf(p); if (k >= 0 && pl.rows['EPS in Rs'][k]) po[k] = Math.round(d / pl.rows['EPS in Rs'][k] * 1e4) / 100; }
  }
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) dropCols(S.tables[tab]);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, CLOSE, CLOSE_BSE, UNITS, ASOF };

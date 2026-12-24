// BIRET (Brookfield India Real Estate Trust): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json.
// 1) As-of close. REIT units trade in NSE's "RR" series, which data/market/closes/2026-09-30.json (EQ/BE series only) does
//    not carry, so the as-of freeze would fall back to Screener's weekly point of 25-Sep-2026 (Rs337.99). We add the exact
//    BSE close of 30-Sep-2026 from the BSE equity bhavcopy (BhavCopy_BSE_CM_0_0_0_20260930_F_0000.CSV, scrip 543261,
//    ISIN INE0FDU25010, series IF: open 331.65, high 338.42, low 331.65, close 336.38, previous close 334.10), as the
//    544467 (NSDL) patch does.
// 2) Attributable profit. Screener's consolidated "Net Profit" is before non-controlling interests (GIC's 50% of G1 and
//    Downtown Powai IT/Commercial, the partners' share of G2/K1, 360 ONE's 13% of Ecoworld). We use Screener's own
//    "Profit for EPS" (FY26 Rs481 cr = the Rs4,812.30 mn attributable to unitholders in the audited results).
// 3) Post-QIP unit count. 80,495,356 units were issued in the April-2026 QIP at Rs323, taking units from 749,385,513 to
//    829,880,869 (Q4FY26 investor presentation, GAV-to-NAV walk). The engine fixes the count at FY26 profit / EPS, so FY26
//    EPS is restated to a pro forma Rs5.80 (Rs481.23 cr / 82.988 cr units); reported FY26 EPU was Rs7.29 on 65.996 cr
//    weighted-average units (statement note in the report).
// 4) FY20 (pre-listing, standalone "Mar 2020 (S)") and FY21 (the trust listed on 16-Feb-2021; the year holds about six weeks
//    of the SPVs) are dropped: neither is comparable, and FY21 makes FY22 growth meaningless. History starts at FY22.
const ASOF = '2026-09-30', CLOSE = 336.38;
const SRC = 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20260930_F_0000.CSV';
const UNITS = 82.9880869; // crore, after the April-2026 QIP
const PAT26 = 481.23; // Rs crore attributable to unitholders, FY26 audited (Rs4,812.30 mn)
const DROP = /^(Mar 2020|Mar 2021)/;

function dropCols(T) {
  if (!T?.periods) return;
  const keep = T.periods.map(p => !DROP.test(p));
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'BSE close of 30-Sep-2026 added; Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 82.99 cr post-QIP units; FY20-FY21 dropped.', fetchedAt: S.fetchedAt, src: SRC, original: {} };
  const P = S.charts?.price?.Price;
  if (Array.isArray(P) && !P.some(([d]) => d === ASOF)) {
    const i = P.findIndex(([d]) => d > ASOF);
    if (i < 0) P.push([ASOF, CLOSE]); else P.splice(i, 0, [ASOF, CLOSE]);
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BIRET patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['Net Profit'][j] = PAT26;
    pl.rows['EPS in Rs'][j] = PAT26 / UNITS; // unrounded so the engine's unit count is exactly 82.988 cr
  }
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) dropCols(S.tables[tab]);
  // 5) Distributions. Screener's "Dividend Payout %" counts only the dividend part of the REIT's distributions (and arrives a
  //    column late), so the engine's history showed DPS of 0 in three of five years. We set it to the full distribution per
  //    unit (DPU) as a % of EPS: FY22 Rs22.10, FY23 Rs20.20, FY24 Rs17.75, FY25 Rs19.25, FY26 Rs21.40 (company distribution
  //    history; Q4FY26 presentation page 9 and call). EPS is unchanged.
  const DPU = { 'Mar 2022': 22.10, 'Mar 2023': 20.20, 'Mar 2024': 17.75, 'Mar 2025': 19.25, 'Mar 2026': 21.40 };
  const pr = pl.rows['Dividend Payout %'];
  if (pr) { keep.original.payout = pr.slice(); pl.periods.forEach((p, i) => { if (DPU[p] && pl.rows['EPS in Rs'][i] > 0) pr[i] = DPU[p] / pl.rows['EPS in Rs'][i] * 100; }); }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, ASOF, CLOSE, SRC, UNITS, PAT26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'BIRET', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(','), '\nNP', pl.rows['Net Profit'].join(','), '\nEPS', pl.rows['EPS in Rs'].join(','));
  console.log(S.charts.price.Price.filter(([d]) => d >= '2026-09-15' && d <= '2026-10-05'));
}

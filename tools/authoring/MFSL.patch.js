// MFSL (Max Financial Services): in-memory fixes to Screener's consolidated data (BAJAJHLDNG.patch.js pattern).
// 1) Screener's "Net Profit" is profit BEFORE minorities (Axis Bank group's ~20% of Axis Max Life; earlier Mitsui Sumitomo's
//    ~26%), while "EPS in Rs" is after them, so Net Profit / EPS overstates the share count (FY26: 106 / 2.43 = 43.6 cr against
//    34.5 cr in issue). The row is replaced by Screener's own "Profit for EPS" schedule (annual and quarterly), as
//    BAJAJHLDNG.patch.js and UPL.patch.js do.
// 2) Screener's annual "Tax %" row arrives one column late (NHPC.patch.js): FY20's 38% (tax 169 / profit before tax 442) sits
//    under Mar 2021 and FY26's 13% (15 / 121) under TTM. Re-aligned. "Dividend Payout %" is set to zero from FY17: MFSL has
//    declared no dividend since the demerger.
// 3) FY26 is pinned to the filed profit attributable to owners, Rs83.97 cr (FY26 consolidated results, 12-May-2026), and EPS is
//    restated on the 34.51 crore shares in issue (paid-up capital Rs69.02 cr at Rs2): Rs2.433. The filed EPS of Rs2.45 (2.42
//    continuing + 0.03 discontinued) is on the weighted count net of shares held by the employee welfare trust (~34.3 cr);
//    the engine derives the share count from profit / EPS, and the valuation is per share in issue.
// 4) FY15-FY16 are dropped: before the January 2016 demerger of Max India the consolidated accounts also held the healthcare
//    and other businesses, so those years are not comparable with the life-insurance-only group.
// Applied in memory by src/model.js on every build; screener.json itself is never edited.
// Check: node tools/authoring/MFSL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'MFSL', 'screener.json');
const SHARES = 34.51, FY26 = { pat: 83.97, eps: 2.433 };
const DROP = /^Mar 201[56]\b/;
// Q2FY27 results update: Rs1,224.60 is the 28-Oct-2026 close from Screener's daily series (api/company/2035/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 28-Oct prices on that day (the weekly series has no 28-Oct point). Points dated
// after an as-of are dropped by src/model.js as usual (BAJAJFINSV.patch.js precedent).
const DAILY = [['2026-10-28', 1224.6]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MFSL.patch.js: Net Profit = Screener "Profit for EPS" (after minorities); Tax % re-aligned; payout zero from FY17 (no dividends); FY26 pinned to filed profit, EPS on 34.51 cr shares; FY15-FY16 dropped.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`MFSL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('MFSL patch: no Mar 2026 column');
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  const tx = pl.rows['Tax %']; if (tx) { keep.original['Tax %'] = tx.slice(); pl.rows['Tax %'] = tx.map((v, i) => (i < tx.length - 1 ? tx[i + 1] : v)); }
  const dp = pl.rows['Dividend Payout %']; if (dp) keep.original['Dividend Payout %'] = dp.slice();
  if (dp) pl.periods.forEach((p, i) => { if (/^Mar 20(1[7-9]|2\d)$/.test(p)) dp[i] = 0; });
  keep.dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')), pl0 = S.tables['profit-loss'], i0 = pl0.periods.indexOf('Mar 2026');
  const b = pl0.rows['Net Profit'][i0] / pl0.rows['EPS in Rs'][i0]; patchRaw(S);
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares: before ${b.toFixed(4)} cr, after ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES} cr)`);
  console.log(pl.periods.join(' | ')); console.log('NP', pl.rows['Net Profit'].join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
}

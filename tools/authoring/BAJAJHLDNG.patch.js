// BAJAJHLDNG (Bajaj Holdings & Investment): three in-memory fixes to Screener's consolidated data.
// 1) Screener's "Net Profit" is profit BEFORE minorities (49% of Maharashtra Scooters, a 51% subsidiary), while "EPS in Rs"
//    is after them, so Net Profit / EPS overstates the share count (FY26: 9,789 / 865.89 = 11.30 cr against 11.1294 cr in
//    issue). The row is replaced by Screener's own "Profit for EPS" schedule (annual and quarterly), as BBTC.patch.js and
//    TVSHLTD.patch.js do. FY26 is pinned to the filed figures: profit Rs9,636.75 cr, EPS Rs865.9 (FY26 annual report,
//    consolidated highlights, published with the AGM notice in June 2026; 111,293,510 shares).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): e.g. FY23 dividend
//    Rs123 (Rs110 interim + Rs13 final) / EPS Rs435.83 = 28% sits under Mar 2024. Re-aligned; payout then set from the
//    dividends declared per share (annual reports FY21-FY26): FY21 40, FY22 115, FY23 123, FY24 131, FY25 93, FY26 195.
// 3) FY15-FY17 are dropped: before Ind AS the associates' profit was added below tax (net profit Rs2,029 cr on a profit
//    before tax of Rs513 cr in FY15), so those years give a negative tax rate and are not comparable (AETHER precedent).
// Applied in memory by src/model.js on every build; screener.json itself is never edited.
// Check: node tools/authoring/BAJAJHLDNG.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'BAJAJHLDNG', 'screener.json');
const SHARES = 11.1293510, FY26 = { pat: 9636.75, eps: 865.9 };
const DPS = { 'Mar 2021': 40, 'Mar 2022': 115, 'Mar 2023': 123, 'Mar 2024': 131, 'Mar 2025': 93, 'Mar 2026': 195 };
const DROP = /^Mar 201[567]\b/;
// Q2FY27 results update: Rs10,433 is the 4-Nov-2026 close from Screener's daily series (api/company/375/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 4-Nov prices on that day (the weekly series has no 4-Nov point). Points dated
// after an as-of are dropped by src/model.js as usual (BAJAJFINSV.patch.js precedent).
const DAILY = [['2026-11-04', 10433]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'BAJAJHLDNG.patch.js: Net Profit = Screener "Profit for EPS" (after minorities), FY26 as filed; Tax % and payout re-aligned; FY15-FY17 dropped.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BAJAJHLDNG patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('BAJAJHLDNG patch: no Mar 2026 column');
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); if (i >= 0 && pl.rows['EPS in Rs'][i] > 0) pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 1000) / 10; }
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

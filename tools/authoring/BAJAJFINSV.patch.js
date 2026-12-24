// BAJAJFINSV (Bajaj Finserv): in-memory fixes to Screener's consolidated data.
// 1) Screener's "Net Profit" is profit BEFORE minorities (49% of Bajaj Finance, 23% of the insurers), while "EPS in Rs" is
//    after them, so Net Profit / EPS would give ~321 cr shares instead of ~160 cr (FY26: 19,669 / 61.24). The row is replaced
//    by Screener's own "Profit for EPS" schedule (annual and quarterly), as TVSHLTD.patch.js and BAJAJHLDNG.patch.js do.
//    FY26 is pinned to the filed figures: profit attributable to owners Rs9,800.97 cr, EPS Rs61.24 (FY26 annual report,
//    consolidated statements and note 49, published with the AGM notice on 8-Jul-2026).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): re-aligned. Payout is then
//    set from the dividends declared per share (annual reports FY21-FY26, adjusted for the Sep-2022 split and bonus):
//    FY21 0.3, FY22 0.4, FY23 0.8, FY24 1, FY25 1, FY26 1.5.
// Applied in memory by src/model.js on every build; screener.json itself is never edited.
// Check: node tools/authoring/BAJAJFINSV.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'BAJAJFINSV', 'screener.json');
const SHARES = 160.0549988, FY26 = { pat: 9800.97, eps: 61.24 };
// Q2FY27 results update: Rs1,756.50 is the 4-Nov-2026 close from Screener's daily series (api/company/373/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 4-Nov prices on that day (the weekly series has no 4-Nov point). Points dated
// after an as-of are dropped by src/model.js as usual (HCLTECH.patch.js precedent).
const DAILY = [['2026-11-04', 1756.5]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
const DPS = { 'Mar 2021': 0.3, 'Mar 2022': 0.4, 'Mar 2023': 0.8, 'Mar 2024': 1, 'Mar 2025': 1, 'Mar 2026': 1.5 };

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'BAJAJFINSV.patch.js: Net Profit = Screener "Profit for EPS" (after minorities), FY26 as filed; Tax % and payout re-aligned.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BAJAJFINSV patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('BAJAJFINSV patch: no Mar 2026 column');
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); if (i >= 0 && pl.rows['EPS in Rs'][i] > 0) pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 1000) / 10; }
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
  const q = S.tables.quarters; console.log(q.periods.join(' | ')); console.log('Q NP', q.rows['Net Profit'].join(' | '));
}

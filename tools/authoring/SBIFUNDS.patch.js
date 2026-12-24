// SBI Funds Management (SBIFUNDS): in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json is never edited. Originals kept under S._gamPatch. Same treatment as ICICIAMC.patch.js / HDFCAMC.patch.js (AMC set).
// BASIS: consolidated (Screener's default fetch). Two wholly owned subsidiaries (SBI Funds Management (International) Pvt Ltd, Mauritius;
//   SBI Funds International (IFSC) Ltd, GIFT City) and a 20% associate (SBI Pension Funds Pvt Ltd; SBI holds 80%). No minorities.
//   Consolidated PAT FY26 Rs3,067.38 cr (incl. Rs14.32 cr share of the associate) vs standalone Rs3,051.3 cr (RHP PDF p.333; Q1FY27 deck p.25).
// 1) Drop FY15-FY18: Screener has no Mar-2019 column (the annual series jumps from Mar-2018 to Mar-2020), its Mar-2016 payout reads
//    3,637%, and the early years predate the 2019 bonus-free share history the RHP restates. History now starts in FY20.
// 2) Screener's ANNUAL "Sales" row is total income (revenue from operations + treasury income on the company's own investments), while
//    its QUARTERLY rows split them (Jun-2026: sales Rs1,152.7 cr; standalone revenue from operations Rs1,148.7 cr, deck p.25). Restored
//    FY20-FY26: Sales = consolidated revenue from operations (asset management services); Other Income = Screener other income +
//    (Screener sales - revenue); Operating Profit and OPM % recomputed. Revenue (Rs crore): FY24 2,690.56, FY25 3,597.76, FY26 4,389.49
//    (RHP restated consolidated P&L, PDF p.333, Rs mn / 10); FY20 1,252.3, FY21 1,437.5, FY22 1,836.9, FY23 2,161.6 (MOSL SBI Funds
//    Management initiating coverage, 31-Aug-2026, p.37 "Investment management fees", Rs m / 10). Check: Screener sales are within
//    Rs16 cr of revenue + other income in every year.
// 3) FY26 "Dividend Payout %": Screener shows 529%. RHP "Dividend Policy" (PDF p.326): FY26 dividends Rs3,561.82 cr pre-bonus (the one-time
//    special interim of Rs70 a pre-bonus share, Nov-2025) + Rs1,955.35 cr post-bonus (Rs9.60 a share, Mar-2026) = Rs5,517.2 cr on PAT of
//    Rs3,067.38 cr = 179.9% (MOSL p.38: 179.8%). FY20-FY25 rows already match MOSL (FY23 13.1, FY24 9.8, FY25 44.0) and stay.
// EPS: already on the post-bonus 203.68 cr shares (3-for-1 bonus allotted 19-Dec-2025; FY25 Rs12.47 = 2,540 / 203.7). No change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SBIFUNDS', 'screener.json');
const REV = { 'Mar 2020': 1252.3, 'Mar 2021': 1437.5, 'Mar 2022': 1836.9, 'Mar 2023': 2161.6, 'Mar 2024': 2690.56, 'Mar 2025': 3597.76, 'Mar 2026': 4389.49 };
const DROP = /^Mar 201[5-8]\b/;
const r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SBIFUNDS.patch.js: FY15-FY18 dropped; annual Sales = revenue from operations (treasury income moved to Other Income); FY26 payout from the RHP. Originals below.', fetchedAt: S.fetchedAt, original: {}, dropped: [] };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  pl.periods.forEach((p, i) => {
    if (!(p in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[p], treasury = s - rev;
    if (treasury < 40 || treasury > 900) throw new Error(`SBIFUNDS patch: ${p} sales ${s} vs revenue ${rev}: check before building`);
    pl.rows.Sales[i] = r2(rev);
    pl.rows['Other Income'][i] = r2(oi + treasury);
    pl.rows['Operating Profit'][i] = r2(rev - pl.rows.Expenses[i]);
    pl.rows['OPM %'][i] = Math.round((rev - pl.rows.Expenses[i]) / rev * 100);
  });
  const g = pl.rows['Sales growth'];
  if (g) pl.periods.forEach((p, i) => { if (p in REV && i > 0 && pl.periods[i - 1] in REV) g[i] = Math.round((pl.rows.Sales[i] / pl.rows.Sales[i - 1] - 1) * 100); else if (p in REV && i === 0) g[i] = null; });
  const j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) pl.rows['Dividend Payout %'][j] = 179.9;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, REV };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Sales growth', 'Other Income', 'Expenses', 'Operating Profit', 'OPM %', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  console.log('BS', S.tables['balance-sheet'].periods.join(' | '));
}

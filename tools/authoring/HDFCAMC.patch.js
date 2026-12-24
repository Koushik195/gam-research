// HDFC AMC: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent; screener.json is
// never edited. Originals kept under S._gamPatch.
// 1) Screener's ANNUAL "Sales" row is total income less a few crore of miscellaneous income: it lumps the treasury income
//    (interest and fair-value gains on the company's own investments, the bulk of "Other income" in the accounts) into revenue,
//    while its QUARTERLY rows split them correctly. We restore the reported split for FY20-FY26: Sales = revenue from operations
//    (investment management fees), Other Income = Screener's other income + (Screener sales - revenue from operations), and
//    recompute Operating Profit and OPM %. Revenue from operations, consolidated (Rs crore): FY26 4,122.16 and FY25 3,498.44
//    (AR FY26 consolidated P&L, p.263: other income 500.04 / 561.66); FY20-FY24 2,003.3, 1,852.5, 2,115.4, 2,166.8, 2,584.4
//    (MOSL HDFC AMC result update 15-Jul-2026, income statement, "Investment management fees"; other income 140.2, 349.2,
//    317.8, 315.8, 579.0). Check: Screener sales + other income = revenue + other income within Rs1 cr in every year.
// 2) Years before FY20 (FY15-FY19, standalone) are dropped from the annual tables: we have no cited split for them and the
//    report does not use them (AETHER / CROMPTON precedent).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): the value under
//    Mar 2026 is FY25's (25% / 78%), FY26's (23% / 81%) sits under TTM. Moved one column left. Checks (AR FY26 p.263):
//    FY26 tax Rs851.09 cr on PBT Rs3,709.15 cr = 22.9%; FY25 Rs825.39 cr on Rs3,285.58 cr = 25.1%; FY26 dividend Rs54 a share
//    on EPS Rs66.71 = 81% (Q1FY27 deck p.33).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HDFCAMC', 'screener.json');
const REV = { 'Mar 2020': 2003.3, 'Mar 2021': 1852.5, 'Mar 2022': 2115.4, 'Mar 2023': 2166.8, 'Mar 2024': 2584.4, 'Mar 2025': 3498.44, 'Mar 2026': 4122.16 };
const FIRST = 'Mar 2020';
const base = p => String(p).replace(' (S)', '');
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HDFCAMC.patch.js: annual Sales = revenue from operations (treasury income moved to Other Income), FY15-FY19 dropped, Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  keep.original.periods = pl.periods.slice();
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Tax %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  // 3) realign Tax % and Dividend Payout % (before dropping years)
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('HDFCAMC patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`HDFCAMC patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // 1) revenue / other income split
  pl.periods.forEach((p, i) => {
    if (!(base(p) in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[base(p)];
    const treasury = s - rev;
    if (treasury < -2 || treasury > 700) throw new Error(`HDFCAMC patch: ${p} sales ${s} vs revenue ${rev}: check before building`);
    pl.rows.Sales[i] = Math.round(rev * 100) / 100;
    pl.rows['Other Income'][i] = Math.round((oi + treasury) * 100) / 100;
    pl.rows['Operating Profit'][i] = Math.round((rev - pl.rows.Expenses[i]) * 100) / 100;
    pl.rows['OPM %'][i] = Math.round((rev - pl.rows.Expenses[i]) / rev * 100);
  });
  const g = pl.rows['Sales growth'];
  if (g) pl.periods.forEach((p, i) => { if (base(p) in REV && i > 0 && base(pl.periods[i - 1]) in REV) g[i] = Math.round((pl.rows.Sales[i] / pl.rows.Sales[i - 1] - 1) * 100); });
  // 2) drop annual years before FY20 from every annual table
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    const keepIdx = T.periods.map(p => yr(p) >= yr(FIRST));
    T.periods = T.periods.filter((_, i) => keepIdx[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keepIdx[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, REV };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Other Income', 'Expenses', 'Operating Profit', 'OPM %', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
}

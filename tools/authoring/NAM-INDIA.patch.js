// Nippon Life India AMC: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json is never edited. Originals kept under S._gamPatch. Same treatment as HDFCAMC.patch.js (AMC set, 21-Dec-2026).
// 1) Screener's ANNUAL "Sales" row is total income less a few crore of miscellaneous income: it lumps the treasury income
//    (interest and fair-value gains on the company's own investments) into revenue, while its QUARTERLY rows split them correctly.
//    We restore the reported split for FY20-FY26: Sales = revenue from operations (management, PMS and advisory fees), Other
//    Income = Screener's other income + (Screener sales - revenue from operations), and recompute Operating Profit and OPM %.
//    Revenue from operations, consolidated (Rs crore): FY26 2,708.74 and FY25 2,230.69 (AR FY26 consolidated P&L, PDF p.290;
//    other income 224.33 / 290.03); FY20-FY24 1,203.0, 1,062.1, 1,306.6, 1,349.8, 1,643.2 (MOSL Nippon Life India AMC 1QFY27
//    result update, 22-Jul-2026, p.8, "Investment management fees", Rs m / 10; other income -9.8, 357.2, 229.0, 166.8, 394.1).
//    Check: Screener sales + other income = revenue + other income within Rs3 cr in every year.
// 2) Years before FY20 (FY15-FY19) are dropped from the annual tables: we have no cited split for them and the report does not
//    use them (HDFCAMC / AETHER precedent).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): the value under
//    Mar 2026 is FY25's (24% / 89%), FY26's (23% / 90%) sits under TTM. Moved one column left. Checks: FY26 tax Rs443.83 cr on PBT
//    Rs1,971.96 cr = 22.5%, FY25 Rs408.59 cr on Rs1,694.32 cr = 24.1% (AR FY26 PDF p.290); FY26 dividend Rs21.50 a share (interim
//    Rs9 + final Rs12.50; AR FY26 AGM notice) on EPS Rs23.97 = 90%; FY25 dividend Rs11.41 bn = ~Rs18 a share (Q1FY27 deck p.37).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NAM-INDIA', 'screener.json');
const REV = { 'Mar 2020': 1203.0, 'Mar 2021': 1062.1, 'Mar 2022': 1306.6, 'Mar 2023': 1349.8, 'Mar 2024': 1643.2, 'Mar 2025': 2230.69, 'Mar 2026': 2708.74 };
const FIRST = 'Mar 2020';
const base = p => String(p).replace(' (S)', '');
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NAM-INDIA.patch.js: annual Sales = revenue from operations (treasury income moved to Other Income), FY15-FY19 dropped, Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  keep.original.periods = pl.periods.slice();
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Tax %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  // 3) realign Tax % and Dividend Payout % (before dropping years)
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('NAM-INDIA patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`NAM-INDIA patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // 1) revenue / other income split
  pl.periods.forEach((p, i) => {
    if (!(base(p) in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[base(p)];
    const treasury = s - rev;
    if (treasury < -20 || treasury > 500) throw new Error(`NAM-INDIA patch: ${p} sales ${s} vs revenue ${rev}: check before building`);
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

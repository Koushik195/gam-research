// Aditya Birla Sun Life AMC: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json is never edited. Originals kept under S._gamPatch. Same treatment as HDFCAMC.patch.js / NAM-INDIA.patch.js (AMC set).
// 1) Screener's ANNUAL "Sales" row is total income (revenue from operations + the treasury income on the company's own investments,
//    less a crore or so), while its QUARTERLY rows split them correctly (Jun-2026: sales Rs463 cr = revenue from operations).
//    We restore the reported split for FY20-FY26: Sales = revenue from operations (fees and commission income: mutual-fund
//    management fees plus PMS, AIF, offshore and advisory fees), Other Income = Screener's other income + (Screener sales - revenue),
//    and recompute Operating Profit and OPM %.
//    Revenue from operations, consolidated (Rs crore): FY26 1,845.03 and FY25 1,684.78 (AR FY26 consolidated P&L, PDF p.239; other
//    income 214.48 / 301.04, note 18 PDF p.269); FY20-FY24 1,159.7, 1,067.9, 1,293.0, 1,226.6, 1,353.2 (MOSL Aditya Birla Sun Life
//    AMC 1QFY27 result update, 21-Jul-2026, p.9, "Investment management fees", Rs m / 10; other income 75.1, 137.9, 115.6, 127.1, 287.4).
//    Check: Screener sales + other income = revenue + other income within Rs5 cr in every year.
// 2) Years before FY20 (FY17-FY19) are dropped from the annual tables: we have no cited split for them and the report does not use
//    them (HDFCAMC / NAM-INDIA precedent).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): the value under Mar 2026 is
//    FY25's (25% / 74%), FY26's (23% / 76%) sits under TTM. Moved one column left. Checks: FY26 tax Rs290.49 cr on PBT Rs1,265.56 cr =
//    23.0%, FY25 Rs313.94 cr on Rs1,244.54 cr = 25.2% (AR FY26 consolidated P&L, PDF p.239); FY26 dividend Rs25.50 a share on
//    standalone EPS Rs34.13 = 75% (Q1FY27 deck p.25); FY25 Rs24.00 on Rs32.05 = 75%.
// 4) Screener's FY26 exceptional item (Rs2.82 cr labour-code charge, AR FY26 P&L) sits inside its PBT; too small to adjust.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ABSLAMC', 'screener.json');
const REV = { 'Mar 2020': 1159.7, 'Mar 2021': 1067.9, 'Mar 2022': 1293.0, 'Mar 2023': 1226.6, 'Mar 2024': 1353.2, 'Mar 2025': 1684.78, 'Mar 2026': 1845.03 };
const FIRST = 'Mar 2020';
const base = p => String(p).replace(' (S)', '');
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ABSLAMC.patch.js: annual Sales = revenue from operations (treasury income moved to Other Income), FY17-FY19 dropped, Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  keep.original.periods = pl.periods.slice();
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Tax %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  // 3) realign Tax % and Dividend Payout % (before dropping years)
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('ABSLAMC patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`ABSLAMC patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // 1) revenue / other income split
  pl.periods.forEach((p, i) => {
    if (!(base(p) in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[base(p)];
    const treasury = s - rev;
    if (treasury < -20 || treasury > 400) throw new Error(`ABSLAMC patch: ${p} sales ${s} vs revenue ${rev}: check before building`);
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

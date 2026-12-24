// ICICI Prudential AMC: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json is never edited. Originals kept under S._gamPatch. Same treatment as HDFCAMC.patch.js / ABSLAMC.patch.js (AMC set).
// BASIS: standalone. The company has no subsidiaries, associates or JVs (AR FY26 Directors' report, PDF p.55: "The Company does not
//   have any Subsidiary, Associates"), so its standalone accounts are its only accounts. Screener's consolidated page is a stale legacy
//   page (FY21-FY25 only, no FY26, and a balance sheet shifted two columns: Mar-2025 shows Mar-2023's reserves), which is what gave the
//   peer tool an ROE of 122%. screener.json is the standalone fetch; the consolidated copy is kept in research/screener-consolidated.json.
// 1) Screener's ANNUAL "Sales" row is total income (revenue from operations + treasury income on the company's own investments, less
//    ~Rs2 cr), while its QUARTERLY rows split them correctly (Jun-2026: sales Rs1,564 cr = revenue from operations Rs15,642.2 m, deck
//    p.25). Restored for FY21-FY26: Sales = revenue from operations (management fees from ICICI Prudential Mutual Fund plus PMS, AIF
//    and advisory fees); Other Income = Screener other income + (Screener sales - revenue); Operating Profit and OPM % recomputed.
//    Revenue from operations (Rs crore): FY23 2,689.18, FY24 3,375.90, FY25 4,682.78, FY26 5,764.63 (AR FY26 "Financial Highlights",
//    PDF p.30, Rs mn / 10; FY26 other income 236.29 / FY25 296.89, P&L PDF p.155); FY21 2,004.6 and FY22 2,417.7 (MOSL ICICI
//    Prudential AMC 1QFY27 result update, 13-Jul-2026, p.7 "Investment management fees", Rs m / 10; other income 229.2 / 217.6).
//    Check: Screener sales + other income = revenue + other income within Rs8 cr in every year.
// 2) Per-share history: a 10-for-1 split (FV Rs10 to Rs1, 2025) and a 1.8-for-1 bonus (allotted 5-Nov-2025) took the share count from
//    1.765 cr to 49.42 cr (AR FY26 secretarial audit report, PDF p.63). Screener's annual EPS for FY21-FY25 and its quarterly EPS
//    before Dec-2025 are split-adjusted but NOT bonus-adjusted (FY25 Rs150.16 vs Rs53.6 in the AR FY26 P&L). Divided by 2.8.
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): Screener's Mar-2024
//    payout 84% is FY23's (AR FY26 p.30: 84.4 / 76.0 / 81.2 / 81.0 for FY23-26). Moved one column left.
// 4) FY26 is as published in the AR (PAT Rs3,298.26 cr). The Q1FY27 deck restates FY26 for the ICICI Venture AIF rights bought under
//    common control (PAT Rs3,312.83 cr, revenue Rs5,851.70 cr; "not material"). Screener's quarters are the restated ones. Kept as is;
//    recorded in deep.json conflicts.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ICICIAMC', 'screener.json');
const REV = { 'Mar 2021': 2004.6, 'Mar 2022': 2417.7, 'Mar 2023': 2689.18, 'Mar 2024': 3375.9, 'Mar 2025': 4682.78, 'Mar 2026': 5764.63 };
const BONUS = 2.8, PRE_BONUS_Q = ['Dec 2024', 'Mar 2025', 'Jun 2025', 'Sep 2025'];
const base = p => String(p).replace(' (S)', '');
const r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  if (S.basis !== 'standalone') throw new Error('ICICIAMC patch: expected the standalone fetch (node src/fetch-screener.js ICICIAMC --standalone)');
  const keep = { note: 'ICICIAMC.patch.js: annual Sales = revenue from operations (treasury income moved to Other Income), EPS before the Nov-2025 bonus divided by 2.8, Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  keep.original.periods = pl.periods.slice();
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Tax %', 'Dividend Payout %', 'EPS in Rs']) keep.original[k] = pl.rows[k].slice();
  keep.original.qEps = q.rows['EPS in Rs'].slice();
  // 3) realign Tax % and Dividend Payout %
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('ICICIAMC patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`ICICIAMC patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // After the shift FY26 would take Screener's TTM payout (153%, which counts the pre-IPO interim of Rs39.50 a pre-bonus share paid in
  // Oct-2025 against trailing profit). The AR gives 81.0% for FY26 (Rs54.0 a post-bonus share incl. the proposed final Rs12.4; PDF p.30).
  pl.rows['Dividend Payout %'][j] = 81;
  // 1) revenue / other income split
  pl.periods.forEach((p, i) => {
    if (!(base(p) in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[base(p)];
    const treasury = s - rev;
    if (treasury < 50 || treasury > 450) throw new Error(`ICICIAMC patch: ${p} sales ${s} vs revenue ${rev}: check before building`);
    pl.rows.Sales[i] = r2(rev);
    pl.rows['Other Income'][i] = r2(oi + treasury);
    pl.rows['Operating Profit'][i] = r2(rev - pl.rows.Expenses[i]);
    pl.rows['OPM %'][i] = Math.round((rev - pl.rows.Expenses[i]) / rev * 100);
  });
  const g = pl.rows['Sales growth'];
  if (g) pl.periods.forEach((p, i) => { if (base(p) in REV && i > 0 && base(pl.periods[i - 1]) in REV) g[i] = Math.round((pl.rows.Sales[i] / pl.rows.Sales[i - 1] - 1) * 100); });
  // 2) bonus-adjust per-share history
  pl.periods.forEach((p, i) => { const y = +base(p).slice(4, 8); if (/^Mar/.test(p) && y <= 2025) { if (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i] > 20) throw new Error(`ICICIAMC patch: ${p} EPS already bonus-adjusted?`); pl.rows['EPS in Rs'][i] = r2(pl.rows['EPS in Rs'][i] / BONUS); } });
  q.periods.forEach((p, i) => { if (PRE_BONUS_Q.includes(base(p))) q.rows['EPS in Rs'][i] = r2(q.rows['EPS in Rs'][i] / BONUS); });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, REV, BONUS };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Other Income', 'Expenses', 'Operating Profit', 'OPM %', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  console.log('qEPS', S.tables.quarters.rows['EPS in Rs'].join(' | '));
}

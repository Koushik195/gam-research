// UTI Asset Management: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json is never edited. Originals kept under S._gamPatch. Same treatment as HDFCAMC.patch.js / NAM-INDIA.patch.js (AMC
// set, 21-Dec-2026), plus two UTI-specific fixes (minorities; quarterly treasury income).
// 1) ANNUAL revenue split. UTI reports its treasury income (net gain on fair value changes, interest, dividend and rental income on
//    its own investments) INSIDE "revenue from operations", and Screener's annual Sales follows it. We restore Sales = sale of
//    services (management fees from UTI MF, PMS, UTI International, UTI Pension Fund (NPS), UTI Alternatives), consolidated, Rs crore:
//    FY26 1,538.92, FY25 1,445.31 (AR FY26 consolidated P&L PDF p.199, MD&A p.103); FY24 1,182.06 and FY23 1,131.37 (AR FY24 MD&A: "an
//    increase of Rs50.69 crore"; the same page prints 1,137.37 for FY23, which does not reconcile; 87.70% of total income 1,290.09 =
//    1,131.4); FY22 1,118.85 and FY21 806.55 (AR FY22 consolidated P&L, PDF p.412). Other Income = Screener's other income +
//    (Screener sales - sale of services); Operating Profit and OPM % recomputed. Check: Screener sales + other income = sale of
//    services + treasury + other income within Rs3 cr (FY26 total income 1,714.05; FY25 1,859.94; FY22 1,327.27).
//    Screener books the FY26 exceptional items (Rs108.9 cr: VRS ex-gratia Rs85 cr, actuarial pension Rs16 cr, gratuity Rs3 cr, new
//    labour code Rs4 cr; Q4FY26 deck p.13) inside other income; we leave them there and say so in the report.
// 2) NET PROFIT TO OWNERS (UPL / MOTHERSON precedent). Until Q3FY26 UTI consolidated two of its own AIFs (Structured Debt
//    Opportunities Fund II and III) and reported non-controlling interests (FY26 Rs68.31 cr, FY25 Rs81.47 cr; AR FY26 consolidated
//    P&L). Screener's Net Profit includes them; its EPS does not. Net Profit -> Screener's "Profit for EPS" (owners) every year and
//    quarter. From Q1FY27 there are no minorities (SDOF II redeemed 24-Dec-2025, SDOF III stake cut; CFO, Q1FY27 call).
// 3) QUARTERLY revenue split (Screener's quarterly Sales also include treasury income; in loss quarters the fair-value loss sits in
//    expenses). Sale of services by quarter (Rs crore): Q4FY25 360, Q1FY26 379.3, Q2FY26 390.0, Q3FY26 394.7, Q4FY26 374.9, Q1FY27
//    378.7 (Q4FY26 and Q1FY27 decks p.13; Emkay 24-Jul-2026 exhibit 1); net loss on fair value changes in expenses: Q4FY25 10,
//    Q4FY26 176 (Q4FY26 deck p.13). Quarters before Mar-2025 are dropped (no cited split; the report does not use them).
// 4) Years before FY21 are dropped from the annual tables (no cited split for FY20 and earlier; the valuation window starts Apr-2021).
// 5) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): moved one column left.
//    Checks: FY26 tax Rs179.17 cr on PBT Rs651.60 cr = 27.5%; FY25 Rs239.21 cr on Rs1,052.17 cr = 22.7% (AR FY26); FY26 dividend
//    Rs40 a share (final, approved at the AGM on 21-Jul-2026) on EPS Rs31.44 = 127%; FY25 Rs48 = 84%.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'UTIAMC', 'screener.json');
const REV = { 'Mar 2021': 806.55, 'Mar 2022': 1118.85, 'Mar 2023': 1131.37, 'Mar 2024': 1182.06, 'Mar 2025': 1445.31, 'Mar 2026': 1538.92 };
const QREV = { 'Mar 2025': 360.0, 'Jun 2025': 379.3, 'Sep 2025': 390.0, 'Dec 2025': 394.7, 'Mar 2026': 374.9, 'Jun 2026': 378.7 };
const QFVLOSS = { 'Mar 2025': 10, 'Mar 2026': 176 };
const FIRST = 2021, QFIRST = 'Mar 2025';
const base = p => String(p).replace(' (S)', '');
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);
const MON = { Mar: 3, Jun: 6, Sep: 9, Dec: 12 };
const qkey = p => { const [m, y] = base(p).split(' '); return MON[m] ? +y * 100 + MON[m] : 999999; };
const r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'UTIAMC.patch.js: annual and quarterly Sales = sale of services (treasury income moved to Other Income), Net Profit = profit to owners, years before FY21 and quarters before Mar-2025 dropped, Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  keep.original.periods = pl.periods.slice(); keep.original.qPeriods = q.periods.slice();
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Tax %', 'Dividend Payout %', 'Net Profit']) keep.original[k] = pl.rows[k].slice();
  for (const k of ['Sales', 'Expenses', 'Other Income', 'Operating Profit', 'OPM %', 'Net Profit']) keep.original[`q ${k}`] = q.rows[k].slice();
  // 5) realign Tax % and Dividend Payout % (before dropping years)
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('UTIAMC patch: unexpected profit-loss periods');
  const ti = pl.rows['Tax %'];
  if (Math.abs(ti[j] - 23) > 0.6 || Math.abs(ti[t] - 28) > 0.6) throw new Error(`UTIAMC patch: Tax % no longer looks shifted (${ti[j]}, ${ti[t]}); re-check`);
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = pl.rows[k]; pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i])); }
  // 2) profit to owners (annual and quarterly)
  const owners = (sec, p) => S.schedules?.[sec]?.['Net Profit']?.['Profit for EPS']?.[base(p)];
  pl.periods.forEach((p, i) => { const o = owners('profit-loss', p); if (o != null && p !== 'TTM') pl.rows['Net Profit'][i] = o; });
  q.periods.forEach((p, i) => { const o = owners('quarters', p); if (o != null) q.rows['Net Profit'][i] = o; });
  // 1) annual revenue split
  pl.periods.forEach((p, i) => {
    if (!(base(p) in REV)) return;
    const s = pl.rows.Sales[i], oi = pl.rows['Other Income'][i], rev = REV[base(p)], tr = s - rev;
    if (tr < -50 || tr > 700) throw new Error(`UTIAMC patch: ${p} sales ${s} vs sale of services ${rev}: check before building`);
    pl.rows.Sales[i] = r2(rev); pl.rows['Other Income'][i] = r2(oi + tr);
    pl.rows['Operating Profit'][i] = r2(rev - pl.rows.Expenses[i]); pl.rows['OPM %'][i] = Math.round((rev - pl.rows.Expenses[i]) / rev * 100);
  });
  const g = pl.rows['Sales growth'];
  if (g) pl.periods.forEach((p, i) => { if (base(p) in REV && i > 0 && base(pl.periods[i - 1]) in REV) g[i] = Math.round((pl.rows.Sales[i] / pl.rows.Sales[i - 1] - 1) * 100); });
  // 3) quarterly revenue split
  q.periods.forEach((p, i) => {
    if (!(base(p) in QREV)) return;
    const s = q.rows.Sales[i], oi = q.rows['Other Income'][i], rev = QREV[base(p)], fv = QFVLOSS[base(p)] || 0;
    const ex = q.rows.Expenses[i] - fv, oiN = s + oi - rev - fv;
    q.rows.Sales[i] = r2(rev); q.rows.Expenses[i] = r2(ex); q.rows['Other Income'][i] = r2(oiN);
    q.rows['Operating Profit'][i] = r2(rev - ex); q.rows['OPM %'][i] = Math.round((rev - ex) / rev * 100);
  });
  const qkeep = q.periods.map(p => qkey(p) >= qkey(QFIRST));
  q.periods = q.periods.filter((_, i) => qkeep[i]);
  for (const k of Object.keys(q.rows)) q.rows[k] = q.rows[k].filter((_, i) => qkeep[i]);
  if (q.rows['YoY Sales growth']) q.rows['YoY Sales growth'] = q.rows['YoY Sales growth'].map(() => null);
  // 4) drop annual years before FY21 from every annual table
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    const k2 = T.periods.map(p => yr(p) >= FIRST);
    T.periods = T.periods.filter((_, i) => k2[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => k2[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, REV, QREV };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  for (const [nm, T] of [['annual', S.tables['profit-loss']], ['quarters', S.tables.quarters]]) {
    console.log(nm, T.periods.join(' | '));
    for (const k of ['Sales', 'Other Income', 'Expenses', 'Operating Profit', 'OPM %', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) if (T.rows[k]) console.log(k.padEnd(18), T.rows[k].join(' | '));
  }
}

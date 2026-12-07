// BALRAMCHIN (Balrampur Chini Mills): in-memory corrections to Screener's consolidated data, applied by src/model.js on every
// build (patchRaw). Idempotent; originals kept under _gamPatch. Net Profit is NOT changed: Balrampur has no minorities
// (Screener's "Minority share" is nil every year), so Screener's Net Profit is already attributable profit (it includes the
// share of profit of the associate, Auxilo Finserve).
// 1) Post-issue share count. Balrampur allotted 93,16,771 shares at ₹483 (₹450 cr preferential issue; promoters took ₹193 cr,
//    pro rata) on 3-Jun-2026, before our 30-Sep-2026 as-of date: shares went from 20.195 cr to 21.127 cr (paid-up capital
//    ₹21,12,67,207; exchange filing, 3-Jun-2026). The engine fixes the share count at FY26 profit ÷ EPS, so FY27-29E EPS would
//    be overstated by 4.6%. We restate FY26 EPS to a pro forma ₹17.89 (₹378 cr ÷ 21.127 cr): every forecast EPS and the target
//    are then on the post-issue count. Reported FY26 EPS was ₹18.74 (statement note). The issue cash (₹450 cr) is added to
//    opening treasury through assumptions.otherTreasury, not here (the Excel export reads the unpatched balance sheet).
//    The house forward-P/E history reads Screener's unpatched EPS, so the multiple history is unaffected.
// 2) Q1FY27 EPS as published. Screener shows ₹2.09 for Jun-2026, apparently restated in a later filing; the company reported
//    basic EPS of ₹2.16 on 11-Aug-2026 (Q1FY27 presentation p.6). We keep the figure public by the as-of date.
// 3) Annual "Tax %" row. Screener's annual tax-rate row for this company is shifted one year to the right (e.g. FY26 shows 22%,
//    which is FY25's rate; Mar-2015 is blank). The row is display-only; we recompute it as (PBT − net profit) ÷ PBT. FY26 =
//    32.4% (consolidated tax ₹181.69 cr on ₹560.15 cr, AR FY26), FY25 = 22.3%.
// 4) Annual "Dividend Payout %" row: shifted the same way (FY26 shows 14%, FY25's payout; the TTM column shows FY26's 19%).
//    We set FY22-26 from the dividends declared (₹2.5, 2.5, 3.0, 3.0, 3.5 a share; AR FY26 p.18) ÷ EPS, so the engine's DPS
//    (EPS x payout) reproduces them; FY26 uses the pro forma EPS (19.6%; 18.7% of reported EPS). Earlier years: shifted back.
// Not changed: the balance sheet, quarterly tax rates (correct), prices, shareholding.
const SHARES_POST_ISSUE = 21.1267207; // crore
const Q1FY27_EPS = 2.16;
const DPS = { 'Mar 2022': 2.5, 'Mar 2023': 2.5, 'Mar 2024': 3.0, 'Mar 2025': 3.0, 'Mar 2026': 3.5 };
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS pro forma on 21.127 cr post-issue shares; Q1FY27 EPS as published (2.16); annual Tax % and Dividend Payout % fixed (Screener rows shifted). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  const j = pl.periods.indexOf('Mar 2026'); if (j < 0) throw new Error('BALRAMCHIN patch: no Mar 2026 column');
  keep.original.eps = R['EPS in Rs'].slice();
  R['EPS in Rs'][j] = r2(R['Net Profit'][j] / SHARES_POST_ISSUE);
  keep.original.taxPct = R['Tax %'].slice();
  R['Tax %'] = pl.periods.map((p, i) => (p === 'TTM' ? R['Tax %'][i] : (R['Profit before tax'][i] > 0 ? r1((R['Profit before tax'][i] - R['Net Profit'][i]) / R['Profit before tax'][i] * 100) : null)));
  keep.original.payout = R['Dividend Payout %'].slice();
  const po = keep.original.payout, t = pl.periods.indexOf('TTM');
  R['Dividend Payout %'] = pl.periods.map((p, i) => (p === 'TTM' ? null : DPS[p] != null ? r1(DPS[p] / R['EPS in Rs'][i] * 100) : (i + 1 < (t < 0 ? po.length : t) ? po[i + 1] : po[i])));
  const Q = S.tables.quarters, k = Q.periods.indexOf('Jun 2026');
  if (k >= 0) { keep.original.q1fy27Eps = Q.rows['EPS in Rs'][k]; Q.rows['EPS in Rs'][k] = Q1FY27_EPS; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_ISSUE };
if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'BALRAMCHIN', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  console.log('FY26 EPS', S._gamPatch.original.eps[j], '->', pl.rows['EPS in Rs'][j], '| implied shares', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(3));
  console.log('Tax %', pl.periods.map((p, i) => `${p.slice(-4)}:${S._gamPatch.original.taxPct[i]}->${pl.rows['Tax %'][i]}`).join(' '));
  console.log('Payout %', pl.periods.map((p, i) => `${p.slice(-4)}:${S._gamPatch.original.payout[i]}->${pl.rows['Dividend Payout %'][i]}`).join(' '));
  console.log('Q1FY27 EPS', S._gamPatch.original.q1fy27Eps, '->', S.tables.quarters.rows['EPS in Rs'][S.tables.quarters.periods.indexOf('Jun 2026')]);
}

// KEC International: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Bank charges back into operating costs. Screener's ANNUAL profit-and-loss adds "Bank (guarantee, letter of credit and
//    other) charges" (a line inside other expenses in KEC's accounts) to Interest, and so lifts Operating Profit by the same
//    amount: FY26 Interest Rs872 cr / Operating Profit Rs1,869 cr on Screener against finance costs of Rs663.60 cr and
//    EBITDA of Rs1,658.57 cr in the FY26 annual report (note 45; segment results). Screener's QUARTERLY table is already on
//    the company's lines (FY26 quarters: interest 151+171+171+170 = Rs663 cr; EBITDA 350+430+430+448 = Rs1,658 cr), so
//    without this patch the annual and quarterly margins disagree (8.0% vs 7.1%) and brokers' 7.1% is not reproduced.
//    Bank charges, Rs crore, consolidated "other expenses" note of each annual report (two years per report):
//      AR FY16: FY15 67.10, FY16 72.25 | AR FY18: FY17 77.95, FY18 88.52 | AR FY20: FY19 86.28, FY20 95.10
//      AR FY22: FY21 97.79, FY22 96.52 | AR FY24: FY23 117.16, FY24 141.39 | AR FY26: FY25 175.35, FY26 208.14
//    Check: Screener Interest less bank charges = reported finance costs in FY15, FY17 and FY19-FY26 (e.g. FY24
//    797 - 141 = 656 vs 655.13). FY16 and FY18 differ by Rs17-19 cr (Screener carries later restated figures); the
//    as-published bank charges are used for those two years too.
//    FY26 is set to the annual report's lines exactly: EBITDA 1,659, finance costs 664, other income -9
//    (other income Rs50.33 cr less the Rs58.78 cr labour-code provision shown as an exceptional item), PBT 789.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's; FY26's sits under TTM): re-aligned, as NHPC.patch.js does. FY26 tax = 1 - 606/789 = 23%; payout = DPS
//    Rs5.50 / EPS Rs22.75 = 24%.
// Shares: 26.62 crore (Rs2 face) since the Sep-2024 QIP (91,11,630 shares at Rs955); FY26 profit / EPS = 26.6 cr, so no
// share-count patch is needed. No minorities (profit attributable to owners = net profit).
// Usage: node tools/authoring/KEC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'KEC', 'screener.json');
const BANK = { 2015: 67.10, 2016: 72.25, 2017: 77.95, 2018: 88.52, 2019: 86.28, 2020: 95.10, 2021: 97.79, 2022: 96.52, 2023: 117.16, 2024: 141.39, 2025: 175.35, 2026: 208.14 };
const FY26 = { ebitda: 1658.57, finance: 663.60, otherIncome: 50.33, exceptional: -58.78, pbt: 789.14 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'KEC.patch.js: bank charges moved from Interest back to Expenses (annual rows); Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  for (const k of ['Expenses', 'Operating Profit', 'OPM %', 'Interest', 'Other Income', 'Tax %', 'Dividend Payout %']) keep.original[k] = R[k].slice();
  pl.periods.forEach((p, i) => {
    const m = /^Mar (\d{4})$/.exec(p); if (!m) return;
    const bc = BANK[+m[1]]; if (bc == null) return;
    const x = Math.round(bc);
    R.Expenses[i] += x; R['Operating Profit'][i] -= x; R.Interest[i] -= x;
    R['OPM %'][i] = Math.round(R['Operating Profit'][i] / R.Sales[i] * 100);
  });
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('KEC patch: no Mar 2026 column');
  R['Operating Profit'][j] = Math.round(FY26.ebitda); R.Expenses[j] = R.Sales[j] - R['Operating Profit'][j];
  R.Interest[j] = Math.round(FY26.finance);
  R['Other Income'][j] = Math.round(FY26.pbt) - R['Operating Profit'][j] + R.Interest[j] + R.Depreciation[j];
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = keep.original[k]; R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, BANK, FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  console.log('PBT check', pl.periods.map((p, i) => pl.rows['Operating Profit'][i] + pl.rows['Other Income'][i] - pl.rows.Interest[i] - pl.rows.Depreciation[i] - pl.rows['Profit before tax'][i]).join(' '));
}

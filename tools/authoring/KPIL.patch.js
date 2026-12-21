// Kalpataru Projects International: in-memory fixes to Screener's CONSOLIDATED data, applied by src/model.js on every
// build (patchRaw). Idempotent; screener.json itself is never edited (KPIL is a peer in the BHEL and NCC sets, so the file
// stays consolidated). Originals kept under S._gamPatch.
// 1. Bank charges back into operating costs. Screener's ANNUAL profit-and-loss adds "Bank Commission and Charges
//    (including ECGC Premium)" (a line inside other expenses in KPIL's accounts) to Interest, and so lifts Operating Profit
//    by the same amount: FY26 Interest Rs693 cr / Operating Profit Rs2,432 cr on Screener against finance costs of
//    Rs500.58 cr and EBITDA of Rs2,239.90 cr in the FY26 annual report (consolidated statement of profit and loss; notes 28,
//    29). Screener's QUARTERLY table is already on the company's lines (FY26 quarters: EBITDA 525+561+513+640 = Rs2,239 cr;
//    interest 122+137+137+105 = Rs501 cr), so without this patch annual and quarterly margins disagree (9.0% vs 8.3%) and
//    the brokers' 8.3% is not reproduced.
//    Bank commission and charges, Rs crore, consolidated "other expenses" note of each annual report (two years per report):
//      AR FY16 (Rs lakh 4,788.21 / 3,576.10): FY15 35.76, FY16 47.88 | AR FY18 (Rs lakh 9,548.49 / 8,483.79): FY17 84.84, FY18 95.48
//      AR FY20: FY19 85.24, FY20 82.41 | AR FY22: FY21 95.98, FY22 125.66 | AR FY24: FY23 154.42, FY24 185.80
//      AR FY26: FY25 197.10, FY26 192.48
//    Check: Screener Interest less bank charges = reported consolidated finance costs in FY15 (337), FY17 (384), FY18 (378),
//    FY19 (401), FY20 (521), FY21 (436), FY22 (396), FY23 (467), FY24 (518), FY25 (577) and FY26 (501). FY16 differs
//    (Screener 462 less 48 = 414 against Rs439 cr in the AR FY16, which was under the old accounting standards; Screener
//    carries the later Ind AS restatement); the as-published charge is used for that year too.
//    FY26 is set to the annual report's lines exactly: EBITDA 2,240, finance costs 501, other income 141 (other income
//    Rs104.87 cr plus net exceptional gain Rs36.58 cr), PBT 1,371.
// 2. Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 Rs1,031 cr; minorities' share
//    was a loss of Rs9.42 cr) while "EPS in Rs" (Rs60.90) is on profit attributable to owners (Rs1,040.05 cr). The engine
//    fixes shares at FY26 profit / EPS: 1,031 / 60.9 = 16.93 cr against 17.08 cr in issue (17,07,72,546 shares of Rs2 after
//    the Dec-2024 QIP of 83,26,394 shares at Rs1,201). Net Profit is put on Screener's own "Profit for EPS" basis, annual
//    and quarterly (UPL / NHPC precedent); FY26 1,040 / 60.9 = 17.08 cr. TTM is left as fetched.
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's; FY26's sits under TTM): re-aligned, as NHPC.patch.js / KEC.patch.js do. FY26 tax = 340.02 / 1,370.65 = 25%;
//    payout = DPS Rs11 / EPS Rs60.90 = 18%.
// Usage: node tools/authoring/KPIL.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'KPIL', 'screener.json');
const BANK = { 2015: 35.76, 2016: 47.88, 2017: 84.84, 2018: 95.48, 2019: 85.24, 2020: 82.41, 2021: 95.98, 2022: 125.66, 2023: 154.42, 2024: 185.80, 2025: 197.10, 2026: 192.48 };
const FY26 = { ebitda: 2239.90, finance: 500.58, otherIncome: 104.87, exceptional: 36.58, pbt: 1370.65, patOwners: 1040.05 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'KPIL.patch.js: bank charges moved from Interest back to Expenses (annual rows); Net Profit = Screener "Profit for EPS" (owners); Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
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
  if (j < 0) throw new Error('KPIL patch: no Mar 2026 column');
  R['Operating Profit'][j] = Math.round(FY26.ebitda); R.Expenses[j] = R.Sales[j] - R['Operating Profit'][j];
  R.Interest[j] = Math.round(FY26.finance);
  R['Other Income'][j] = Math.round(FY26.pbt) - R['Operating Profit'][j] + R.Interest[j] + R.Depreciation[j];
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = keep.original[k]; R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`KPIL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[`${tab}:Net Profit`] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, BANK, FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  console.log('PBT check', pl.periods.map((p, i) => pl.rows['Operating Profit'][i] + pl.rows['Other Income'][i] - pl.rows.Interest[i] - pl.rows.Depreciation[i] - pl.rows['Profit before tax'][i]).join(' '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('implied shares FY26', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2), 'cr');
}

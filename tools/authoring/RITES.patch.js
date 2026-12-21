// RITES: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (TITAGARH, RAILTEL, IRCTC, RVNL and NBCC read it as a peer; they use its
// charts and annual tables as fetched). Originals kept under S._gamPatch.
// 1. Net Profit -> Screener's "Profit for EPS" (profit attributable to owners). REMC Ltd is 51% owned (Ministry of Railways
//    49%), so Screener's "Net Profit" (Rs454 cr in FY26) is before a Rs44 cr minority share while "EPS in Rs" (Rs8.54) is
//    after it: 454 / 8.54 would give 53.2 cr shares against 48.06 cr in issue. With the patch: 410 / 8.54 = 48.0 cr.
//    Check (AR FY26 consolidated P&L): owners Rs410.27 cr, non-controlling interests Rs44.17 cr; decade table FY17-26.
// 2. Annual "Interest": Screener adds a line that is not a finance cost (Rs29.12 cr of stores and spares consumed in FY26,
//    Rs28.02 cr in FY25: 3.80 + 29.12 = 32.9 against Screener's 33) and so overstates annual Operating Profit by the same
//    amount (Rs583 cr against Rs554 cr, the sum of its own four quarters). Finance costs are set to the company's
//    figures (AR FY26 "Decade at a Glance, Consolidated", p.13: 14, 11, 8, 7, 6, 7, 7, 5, 6, 4 for FY17-26) and the
//    difference moves back into Expenses, so annual EBITDA equals the company's EBITDA less the share of joint ventures'
//    profit, which Screener (and we) keep in other income. Profit before tax is unchanged.
// 3. Annual "Tax %" and "Dividend Payout %" rows: checked, they are NOT one column late in this fetch (FY26 tax 153.33 /
//    PBT 607.77 = 25.2% = the 25 under Mar 2026). Screener's payout % is on profit before minorities; left as fetched.
// The share count needs no patch: 48.06 cr shares since the 1:1 bonus of FY25, and Screener's EPS history is restated for
// it and for the FY20 bonus (FY23: 542 / 48.06 = Rs11.28).
// Usage: node tools/authoring/RITES.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'RITES', 'screener.json');
const SHARES = 48.0603774; // crore shares of Rs10 (AR FY26 consolidated P&L, weighted average = shares in issue)
const FIN = { 2017: 14, 2018: 11, 2019: 8, 2020: 7, 2021: 6, 2022: 7, 2023: 7, 2024: 5, 2025: 6, 2026: 4 }; // finance costs, Rs cr

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RITES.patch.js: Net Profit rows replaced by Screener "Profit for EPS" (after minorities); annual Interest set to finance costs per the annual report and the difference moved into Expenses / Operating Profit. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`RITES patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], R = pl.rows;
  if (pl.periods.indexOf('Mar 2026') < 0) throw new Error('RITES patch: no Mar 2026 column');
  for (const k of ['Interest', 'Expenses', 'Operating Profit', 'OPM %']) keep.original[k] = R[k].slice();
  pl.periods.forEach((p, i) => {
    const m = /^Mar (\d{4})$/.exec(p), fin = m && FIN[+m[1]];
    if (fin == null || fin === false) return;
    const d = R.Interest[i] - fin; // the non-finance line Screener put into Interest
    if (d < 0 || d > 40) throw new Error(`RITES patch: unexpected interest gap ${d} in ${p}`);
    R.Interest[i] = fin; R.Expenses[i] += d; R['Operating Profit'][i] -= d;
    R['OPM %'][i] = Math.round(R['Operating Profit'][i] / R.Sales[i] * 100);
  });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, FIN };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  const i = pl.periods.indexOf('Mar 2026'), R = pl.rows;
  console.log('PBT check FY26:', R['Operating Profit'][i] + R['Other Income'][i] - R.Interest[i] - R.Depreciation[i], 'vs', R['Profit before tax'][i]);
  console.log('implied shares FY26 (cr):', (R['Net Profit'][i] / R['EPS in Rs'][i]).toFixed(1), 'vs', SHARES);
}

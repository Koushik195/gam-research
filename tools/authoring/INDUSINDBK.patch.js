// IndusInd Bank: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (brief, 16-Dec note;
// NHPC.patch.js): the value under Mar 2026 is FY25's (tax 27% = ₹950 cr ÷ ₹3,526 cr; payout 0%, no FY25 dividend) and
// FY26's sits under TTM (tax 27% = ₹321 cr ÷ ₹1,210 cr; payout 13% = ₹1.50 ÷ EPS ₹11.41, AR FY26 AGM notice). Checks:
// FY24 dividend ₹16.50 ÷ EPS ₹115.34 = 14% (Screener shows it under Mar 2025); FY23 ₹14 ÷ ₹95.93 = 15% (under Mar 2024).
// Re-align both rows one column to the left. Net Profit needs no patch (no material minorities: EPS × 77.9 cr shares =
// net profit), and the share count is unchanged at 77.9 cr (no issue before 30-Sep-2026).
// Usage: node tools/authoring/INDUSINDBK.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'INDUSINDBK', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'];
  if (pl.periods.at(-1) !== 'TTM' || pl.periods.at(-2) !== 'Mar 2026') throw new Error('INDUSINDBK patch: unexpected periods');
  const keep = { note: 'INDUSINDBK.patch.js: Tax % and Dividend Payout % re-aligned one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-5).join(' | '));
  console.log('Tax %', pl.rows['Tax %'].slice(-5).join(' | '), ' Payout %', pl.rows['Dividend Payout %'].slice(-5).join(' | '));
}

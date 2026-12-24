// JMFINANCIL: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (as NHPC.patch.js):
//   the value under Mar 2025 (Tax 92%) is FY24's (PBT Rs353 cr, profit incl. minorities Rs31 cr after the ARC loss);
//   the payout under Mar 2025 (47%) is FY24's, under Mar 2026 (31%) FY25's (DPS Rs2.70 / EPS Rs8.59 = 31%).
// Re-align them. FY26 values are set from the annual report rather than the TTM column (which, in a December fetch,
// includes a quarter after the 30-Sep-2026 as-of date): payout = DPS Rs3.25 / EPS Rs12.57 = 26% (AR FY26);
// tax = (PBT 1,580 − profit 1,201) / 1,580 = 24%.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JMFINANCIL', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'JMFINANCIL.patch.js: Tax % and Dividend Payout % re-aligned one column; FY26 from AR FY26. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('JMFINANCIL patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < j ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 26;
  pl.rows['Tax %'][j] = Math.round((pl.rows['Profit before tax'][j] - pl.rows['Net Profit'][j]) / pl.rows['Profit before tax'][j] * 100);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %', 'EPS in Rs']) console.log(k, pl.periods.map((p, i) => `${p}:${pl.rows[k][i]}`).join(' '));
}

// HOMEFIRST: in-memory fix to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js precedent):
//   Tax %: the value under Mar 2023 (18%) is FY22's (PBT ₹226 cr, PAT ₹186 cr incl. a one-time deferred-tax reversal);
//     company FY23 = 22.7%, FY24 = 23.6%, FY25 = 23.8%, FY26 = 23.6% (Q1FY27 presentation p42, p46) sit one column right.
//   Dividend Payout %: first dividend was for FY23 (₹2.60, ~10%); FY25 ₹3.70 (8.7%); FY26 ₹5.20 recommended on
//     6-May-2026 (10.0% of EPS ₹51.80; Annual Report FY26). Screener shows FY23's value under Mar 2024, etc.
// Fix: shift both rows one column left (the TTM column, which carries FY26's value, is kept as fetched).
// Usage: node tools/authoring/HOMEFIRST.patch.js (prints the re-aligned rows).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'HOMEFIRST', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HOMEFIRST.patch.js: annual Tax % and Dividend Payout % rows re-aligned one column left (they arrive one year late). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  if (pl.rows['Tax %'][pl.periods.indexOf('Mar 2023')] !== 18) { S._gamPatch = { ...keep, note: 'Tax % row no longer one column late (Mar 2023 is not 18); no change' }; return S; }
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
}

// IIFL: data corrections applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo them).
// Dividend payout: Screener's 'Dividend Payout %' row for IIFL Finance runs one column late (Mar-25 shows 9%, Mar-26 0%,
// TTM 10%). The Annual Report 2025-26 says: "equity shareholders were paid an interim dividend of ₹ 4.00/- (P.Y ₹ Nil) per
// share" (consolidated notes; ₹199.69 cr), i.e. FY25 nil and FY26 ₹4 a share = 10.2% of EPS ₹39.05. Earlier years are
// left as Screener has them (not confirmed from a primary source).
// Usage (check only): node tools/authoring/IIFL.patch.js
const fs = require('fs');
const path = require('path');
const FIX = { 'Mar 2025': 0, 'Mar 2026': 10 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const T = S.tables && S.tables['profit-loss'];
  const row = T && T.rows['Dividend Payout %'];
  const original = {};
  if (row) for (const [p, v] of Object.entries(FIX)) { const i = T.periods.indexOf(p); if (i >= 0) { original[p] = row[i]; row[i] = v; } }
  S._gamPatch = { note: 'Dividend payout FY25/FY26 realigned to the Annual Report 2025-26 (FY25 nil, FY26 ₹4 interim). Originals below.', fetchedAt: S.fetchedAt, original };
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'IIFL', 'screener.json'), 'utf8'));
  const T = S.tables['profit-loss'];
  console.log('before', T.periods.slice(-5), T.rows['Dividend Payout %'].slice(-5));
  patchRaw(S);
  console.log('after ', T.rows['Dividend Payout %'].slice(-5), S._gamPatch.original);
}

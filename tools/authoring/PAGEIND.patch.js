// Page Industries: in-memory fix to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the first column is blank; the
// value under Mar 2026 is FY25's 25% / 138%, and FY26's 26% / 80% sits under TTM). Re-align them, as NHPC.patch.js does.
// Check: FY25 dividends declared Rs900 a share / EPS Rs653.7 = 138%; FY26 Rs550 / Rs684.8 = 80% (AR FY26).
// Nothing else is changed: the accounts are standalone with no minorities, and the share count (FY26 profit / EPS = 1.1157 cr)
// matches the 1.1154 cr shares in issue.
// Usage: node tools/authoring/PAGEIND.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'PAGEIND', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PAGEIND.patch.js: Tax % and Dividend Payout % moved one column earlier (they arrive one column late). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  if (pl.rows['Dividend Payout %'][0] !== '' && pl.rows['Dividend Payout %'][0] != null) throw new Error('PAGEIND patch: payout row no longer starts blank; check the alignment before patching');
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
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].join(' | '));
}

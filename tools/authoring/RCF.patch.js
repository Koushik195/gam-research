// RCF: in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Only one fix: Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch
// (the value under Mar 2026 is FY25's 26% / 30%; FY26's sits under TTM). Check: FY26 tax Rs181.95 cr on PBT
// Rs609.40 cr = 29.9% (the "TTM" value, 30); FY21 tax 27.5% (the value under Mar 2022, 28; Screener shows -3
// under Mar 2021). Payout: DPS Rs2.84 on EPS Rs3.77 in FY20 = 75% (Screener shows 76 under Mar 2021);
// FY26 DPS Rs2.34 on EPS Rs7.75 = 30%. Both rows are shifted back by one column, as NHPC.patch.js does.
// No profit or share-count change: RCF has no minorities and FY26 profit / EPS (427 / 7.75) = 55.1 cr shares,
// against 55.17 cr in issue. The Excel export reads raw screener.json and is not affected by this patch
// (the two rows are display-only history).
// Usage: node tools/authoring/RCF.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'RCF', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RCF.patch.js: Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('RCF patch: no Mar 2026 column');
  // Apply only when the misalignment is present (FY26 tax should be ~30%, FY21 ~28%).
  const i21 = pl.periods.indexOf('Mar 2021');
  if (pl.rows['Tax %'][i21] < 0) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k].join(' | '));
}

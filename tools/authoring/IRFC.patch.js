// IRFC: in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener serves IRFC on a standalone basis (the company has no subsidiaries, joint ventures or associates and does
// not prepare consolidated accounts: Q1FY27 results note 12), so standalone is the whole company.
// 1. Net Profit is already attributable (no minority interests) and the share count has not changed since the Jan-2021
//    IPO (1,306.85 crore shares; the government's Feb-2026 and Jun-2026 offers for sale sold existing shares), so no
//    profit or share patch is needed: FY26 PAT Rs7,009 cr / EPS Rs5.36 = 1,307.7 crore (rounding of EPS).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 32% payout; FY26's 39% sits under TTM). Re-align them as NHPC.patch.js does. Checks against
//    dividends declared: FY26 Rs2.10 (two interims of Rs1.05) / EPS Rs5.36 = 39%; FY25 Rs1.60 / Rs4.98 = 32%;
//    FY24 Rs1.50 / Rs4.91 = 31%; FY23 Rs1.50 / Rs4.85 = 31%; FY22 Rs1.40 / Rs4.66 = 30%.
// Usage: node tools/authoring/IRFC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'IRFC', 'screener.json');
const SHARES = 1306.8506; // crore (13,06,85,06,000 shares of Rs10; AR FY2025-26, Q1FY27 results)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IRFC.patch.js: annual Tax % and Dividend Payout % re-aligned one column (Screener lag). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  if (!pl || pl.periods.indexOf('Mar 2026') < 0) throw new Error('IRFC patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.slice(-8).forEach((p, n) => { const i = pl.periods.length - 8 + n; console.log(p, 'payout', pl.rows['Dividend Payout %'][i], 'tax', pl.rows['Tax %'][i], 'NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i]); });
  const i = pl.periods.indexOf('Mar 2026');
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(1), 'vs', SHARES);
}

// LODHA: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the -44% under Mar 2022
//    is FY21's tax credit: PBT Rs33 cr, profit Rs48 cr; the 22% under TTM is FY26's: tax Rs940.6 cr on PBT Rs4,371.3 cr,
//    annual report FY26). Re-aligned as NHPC.patch.js does. FY26 payout = dividend Rs4.25 / EPS Rs34.32 = 12%.
// 2. Look-ahead guard on the shareholding table: columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped, and
//    the yearly column labelled "Apr 2001" (a mislabelled pre-listing figure) is dropped too.
// No profit, balance-sheet or share-count row is changed. Minorities are small (Rs2.5 cr of Rs3,431 cr in FY26), so
// Screener's Net Profit / EPS gives 99.97 cr shares against 99.89 cr in issue at 31-Mar-2026 (annual report): left as is.
// Check: node tools/authoring/LODHA.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'LODHA', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 99.8915116; // crore, 31-Mar-2026 (annual report FY26, shareholding table)

function trim(T, last, first = 0) {
  if (!T) return 0;
  const keep = T.periods.map(p => ym(p) <= last && ym(p) >= first), n = keep.filter(k => !k).length;
  if (!n) return 0;
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
  return n;
}
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: '', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('LODHA patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (pl.rows['Tax %'][j] !== 22) throw new Error(`LODHA patch: FY26 tax ${pl.rows['Tax %'][j]}% after re-alignment, expected 22% (has Screener fixed the row?)`);
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603, 202101);
  keep.note = `LODHA.patch.js: Tax % and Dividend Payout % moved one column left; shareholding columns dropped: ${q} quarterly, ${y} yearly.`;
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(S._gamPatch.note);
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
  console.log(S.shareholding.quarterly.periods.slice(-3), S.shareholding.yearly.periods);
}

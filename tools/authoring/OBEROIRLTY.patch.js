// OBEROIRLTY: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 14% under Mar 2024
//    is FY23's: PBT Rs2,224 cr, profit Rs1,905 cr; the 23% under TTM is FY26's: tax Rs768.2 cr on PBT Rs3,275.6 cr,
//    annual report FY26 segment note). Re-aligned as NHPC.patch.js and LODHA.patch.js do. FY26 payout = dividend Rs8 / EPS Rs68.96 = 12%.
// 2. Look-ahead guard on the shareholding table: columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped.
// No profit, balance-sheet or share-count row is changed. There are no minorities of note: Screener's Net Profit / EPS gives
// 36.35 cr shares against 36.36 cr in issue (Rs363.6 cr of Rs10 shares, annual report FY26).
// Check: node tools/authoring/OBEROIRLTY.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'OBEROIRLTY', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 36.3602237; // crore, 31-Mar-2026 (annual report FY26: interim dividend of Rs2 a share = Rs7,272.04 lakh)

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
  if (j < 0) throw new Error('OBEROIRLTY patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (pl.rows['Tax %'][j] !== 23) throw new Error(`OBEROIRLTY patch: FY26 tax ${pl.rows['Tax %'][j]}% after re-alignment, expected 23% (has Screener fixed the row?)`);
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  keep.note = `OBEROIRLTY.patch.js: Tax % and Dividend Payout % moved one column left; shareholding columns dropped: ${q} quarterly, ${y} yearly.`;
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

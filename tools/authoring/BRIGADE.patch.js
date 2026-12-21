// BRIGADE: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Net Profit -> profit attributable to owners (Screener's own "Profit for EPS" schedule). Screener's consolidated
//    "Net Profit" row is before minorities (FY26 Rs725 cr) while EPS is after them (Rs19.76 on the post-bonus share count;
//    owners' profit Rs644.4 cr, annual report FY26 p.361). Minorities are large: 25.91% of Brigade Hotel Ventures (listed
//    31-Jul-2025) and 49% of the GIC office SPVs (Brigade Properties, Perungudi Real Estates). Without this the engine
//    infers 36.7 cr shares; with it 32.59 cr against 32.63 cr in issue after the 1:3 bonus (record date 17-Jun-2026).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the 20% under TTM is FY26's:
//    tax Rs179 cr on PBT Rs904 cr; the 8% is FY26's payout). Re-aligned as NHPC.patch.js / LODHA.patch.js do.
// 3. Look-ahead guard on the shareholding table: columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped.
// Check: node tools/authoring/BRIGADE.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'BRIGADE', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 32.626; // crore, after the 1:3 bonus (Prabhudas Lilladher 17-Aug-2026: 326.26 mn; AR FY26: 24.459 cr before it)

function trim(T, last) {
  if (!T) return 0;
  const keep = T.periods.map(p => ym(p) <= last), n = keep.filter(k => !k).length;
  if (!n) return 0;
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
  return n;
}
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: '', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BRIGADE patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit']; keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('BRIGADE patch: no Mar 2026 column');
  if (pl.rows['Net Profit'][j] !== 644) throw new Error(`BRIGADE patch: FY26 owners' profit ${pl.rows['Net Profit'][j]}, expected 644`);
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (pl.rows['Tax %'][j] !== 20) throw new Error(`BRIGADE patch: FY26 tax ${pl.rows['Tax %'][j]}% after re-alignment, expected 20% (has Screener fixed the row?)`);
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  keep.note = `BRIGADE.patch.js: Net Profit rows -> Profit for EPS (owners); Tax % and Dividend Payout % moved one column left; shareholding columns dropped: ${q} quarterly, ${y} yearly.`;
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(S._gamPatch.note);
  console.log(pl.periods.join(' | ')); for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].join(' | '));
  console.log('implied shares', pl.rows['Net Profit'].map((v, i) => (v / pl.rows['EPS in Rs'][i]).toFixed(2)).join(' | '));
  console.log(S.shareholding.quarterly.periods.slice(-3), S.shareholding.yearly.periods.slice(-2));
}

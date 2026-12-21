// ABREL: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Net Profit -> Screener's own "Profit for EPS" (attributable to owners). The group has partners in several project
//    companies, so profit before minorities differs from the owners' share (FY26: loss Rs114.8 cr before, Rs103.2 cr after;
//    annual report FY26). The engine takes shares as Net Profit / EPS: unpatched that gives 12.4 cr shares against
//    11.17 cr in issue (111,695,680; annual report FY26 note 12). After the patch: 11.15 cr.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 46% under Mar 2025
//    is FY24's: PBT Rs112 cr, profit Rs60 cr). Moved one column left, as NHPC.patch.js and LODHA.patch.js do.
// 3. Look-ahead guard on the shareholding table: columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped.
// What is NOT changed, and what the reader must know (said in the report's statement notes):
//    - Screener's FY24, FY25 and FY26 columns are continuing operations (real estate, rent, small others) as restated in
//      the FY25 and FY26 annual reports, both published before 30-Sep-2026; FY23 and earlier still include pulp and paper
//      (and textiles before FY24). The profit of the paper business in FY24-FY26 sits inside Screener's "Other Income"
//      (its schedule row "Exceptional items"), so "Other Income" and "Profit before tax" include discontinued operations.
//    - The Sep 2026 quarter and half-year columns (released after 30-Sep-2026) are dropped by the engine's as-of freeze.
// Check: node tools/authoring/ABREL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ABREL', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 11.169568; // crore, 31-Mar-2026 (annual report FY26, note 12)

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
    if (!T || !pfe) throw new Error(`ABREL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2025');
  if (j < 0) throw new Error('ABREL patch: no Mar 2025 column');
  if (pl.rows['Tax %'][j] === 46) {
    for (const k of ['Tax %', 'Dividend Payout %']) { const r = pl.rows[k]; keep.original[k] = r.slice(); pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  } else if (pl.rows['Tax %'][j - 1] !== 46) throw new Error(`ABREL patch: FY24 tax of 46% not found where expected (has Screener fixed the row?)`);
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  keep.note = `ABREL.patch.js: Net Profit = Profit for EPS (owners); Tax % and Dividend Payout % moved one column left; shareholding columns dropped: ${q} quarterly, ${y} yearly.`;
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(S._gamPatch.note);
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].slice(i - 4, i + 2).join(' | '));
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'vs issued', SHARES_ISSUED, '|', S.shareholding.quarterly.periods.slice(-2), S.shareholding.yearly.periods.slice(-2));
}

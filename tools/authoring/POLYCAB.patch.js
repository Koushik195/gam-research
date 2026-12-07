// POLYCAB (Polycab India): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Attributable profit. Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs2,708 cr;
// Q1FY27 Rs797 cr) while "EPS in Rs" is AFTER them (FY26 Rs177.48). Minorities are small but growing (Dowells Cable
// Accessories 60% owned, Tirupati Reels 55% owned; AR FY26 BRSR section A): Rs36 cr in FY26, Rs12 cr in Q1FY27. The engine
// infers shares as Net Profit / EPS, which gives 15.26 cr instead of the real 15.06 cr (AR FY26 note 16: 15,05,50,508
// shares at Mar-2026). We put Net Profit on Screener's own "Profit for EPS" basis (profit to owners; FY26 Rs2,672 cr), as
// UPL/HFCL do. Forecast minorities sit inside the tax line of assumptions.json (the engine has no minority line).
// The house forward-P/E history reads Screener's EPS row, which is already after minorities, so it is unaffected.
// Usage: applied automatically by src/model.js; `node tools/authoring/POLYCAB.patch.js` prints the effect.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'POLYCAB', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`POLYCAB patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 net profit (attributable)', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares (cr)', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '| original', S._gamPatch.original['profit-loss'][i]);
}

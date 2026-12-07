// DIXON (Dixon Technologies): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs1,644 cr) while
// "EPS in Rs" is AFTER them (Rs236.61). Dixon's minorities are large and growing: Ismartu India 49.9% (Transsion's
// former Indian maker), Dixon Electro Appliances 49% (telecom, with Beetel), Kunshan Q Tech India 49%, Califonix 50%
// (boAt JV), Dixon IT Devices 40% (Inventec) and Dixtel Infocom 26% (Longcheer) (AR FY26, consolidated note on group
// structure). NCI took Rs205 cr of FY26 profit (Q4FY26 presentation). The engine infers shares as Net Profit / EPS,
// which would give 6.95 cr shares instead of ~6.08 cr, so we replace the row with Screener's own "Profit for EPS"
// schedule (= profit attributable to owners; FY26 Rs1,439 cr). Originals kept under _gamPatch.
// Forecasts carry minorities inside the tax line (assumptions.json taxRate; engine has no minority line).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`DIXON patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'DIXON', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

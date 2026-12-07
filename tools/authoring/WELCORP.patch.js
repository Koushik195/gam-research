// WELCORP: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Attributable profit. Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests, while "EPS in Rs"
// is AFTER them. The main minority is the 44.83% outside stake in Welspun Specialty Solutions (listed as WELSPLSOL; Welspun
// Corp owns 55.17% at Mar-2026), plus small ones in Welspun Mauritius Holdings and others. Minorities are small today
// (FY26 Rs7 cr; FY25 -Rs6 cr; Q1FY27 Rs2 cr) but the engine derives the share count from FY26 profit / EPS, so we put Net
// Profit on Screener's own "Profit for EPS" basis (= profit to owners; FY26 Rs1,613 cr), as UPL/HFCL do. Implied shares
// become 1,613 / 61.15 = 26.38 cr (26.4 cr outstanding, AR FY26). Forecast minorities sit inside the tax line of
// assumptions.json (the engine has no minority line).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`WELCORP patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'WELCORP', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

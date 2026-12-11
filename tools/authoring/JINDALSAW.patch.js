// JINDALSAW: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Attributable profit. Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests, while "EPS in Rs"
// is AFTER them. Jindal Saw's minorities are NEGATIVE in most years: the 43.58% outside holders of Jindal ITF (loss-making;
// NTPC dispute) absorb part of its losses, so profit to owners is ABOVE the Net Profit row (FY26: Rs973 cr to owners vs
// Rs925 cr; Q1FY27 Rs104 cr vs Rs91 cr; FY25 Rs1,738 cr vs Rs1,458 cr, when Jindal ITF reversed a Rs235 cr deferred-tax asset).
// The engine derives the share count from FY26 profit / EPS, so we put Net Profit on Screener's own "Profit for EPS" basis
// (= profit to owners), as UPL/HFCL/WELCORP do. Implied shares become 973 / 15.22 = 63.9 cr (63.95 cr outstanding, AR FY26:
// equity capital Rs63.95 cr of Rs1 shares after the Rs2 -> Rs1 split; Screener's per-share history is already split-adjusted).
// Forecast minorities sit inside the tax line of assumptions.json (the engine has no minority line).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JINDALSAW patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'JINDALSAW', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2024', 'Mar 2025', 'Mar 2026']) { const i = pl.periods.indexOf(p); console.log(p, 'Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)); }
}

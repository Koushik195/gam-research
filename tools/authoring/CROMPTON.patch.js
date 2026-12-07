// CROMPTON: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 -Rs230.8 cr; FY25 Rs564 cr) while "EPS in Rs"
// is AFTER minorities (FY26 -Rs3.76 = -Rs242.2 cr owners' share; FY25 Rs8.64 = Rs556 cr). The minorities are the 25% public
// shareholders of Butterfly Gandhimathi Appliances (Rs11.4 cr of FY26 profit, AR FY26). The engine infers shares as Net Profit /
// EPS, so the row must be on the owners' basis, as UPL / VOLTAS do. We replace it with Screener's own "Profit for EPS"
// schedule. In memory only (src/model.js applies patchRaw on every build); screener.json itself is never edited.
// The FY26 exceptional items (Rs756 cr, mostly the Rs716 cr Butterfly impairment) are left in the reported history; the
// valuation uses EPS before exceptional items, computed in CROMPTON.ctx.js.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CROMPTON patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // (2) Drop the empty pre-demerger shell year 'Mar 2015 (S)' (revenue 0, Screener standalone column) from the annual tables:
  // with zero revenue it puts #DIV/0! cells into the Excel Model sheet (growth, margins, days ratios for FY15). History starts FY16.
  keep.droppedPeriods = [];
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab];
    const idx = T?.periods.findIndex(p => /^Mar 2015/.test(p));
    if (idx == null || idx < 0) continue;
    keep.droppedPeriods.push(`${tab}: ${T.periods[idx]}`);
    T.periods = T.periods.filter((_, i) => i !== idx);
    for (const k2 of Object.keys(T.rows)) if (Array.isArray(T.rows[k2])) T.rows[k2] = T.rows[k2].filter((_, i) => i !== idx);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'CROMPTON', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), j = pl.periods.indexOf('Mar 2025');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2),
    '| FY25', pl.rows['Net Profit'][j], pl.rows['EPS in Rs'][j], (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2));
}

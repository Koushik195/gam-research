// SANSERA: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is before minority interests (FY26 Rs327 cr) while
//    "EPS in Rs" is after them (Rs51.99). Minorities are small: 30% of Fitwel Tools and Forgings (FY26 Rs2.8 cr, AR FY26
//    consolidated P&L: owners Rs3,240.88 mn, non-controlling interests Rs27.72 mn) and, from Jul-2026, 40% of the Nichidai
//    Sansera JV. We put Net Profit on Screener's own "Profit for EPS" basis (FY26 Rs324 cr), as UPL.patch.js /
//    CRAFTSMAN.patch.js do, so the engine's share count (FY26 profit / EPS = 6.23 cr) matches the 6.233 cr shares at
//    Mar-26 (AR FY26 note 18) and the 6.240 cr at Jun-26 (shareholding pattern).
// 2) Annual history starts at FY19. Screener's FY16-FY18 columns are standalone ("(S)") on the consolidated page, so they
//    are dropped (CRAFTSMAN.patch.js / SONACOMS.patch.js precedent).
// The QIP (Rs1,200 cr, allotted Oct-2024) is already in the FY25 and FY26 balance sheets: no share-count or balance-sheet
// patch is needed.
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (attributable); FY16-18 standalone columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SANSERA patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  keep.droppedYears = [];
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab]; if (!T) continue;
    const idx = T.periods.map((p, i) => (/\(S\)/.test(p) ? i : -1)).filter(i => i >= 0);
    if (tab === 'profit-loss') keep.droppedYears = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const r of Object.keys(T.rows)) T.rows[r] = T.rows[r].filter((_, i) => !idx.includes(i));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'SANSERA', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss']; console.log(pl.periods.join(' | ')); console.log(pl.rows['Net Profit'].join(' | ')); console.log(pl.rows['EPS in Rs'].join(' | '));
  const q = S.tables.quarters; console.log(q.periods.join(' | ')); console.log(q.rows['Net Profit'].join(' | '));
}

// TRAVELFOOD: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1) Drop Screener's Mar-2016 and Mar-2020 to Mar-2022 annual columns. Why: Mar-2016 sits alone four years before the rest, and
//    FY20-FY22 are on a different accounting basis from the restated FY23-FY26 accounts: Screener shows no lease liabilities in
//    those years (Rs0 vs Rs352 cr at Mar-23), depreciation of Rs17-22 cr (FY23 Rs83 cr) and interest of Rs2-5 cr (FY23 Rs48 cr),
//    i.e. no Ind AS 116 lease accounting, and FY21-FY22 are the Covid years. Joining them to FY23 would show a margin and
//    depreciation step that never happened in the business. History therefore starts in FY23, the first year of the restated
//    Ind AS accounts in the IPO prospectus (Jul-2025). Precedents: THELEELA, AETHER, CROMPTON.
// 2) Net Profit on the attributable basis: Screener's consolidated "Net Profit" is before minorities (FY26 Rs452 cr) while
//    "EPS in Rs" is after them (owners Rs441 cr). The engine infers shares as Net Profit / EPS (452 / 33.49 = 13.5 cr instead of
//    the ~13.17 cr in issue), so the row is replaced by Screener's own "Profit for EPS" schedule (UPL / JUBLFOOD precedent).
// The Sep-2026 quarter and half-year balance-sheet columns are dropped by the as-of freeze (asOf 2026-09-30).
const DROP = new Set(['Mar 2016', 'Mar 2020', 'Mar 2021', 'Mar 2022']);
const TABS = ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios'];
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Dropped Mar-2016 and FY20-FY22 (no Ind AS 116); Net Profit rows replaced by Screener "Profit for EPS".', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  for (const t of TABS) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.has(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.has(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of TABS) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.has(p)) delete item[p];
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TRAVELFOOD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'TRAVELFOOD', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters', 'balance-sheet']) console.log(t, S.tables[t].periods.join(' | '), '\n', (S.tables[t].rows['Net Profit'] || S.tables[t].rows.Borrowings).join(' | '));
  console.log(S._gamPatch.dropped.length, 'columns dropped');
}

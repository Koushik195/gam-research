// ZENTEC: two in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (screener.json is never edited).
// 1) Net Profit -> Screener's own "Profit for EPS" schedule (profit attributable to Zen's owners, after minorities), as UPL /
//    MOTHERSON. Why: Screener's consolidated "Net Profit" is profit BEFORE minorities (FY26 Rs218 cr) while "EPS in Rs" is after them
//    (Rs21.43); the engine infers shares as Net Profit / EPS, which would give 10.2 cr shares instead of the real 9.03 cr.
//    Minorities were material in FY25-26 (Rs19 cr and Rs24 cr): 24% outside holders in Unistring (UTS) and, until Oct-2025, in
//    Applied Research International (ARI); 49% in Vector Technics. FY26 check: Profit for EPS Rs193 cr = the company's "PAT adjusted for
//    non-controlling interests" Rs193.45 cr (Q4FY26 investor presentation).
// 2) Drop FY14-FY17: Screener has no Mar-2018 column, so FY17 would sit next to FY19 as if consecutive (growth formulas wrong), and
//    FY14 has profit before tax of Rs0 cr (#DIV/0! in the Excel Model sheet). History starts in FY19 (precedents: AETHER, CROMPTON).
// Idempotent. Usage: node tools/authoring/ZENTEC.patch.js (prints the result).
const DROP = /^Mar 201[4-7]\b/;
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit replaced by Screener "Profit for EPS" (after minorities); FY14-FY17 dropped (no FY18 column).', fetchedAt: S.fetchedAt, original: {}, dropped: [] };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ZENTEC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ZENTEC', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(pl.periods.join(', '));
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

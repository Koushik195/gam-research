// AETHER: drop the FY15-FY17 standalone shell years from Screener's annual tables.
// Why: Screener's "Mar 2015 (S)" and "Mar 2016 (S)" columns carry sales of Rs1 cr / Rs0 cr and net profit of Rs0 cr (Aether was
// incorporated in 2013 and was still building its first plant); "Mar 2017 (S)" has sales of Rs24 cr but profit before tax and
// other income of ~Rs0 cr, which leaves one #DIV/0! (other income as % of PBT). The zeros put #DIV/0! cells into the Excel Model sheet
// (growth and ratio formulas, first E9 =E8/D8-1). History now starts in FY18; nothing else changes (forecast base FY26, share
// count, profit and the valuation are untouched). In memory only: src/model.js applies patchRaw on every build and Excel
// follows the model's history columns; screener.json itself is never edited. Precedents: CROMPTON, JUBLINGREA.
// Idempotent. Usage: node tools/authoring/AETHER.patch.js (prints the remaining periods).
const DROP = /^Mar 201[567]\b/;
function patchRaw(S) {
  const dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  if (dropped.length) S._gamPatch = { note: 'Dropped the FY15-FY17 standalone shell years (zero sales/profit).', fetchedAt: S.fetchedAt, dropped };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'AETHER', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
  console.log(S._gamPatch?.dropped);
}

// THELEELA: drop the FY20-FY22 standalone columns from Screener's annual tables.
// Why: Screener's "Mar 2020 (S)" to "Mar 2022 (S)" columns are the standalone accounts of Schloss Bangalore Ltd, which then
// owned one hotel (The Leela Palace Bengaluru: sales Rs87 / 46 / 115 cr). From FY23 the columns are the consolidated five-palace
// group as restated in the IPO prospectus (sales Rs860 cr). Joining the two would show a 647% "growth" that never happened.
// History now starts in FY23; nothing else changes (forecast base FY26, share count, profit and valuation are untouched).
// In memory only: src/model.js applies patchRaw on every build; screener.json itself is never edited. Precedents: AETHER, CROMPTON.
// No other patch is needed: net profit / EPS = 403 / 12.07 = 33.39 cr shares, the actual count (33,39,57,878; AR FY26), and
// the Sep-2026 columns are dropped by the as-of freeze. Idempotent. Usage: node tools/authoring/THELEELA.patch.js
const DROP = /\(S\)/;
const TABS = ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios'];
function patchRaw(S) {
  const dropped = [];
  for (const t of TABS) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of TABS) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  if (dropped.length) S._gamPatch = { note: 'Dropped the FY20-FY22 standalone (one-hotel) years.', fetchedAt: S.fetchedAt, dropped };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'THELEELA', 'screener.json'), 'utf8')));
  for (const t of TABS) console.log(t, S.tables[t].periods.join(', '));
  console.log(S._gamPatch?.dropped);
}

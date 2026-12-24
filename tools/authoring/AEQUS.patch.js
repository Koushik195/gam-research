// AEQUS (Aequs Ltd): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1) Drop FY22. Screener's "Mar 2022 (S)" column is the STANDALONE parent (revenue ₹52 cr against ₹812 cr consolidated
//    in FY23; a ₹157 cr negative other income from impairments of subsidiary investments): a different perimeter from
//    the consolidated FY23-FY26 columns, so growth and ratios across FY22→FY23 would be meaningless. The RHP's restated
//    consolidated accounts start in FY23 (AETHER / CROMPTON / PINELABS precedent: drop non-comparable early years).
// 2) Minorities. FY23 and FY24 net profit include the minorities' share of losses (₹11 cr and ₹3 cr; Screener schedule
//    "Minority share"); Net Profit → Screener's "Profit for EPS" (loss to owners), as UPL/MOTHERSON. FY25-FY26 are equal.
// 3) FY26 EPS on the actual share count. Screener's −₹1.69 implies 66.9 cr shares (weighted for the Dec-2025 IPO); the
//    engine fixes forecast shares at FY26 profit ÷ FY26 EPS. Shares outstanding at 31-Mar-2026 and 30-Jun-2026:
//    67,06,65,973 (equity share capital ₹6,706.66 mn at ₹10 face value; AR FY26 consolidated balance sheet and Q1FY27
//    presentation p.14, 29-Jul-2026). FY26 EPS is restated to net profit ÷ 67.0666 cr; reported basic EPS (−₹1.87,
//    weighted, continuing operations) is kept in the statement notes.
const DROP = /^Mar 2022\b/;
const SHARES = 67.0666; // crore, at 31-Mar-2026 and 30-Jun-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'AEQUS.patch.js: FY22 standalone column dropped; FY23-24 net profit to owners; FY26 EPS on 67.07 cr shares.', fetchedAt: S.fetchedAt, dropped: [], npOriginal: null, epsOriginal: null };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = S.tables['profit-loss'], pfe = S.schedules?.['profit-loss']?.['Net Profit']?.['Profit for EPS'] || {};
  keep.npOriginal = pl.rows['Net Profit'].slice();
  pl.periods.forEach((p, i) => { if (/^Mar 202[34]$/.test(p) && typeof pfe[p] === 'number') pl.rows['Net Profit'][i] = pfe[p]; });
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('AEQUS patch: no Mar 2026 column');
  keep.epsOriginal = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES * 1e5) / 1e5;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'AEQUS', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(', '));
  console.log('NP', pl.rows['Net Profit'].join(', '), '| EPS', pl.rows['EPS in Rs'].join(', '), '| dropped', S._gamPatch.dropped.join('; '));
}

// ITC: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs21,018 cr) while "EPS in Rs" is AFTER
// minorities (Rs16.51). The engine infers shares as Net Profit / EPS, which gives 1,273 cr shares instead of the real
// 1,252.95 cr (share capital Rs1,252.95 cr at Re1, consolidated balance sheet 31-Mar-2026): a 1.6% gap on every per-share
// value. ITC's minorities are mainly the 39% outside holders of Surya Nepal (ITC 61%) (cigarettes and FMCG in Nepal): Rs329 cr in FY26
// (AR FY26 consolidated P&L: owners Rs20,689.47 cr, non-controlling interests Rs328.68 cr). We replace the row with
// Screener's own "Profit for EPS" schedule (= PATMI), as ASIANPAINT.patch.js and TATACHEM.patch.js do. FY25 stays as
// reported (Rs34,747 cr incl. the Rs14,653 cr after-tax gain on the hotels demerger); ITC.own.js strips exceptional items for
// the multiple. The original row is kept under _gamPatch. Idempotent; never edits screener.json on disk.
// Usage: node tools/authoring/ITC.patch.js  (prints the check; src/model.js applies patchRaw in memory)
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ITC', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ITC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), '(actual 1,252.95 cr)');
}

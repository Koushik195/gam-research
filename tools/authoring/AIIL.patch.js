// AIIL (Authum Investment & Infrastructure): in-memory fixes to Screener's consolidated data.
// 1) Screener's annual "Tax %" row arrives one column late (NHPC.patch.js): e.g. FY25 tax was -4.3% of PBT (PBT Rs4,067 cr,
//    profit Rs4,241 cr) but -4 sits under Mar 2026. Re-aligned; FY26 set from the audited FY26 consolidated results (current tax
//    Rs14.31 cr + deferred tax Rs171.19 cr + earlier years Rs0.19 cr = Rs185.69 cr on PBT Rs2,115.03 cr = 8.8%). No dividends
//    were declared for FY23-FY26, so the payout row (all zero) needs no fix.
// 2) FY15-FY22 are dropped. Until FY22 Authum was a small standalone investment company (Screener shows standalone columns,
//    marked (S)); FY19-FY20 were losses, revenue was negative in two years and depreciation rounds to Rs0 cr in FY15-FY22, which
//    makes capex / depreciation 0/0 in the Excel model. Consolidated history starts in FY23 (Reliance Commercial Finance became a
//    subsidiary on 14-Oct-2022).
// 3) FY26 profit set to the profit attributable to owners (Rs1,931.09 cr; Screener shows Rs1,929 cr including a Rs1.74 cr
//    non-controlling-interest loss) and EPS to that profit / 84.92255 crore shares (after the 4:1 bonus allotted on
//    14-Jan-2026), so the engine's share count is exact.
// Applied in memory by src/model.js; screener.json itself is never edited. Check: node tools/authoring/AIIL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'AIIL', 'screener.json');
const SHARES = 84.92255, FY26TAX = 8.8, FY26PAT = 1931.09;
const DROP = /^Mar 20(1[5-9]|2[0-2])\b/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'AIIL.patch.js: Tax % re-aligned (FY26 from the audited results); FY26 profit to owners; FY15-FY22 dropped.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('AIIL patch: no Mar 2026 column');
  const r = pl.rows['Tax %']; keep.original['Tax %'] = r.slice();
  pl.rows['Tax %'] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  pl.rows['Tax %'][j] = FY26TAX;
  pl.rows['Net Profit'][j] = FY26PAT; pl.rows['EPS in Rs'][j] = Math.round(FY26PAT / SHARES * 10000) / 10000;
  keep.dropped = [];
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

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} cr (actual ${SHARES} cr)`);
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | '));
}

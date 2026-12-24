// PINELABS (Pine Labs): in-memory fixes applied by src/model.js on every build (patchRaw); screener.json is never edited.
// 1. Drop FY20-FY22. Pine Labs was a Singapore-headed group until the "flip": Pine Labs Limited, Singapore, the erstwhile
//    holding company, amalgamated into the Indian company (Singapore High Court 9-May-2024, NCLT Chandigarh 9-Apr-2025,
//    NCLAT 1-May-2025; effective 6-Jun-2025; AR FY26 p.84 and note 49). Screener's FY23-FY26 columns carry the restated
//    group accounts (FY23 equity capital ₹0.02 cr, FY24-25 ₹0.1 cr, matching the AR's restated Mar-2025 column), while
//    FY20-FY22 (equity capital ₹12-14 cr, revenue ₹848 / 670 / 932 cr against ₹1,598 cr in FY23) look like the old Indian
//    sub-group before the flip: a different perimeter (our inference from the share capital and the revenue jump; the
//    RHP's restated accounts cover FY23 onward). Growth and ratio formulas across FY22→FY23 would be meaningless, so
//    history starts in FY23 (precedents: AETHER, CROMPTON, POLICYBZR drop non-comparable early years).
// 2. Tax %: Screener's annual row arrives one column late (NHPC.patch.js). Recomputed as (PBT − net profit) ÷ PBT.
// 3. FY26 EPS on the actual share count. Screener shows ₹0.98 (weighted for the Nov-2025 IPO), so the engine's implied
//    shares (113 ÷ 0.98 = 115.3 cr) are not the count outstanding: 114.83 cr at 31-Mar-2026 (AR FY26 note 17) plus 0.56 cr ESOP
//    shares listed on 7-Jul-2026 = 115.39 cr, the latest count known by 30-Sep-2026. We restate FY26 EPS to net profit ÷ 115.39 cr so every forecast EPS and the target sit on the actual share count. Reported FY26 EPS
//    ₹0.98 is kept in the statement note. Forward-multiple history in PINELABS.ctx.js uses our own EPS series.
// Idempotent; originals kept under S._gamPatch.
const DROP = /^Mar 202[012]\b/;
const SHARES_MAR26 = 115.3858090; // crore: 114,82,76,377 at 31-Mar-2026 (AR FY26 note 17) + 55,81,713 ESOP shares listed 7-Jul-2026 = 1,15,38,58,090 (AR FY26 directors' report)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Dropped FY20-FY22 (pre-flip perimeter); Tax % recomputed; FY26 EPS on 115.39 cr shares.', fetchedAt: S.fetchedAt, dropped: [], taxOriginal: null, epsOriginal: null };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = S.tables['profit-loss'];
  keep.taxOriginal = pl.rows['Tax %'].slice();
  pl.rows['Tax %'] = pl.periods.map((p, i) => {
    const pbt = pl.rows['Profit before tax'][i], np = pl.rows['Net Profit'][i];
    return typeof pbt === 'number' && typeof np === 'number' && pbt !== 0 ? Math.round((pbt - np) / pbt * 100) : pl.rows['Tax %'][i];
  });
  const j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.epsOriginal = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_MAR26 * 1e5) / 1e5;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PINELABS', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(', '));
  console.log('Tax %', pl.rows['Tax %'].join(', '), '| was', S._gamPatch.taxOriginal.join(', '));
  console.log('EPS', pl.rows['EPS in Rs'].join(', '));
}

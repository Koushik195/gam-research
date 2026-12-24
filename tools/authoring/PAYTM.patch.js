// PAYTM (One 97 Communications): in-memory fixes applied by src/model.js on every build (patchRaw); screener.json is never edited.
// 1. Drop FY15-FY16. Screener's annual tables jump from Mar 2016 to Mar 2019 (FY17-FY18 missing), so growth and ratio formulas
//    across the gap would be wrong; history starts at FY19, the first year of an unbroken run (precedents: AETHER, CROMPTON,
//    POLICYBZR drop non-comparable early years).
// 2. Tax %: Screener's annual row arrives one column late (NHPC.patch.js). Recomputed as (PBT − net profit) ÷ PBT where PBT > 0;
//    in loss years (PBT < 0) the ratio is meaningless and is set to 0.
// 3. FY26 EPS on the actual share count. Screener's ₹8.64 implies 63.89 cr shares (weighted, and net of minorities); 64,00,45,681 shares
//    were outstanding at 31-Mar-2026 (AR FY26 note 10(a)); the Q1FY27 release gives 64.0 cr basic at 20-Jul-2026. FY26 EPS is restated
//    to net profit ÷ 64.0046 cr so every forecast EPS and the target sit on the actual count (reported basic EPS ₹8.66 kept in the notes).
// Idempotent; originals kept under S._gamPatch.
const DROP = /^Mar 201[56]\b/;
const SHARES_MAR26 = 64.0045681; // crore, AR FY26 note 10(a)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Dropped FY15-FY16 (FY17-FY18 missing on Screener); Tax % recomputed; FY26 EPS on 64.00 cr shares.', fetchedAt: S.fetchedAt, dropped: [], taxOriginal: null };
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
    if (typeof pbt !== 'number' || typeof np !== 'number' || pbt === 0) return pl.rows['Tax %'][i];
    return pbt > 0 ? Math.round((pbt - np) / pbt * 100) : 0;
  });
  const j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) { keep.epsOriginal = pl.rows['EPS in Rs'].slice(); pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_MAR26 * 1e5) / 1e5; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PAYTM', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(', '));
  console.log('Tax %', pl.rows['Tax %'].join(', '), '| was', S._gamPatch.taxOriginal.join(', '));
}

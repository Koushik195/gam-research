// MPHASIS (Mphasis Ltd): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Cover market value on the shares in issue at the as-of date. The engine infers shares as Screener's current
//    Market Cap / Current Price (21-Nov-2026 fetch: Rs46,247 cr / Rs2,420 = 19.110 cr shares), which includes ESOP/RSU
//    allotments made after 30-Sep-2026 (later facts). We use 19.088 cr: paid-up equity of Rs1,908.80 m at Rs10 a share
//    at 30-Jun-2026 (Q1FY27 results, filed 23-Jul-2026), the last count published by 30-Sep-2026; Prabhudas Lilladher's
//    Q1FY27 note (24-Jul-2026) shows 190.87 m shares outstanding. The freeze values it at the 30-Sep-2026 close.
// 2. Off-cycle shareholding columns (not quarter-ends) after the as-of date are dropped if Screener carries any; the
//    Sep-2026 quarter-end column is removed by the engine's freeze.
// Net Profit needs no fix: Mphasis has no minorities, so Screener's Net Profit equals "Profit for EPS", and FY26 Net
// Profit / EPS (Rs1,863 cr / Rs97.61) = 19.086 cr shares, in line with shares in issue.
// Usage: node tools/authoring/MPHASIS.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'MPHASIS', 'screener.json');
const SHARES_ASOF = 19.088; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MPHASIS.patch.js: Market Cap set to 19.088 cr shares (paid-up capital Rs1,908.80 m at 30-Jun-2026, Q1FY27 results) x Current Price; off-cycle shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt };
  for (const tb of ['quarterly', 'yearly']) {
    const T = S.shareholding?.[tb]; if (!T) continue;
    const keepIdx = T.periods.map(p => /^(Mar|Jun|Sep|Dec) \d{4}$/.test(p));
    if (keepIdx.every(Boolean)) continue;
    keep[`shareholding_${tb}_dropped`] = T.periods.filter((_, i) => !keepIdx[i]);
    T.periods = T.periods.filter((_, i) => keepIdx[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keepIdx[i]);
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '(in issue 19.088 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}

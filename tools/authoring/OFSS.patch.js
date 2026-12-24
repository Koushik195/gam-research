// OFSS (Oracle Financial Services Software): in-memory fixes to Screener's consolidated data, applied by src/model.js
// on every build (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Cover market value on the shares in issue at the as-of date. The engine infers shares as Screener's current
//    Market Cap / Current Price (21-Nov-2026 fetch: Rs85,118 cr / Rs9,766 = 8.716 cr), which includes ESOP shares
//    allotted after 30-Sep-2026 (e.g. 21,253 on 18-Nov-2026, a later fact). We use 8.7072 cr: 87,035,133 shares at
//    31-Mar-2026 (AR FY26 note 11) + 37,006 ESOP shares allotted in Q1FY27 (results filing, 22-Jul-2026) =
//    87,072,139. Cross-check: Oracle Global (Mauritius) holds 63,051,197 shares = 72.41% in the Jun-2026 pattern,
//    implying 87.07 mn. The freeze then values it at the 30-Sep-2026 close (Rs10,630).
// 2. Shareholding columns that are not quarter-ends are dropped (none at the 21-Nov fetch; kept for safety). The
//    Sep-2026 quarter-end column is removed by the engine's freeze (21-day filing lag).
// Net Profit needs no fix: OFSS has no minority interests; Screener Net Profit = profit for EPS, and FY26 Net Profit /
// EPS (Rs2,639 cr / Rs303.25) = 8.702 cr shares, in line with 87.04 mn in issue at Mar-26.
// Usage: node tools/authoring/OFSS.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'OFSS', 'screener.json');
const SHARES_ASOF = 8.7072; // crore

// 3. Exact close for the Q2FY27 results-update date (Screener's stored series is weekly here). Source: Screener daily
//    chart API (api/company/2344/chart/?q=Price&days=365), fetched 22-Dec-2026. src/model.js drops points after the
//    as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-26', 9913]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'OFSS.patch.js: Market Cap set to 8.7072 cr shares (87,072,139 = Mar-26 87,035,133 + 37,006 Q1FY27 ESOP) x Current Price; off-cycle shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt };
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
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(as-of 8.7072 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap'], '| shareholding dropped', JSON.stringify(S._gamPatch.shareholding_quarterly_dropped), JSON.stringify(S._gamPatch.shareholding_yearly_dropped));
}

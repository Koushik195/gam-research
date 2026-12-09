// PERSISTENT (Persistent Systems): in-memory fixes to Screener's consolidated data, applied by src/model.js on
// every build (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Cover market value on the shares in issue at the as-of date. The engine infers shares as Screener's current
//    Market Cap / Current Price (21-Nov-2026 fetch: Rs1,01,557 cr / Rs6,124 = 16.58 cr shares), which includes the
//    7,683,981 QIP shares allotted on 26-Oct-2026 (a later fact). We use 15.775 cr: 157.75 mn shares outstanding per
//    Prabhudas Lilladher's Q1FY27 note (3-Aug-2026), consistent with equity capital of Rs78.9 cr at Rs5 a share.
//    The freeze then values it at the 30-Sep-2026 close (Rs5,279).
// 2. Post-as-of shareholding the engine's freeze does not catch: Screener's off-cycle "Oct 2026" column (promoters
//    28.82% after the QIP) is not a quarter-end, so the as-of filter keeps it. Non-quarter-end columns are dropped
//    (OLAELEC precedent); the Sep-2026 quarter-end column is removed by the freeze itself.
// Net Profit needs no fix: Screener's Net Profit equals "Profit for EPS" (no minorities), and FY26 Net Profit /
// EPS (Rs1,865 cr / Rs118.23) = 15.774 cr shares, in line with shares in issue.
// Usage: node tools/authoring/PERSISTENT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'PERSISTENT', 'screener.json');
const SHARES_ASOF = 15.775; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PERSISTENT.patch.js: Market Cap set to 15.775 cr shares (157.75 mn, PL 3-Aug-2026, pre-QIP) x Current Price; off-cycle shareholding columns after the as-of date dropped. Originals below.', fetchedAt: S.fetchedAt };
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
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '(in issue 15.775 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap'], '| shareholding dropped', JSON.stringify(S._gamPatch.shareholding_quarterly_dropped), JSON.stringify(S._gamPatch.shareholding_yearly_dropped));
}

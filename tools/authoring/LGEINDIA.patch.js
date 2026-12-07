// LGEINDIA (LG Electronics India): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Screener leaves annual "EPS in Rs" blank for FY20-FY24: the company was unlisted and had 11.3 cr shares until the
// FY25 bonus issue took the count to 67.88 cr (equity capital Rs113 cr -> Rs679 cr; AR FY26 note 11). The Oct-2025 IPO
// was a pure offer for sale, so the count has not changed since. We fill FY20-FY24 EPS as net profit / 67.8772 cr shares
// (678,772,386; today's count) so the EPS history is like-for-like with FY25-FY26. No profit patch is needed: the
// company has no subsidiaries or minorities. The Excel export reads the raw file and shows these years blank; forecasts,
// the share count used for them (FY26 profit / FY26 EPS) and the target are not affected.
const fs = require('fs');
const path = require('path');
const SHARES_CR = 67.8772386;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables?.['profit-loss']; if (!pl) return S;
  const eps = pl.rows['EPS in Rs'], np = pl.rows['Net Profit'], filled = [];
  pl.periods.forEach((p, i) => {
    if (/^Mar \d{4}$/.test(p) && (eps[i] == null || eps[i] === '') && np[i] != null) { eps[i] = Math.round(np[i] / SHARES_CR * 100) / 100; filled.push(p); }
  });
  S._gamPatch = { note: 'FY20-FY24 EPS filled on 67.88 cr shares (post-bonus count).', fetchedAt: S.fetchedAt, filled };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'LGEINDIA', 'screener.json'), 'utf8')));
  console.log(S.tables['profit-loss'].periods.join(' | ')); console.log(S.tables['profit-loss'].rows['EPS in Rs'].join(' | '), S._gamPatch.filled);
}

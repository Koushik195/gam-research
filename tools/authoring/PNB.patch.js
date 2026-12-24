// PNB: data additions applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo them).
// Exact closes for later report dates (Screener's stored series is weekly; data/market/closes has no file for them).
// Source: Screener daily chart API (api/company/2600/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops
// points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
// Usage (check only): node tools/authoring/PNB.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'PNB', 'screener.json');
const EXTRA_CLOSES = [['2026-10-19', 121.9]];

function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  console.log(S.charts.price.Price.filter(p => p[0] >= '2026-10-12' && p[0] <= '2026-10-26'));
}

// FLUOROCHEM: in-memory addition applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Exact close for the Q2FY27 results-update date (Screener's stored price series is weekly). Source: Screener daily chart API
// (api/company/1274705/chart/?q=Price&days=365), fetched 22-Dec-2026: 4-Nov-2026 close Rs4,613.30. src/model.js drops points
// after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-04', 4613.3]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}
module.exports = { patchRaw };

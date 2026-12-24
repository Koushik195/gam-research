// SRF: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Q2FY27 results update (22-Oct-2026): Screener's stored price series is weekly (16-Oct, then 23-Oct), so we add the
// daily closes around the results from Screener's daily series (api/company/3108/chart, days=365, fetched 22-Dec-2026):
// 19-Oct ₹2,432.00, 21-Oct ₹2,305.00 (results released in market hours), 22-Oct ₹2,330.60. Only matters for as-of dates
// after 30-Sep; the initiation (as of 30-Sep-2026) is untouched.
const DAILY = [['2026-10-19', 2432.0], ['2026-10-21', 2305.0], ['2026-10-22', 2330.6]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!Array.isArray(P)) return S;
  for (const [d, c] of DAILY) if (!P.some(([x]) => x === d)) { const i = P.findIndex(([x]) => x > d); if (i < 0) P.push([d, c]); else P.splice(i, 0, [d, c]); }
  return S;
}
module.exports = { patchRaw };

// DELHIVERY: exact close for the Q2FY27 results-update date (Screener's stored price series is weekly).
// Source: Screener daily chart API (api/company/1275225/chart/?q=Price&days=90), fetched 22-Dec-2026: 2-Nov-2026 close
// Rs408.75 (Inc42, 2-Nov-2026, also reports Rs408.75 on BSE). src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected. Applied in memory by src/model.js on every build (patchRaw).
const EXTRA_CLOSES = [['2026-11-02', 408.75]];
function patchRaw(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}
module.exports = { patchRaw };

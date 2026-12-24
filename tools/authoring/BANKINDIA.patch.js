// BANKINDIA raw patch (results update, Q2FY27). Screener's price series is weekly and has no 26-Oct-2026 point;
// the update is dated 26-Oct-2026 (the trading day after the 23-Oct-2026 results and call), so the NSE close that
// day is inserted from Screener's daily series (api/company/396/chart/?q=Price&days=365, fetched 22-Dec-2026).
// Points dated after an as-of are dropped by src/model.js as usual (BANKBARODA.patch.js precedent).
// A model as of 30-Sep-2026 is unaffected (the inserted point is later than that as-of).
const DAILY = [['2026-10-26', 126.32]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

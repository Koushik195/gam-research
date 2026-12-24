// BANKBARODA raw patch (results update, Q2FY27). Screener's price series is weekly and has no 2-Nov-2026 point;
// the update is dated 2-Nov-2026 (the trading day after the 30-Oct-2026 results), so the NSE close that day is
// inserted from Screener's daily series (api/company/.../chart/?q=Price&days=365, fetched 22-Dec-2026).
// Points dated after an as-of are dropped by src/model.js as usual (BAJAJFINSV.patch.js / HCLTECH.patch.js precedent).
// A model as of 30-Sep-2026 is unaffected (the inserted point is later than that as-of).
const DAILY = [['2026-11-02', 245.16]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

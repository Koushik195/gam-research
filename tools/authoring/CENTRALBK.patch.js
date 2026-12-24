// Central Bank of India: in memory only (src/model.js applies patchRaw on every build).
// Q2FY27 results update: Rs30.97 is the 19-Oct-2026 NSE close from Screener's daily series (api/company/604/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 19-Oct prices on that day (the weekly series has 16-Oct, then 23-Oct).
// Points after an as-of are dropped by src/model.js as usual (3MINDIA.patch.js / APOLLOHOSP.patch.js precedent).
const DAILY = [['2026-10-19', 30.97]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

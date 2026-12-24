// Ashok Leyland (ASHOKLEY): in memory only (src/model.js applies patchRaw on every build).
// Q2FY27 results update: Rs167.49 is the 16-Nov-2026 close from Screener's daily series (fetched 22-Dec-2026); inserted so a
// model as of 16-Nov (the trading day after the Saturday 14-Nov-2026 results; the call was held 16-Nov at 11:00) prices on
// that day (the weekly series has 13-Nov, then 20-Nov). Points after an as-of are dropped by src/model.js as usual
// (3MINDIA/APOLLOHOSP.patch.js precedent).
const DAILY = [['2026-11-16', 167.49]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

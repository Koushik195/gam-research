// Balkrishna Industries: raw-data patch, applied in memory by src/model.js on every build.
// Q2FY27 results update (5-Nov-2026): Screener's stored price series is weekly (30-Oct, 8-Nov Muhurat). Rs2,401.90 is the
// 5-Nov-2026 close from Screener's daily series (api/company/383/chart, days=365, fetched 22-Dec-2026); inserted so a model
// as of 5-Nov prices on that day. Points after an as-of are dropped by src/model.js as usual (3MINDIA.patch.js precedent).
const DAILY = [['2026-11-04', 2243.7], ['2026-11-05', 2401.9]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

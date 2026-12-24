// FEDERALBNK: in-memory addition to Screener's price series, applied by src/model.js on every build (patchRaw).
// screener.json itself is never edited.
// Q2FY27 update (19-Oct-2026): Screener's stored price series is weekly (16-Oct, 23-Oct). The 19-Oct-2026 close of
// ₹348.85 is from Screener's daily series (api/company/1002/chart, days=365, fetched 22-Dec-2026); inserted so a
// model as of 19-Oct prices on that day. Points dated after an as-of are dropped by src/model.js as usual.
const DAILY = [['2026-10-19', 348.85]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };

// MAZDOCK: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Exact close on the Q2FY27 update date. Screener's stored price series is weekly (23-Oct, 30-Oct-2026), and
// data/market/closes has no file for 28-Oct-2026, so the as-of model would price the stock at the 23-Oct close
// (Rs1,860). We add the 28-Oct-2026 daily close from Screener's daily chart series (Rs1,732.80; fetched
// 22-Dec-2026). Points before 30-Sep-2026 are untouched, so the initiation (Rs2,113 on 30-Sep) is unaffected.
const ADD = [['2026-10-28', 1732.8]];

function patchRaw(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price;
  if (!Array.isArray(P)) return S;
  for (const [d, v] of ADD) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}
module.exports = { patchRaw };

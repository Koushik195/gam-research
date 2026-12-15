// 544467 (NSDL): in-memory fix applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// NSDL is listed on BSE only (NSE is a 15% shareholder; listing 6-Aug-2025), so data/market/closes/2026-09-30.json (NSE
// bhavcopy) has no close for it and the as-of freeze would fall back to Screener's weekly point of 25-Sep-2026 (Rs772).
// We add the exact BSE close of 30-Sep-2026 from the BSE equity bhavcopy (BhavCopy_BSE_CM_0_0_0_20260930_F_0000.CSV,
// scrip 544467, ISIN INE301O01023: open 751.50, high 770.00, low 747.25, close 757.45, previous close 751.90), so the
// report, the rating and the Excel model all use the as-of close. Statements are not touched.
const ASOF = '2026-09-30', CLOSE = 757.45;
const SRC = 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20260930_F_0000.CSV';
function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (!Array.isArray(P)) return S;
  if (!P.some(([d]) => d === ASOF)) {
    const i = P.findIndex(([d]) => d > ASOF);
    if (i < 0) P.push([ASOF, CLOSE]); else P.splice(i, 0, [ASOF, CLOSE]);
  }
  S._gamPatch = { note: `Added the BSE close of ${ASOF} (Rs${CLOSE}) to the weekly price series; NSDL has no NSE listing.`, src: SRC };
  return S;
}
module.exports = { patchRaw, ASOF, CLOSE, SRC };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', '544467', 'screener.json'), 'utf8')));
  console.log(S.charts.price.Price.filter(([d]) => d >= '2026-09-15' && d <= '2026-10-05'));
}

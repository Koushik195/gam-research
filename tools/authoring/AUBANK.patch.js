// AUBANK: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Market value at the as-of date. Screener's live "Market Cap" (fetched 21-Dec-2026) reflects a share count issued after
// 30-Sep-2026; the engine rescales that live share count to the 30-Sep price, which would overstate the as-of market
// value by ~9%. We restate Market Cap to the share count standing at the as-of date: 74.96 cr shares (749.6 mn shares
// in issue, JM Financial, 25-Jul-2026; Screener FY26 profit ÷ EPS gives 74.82 cr; ESOP allotments since are small).
// Only topRatios['Market Cap'] changes (cover market value). Statements, EPS and the model share count are untouched.
const SHARES_ASOF = 74.96; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const num = s => Number(String(s).replace(/[^0-9.]/g, ''));
  const keep = { note: 'Market Cap restated to the 30-Sep-2026 share count (74.96 cr). Original below.', fetchedAt: S.fetchedAt, original: { marketCap: S.topRatios['Market Cap'] } };
  const px = num(S.topRatios['Current Price']);
  if (px > 0) S.topRatios['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * px).toLocaleString('en-IN')} Cr.`;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

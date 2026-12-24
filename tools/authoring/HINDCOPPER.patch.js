// HINDCOPPER: add the exact 12-Nov-2026 close (Q2FY27 results-update date) to Screener's weekly price series, so the
// model frozen at 12-Nov prices on that day. Source: Screener daily chart API (Price, 90 days), fetched 22-Dec-2026.
const CLOSES = [['2026-11-12', 446.15]];
exports.patchRaw = raw => {
  const P = raw?.charts?.price?.Price;
  if (!Array.isArray(P)) return raw;
  for (const [d, v] of CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => a[0].localeCompare(b[0]));
  return raw;
};

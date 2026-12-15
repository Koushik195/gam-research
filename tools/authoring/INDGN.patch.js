// INDGN (Indegene Ltd): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json by hand.
// 1) Cover market value on the issued share count verified at or before the as-of date: 24,09,01,354 equity shares of Rs2
//    at 31-Mar-2026 (AR FY26, corporate governance report, distribution of shareholding; includes 3,72,708 shares held by the
//    Indegene Employee Welfare Trust, which the balance-sheet note nets off to 24,05,28,646), not Screener's live figure, read
//    after the as-of date (Rs16,939 cr / Rs703 = ~24.10 cr). The as-of freeze multiplies this count by the 30-Sep-2026 close
//    (Rs590.75). No allotment other than small ESOP/RSU exercises was found in the Q1FY27 filings.
//    The forecast EPS base stays on Screener's FY26 EPS (Rs16.65 = Rs401 cr / 24.08 cr shares, within 0.1% of the issued
//    count; company basic EPS Rs16.72 on 23.99 cr weighted shares, diluted Rs16.62).
// 2) Net Profit is already attributable to owners: every subsidiary is 100% owned (AR FY26, list of subsidiaries; no
//    non-controlling interest line in the consolidated P&L), so no profit-for-EPS change is needed.
// 3) History FY19-FY26 kept as Screener shows it (consolidated throughout). FY20 shows a small loss (Rs12 cr) because
//    Screener's other income is -Rs102 cr that year; the cause is not in our as-of sources (recorded in deep.json gaps). It is
//    a reported full year, not a stub, so it stays; it sits before the valuation window and does not affect the multiple.
const SHARES_MAR26 = 24.0901354; // crore, issued (incl. 3,72,708 trust shares)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'INDGN.patch.js: cover market cap on 24.09 cr issued shares (31-Mar-2026).', fetchedAt: S.fetchedAt, original: {} };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  const px = num(top['Current Price']);
  if (px > 0) { keep.original.marketCap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_MAR26 * px).toLocaleString('en-IN')} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };

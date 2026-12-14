// SAGILITY (Sagility Ltd): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json by hand.
// 1) Stub year dropped. Screener's first annual column is "Mar 2022 8m": the company was set up in 2021 and bought Hinduja
//    Global Solutions' healthcare business in January 2022 (AR FY26, p55), so FY22 holds about three months of trading
//    (revenue Rs923 cr against Rs4,218 cr in FY23) and an ~8-month company year. Kept, it would show FY23 revenue "+205-357%",
//    a 366-day debtor figure and ratios on a part-year base. The column is dropped from the four annual tables (IKS.patch.js
//    precedent for non-comparable columns), so the model history is FY23-FY26 (four full years). The FY22 balance sheet
//    (borrowings Rs4,788 cr at Mar-22) is quoted in the report from the unpatched file, for the debt-paydown story.
// 2) Cover market value on the share count verified at or before the as-of date: 4,68,13,28,413 equity shares of Rs10 at
//    31-Mar-2026 (AR FY26 note 18; unchanged during FY26; no allotment to 30-Sep-2026 found in the Q1FY27 filings), not
//    Screener's live figure, read after the as-of date (~468.3 cr). The as-of freeze multiplies this count by
//    the 30-Sep-2026 close (Rs42.58). The forecast EPS base stays on Screener's FY26 EPS (Rs1.98 = Rs925 cr / 467.9 cr shares,
//    within 0.1% of the issued count; company basic EPS Rs1.98).
// 3) Net Profit is already attributable to owners (every subsidiary is 100% owned, AR FY26 Form AOC-1; no minority line) and
//    EPS is consistent with it: no change.
const DROP = /^Mar 2022/;
const SHARES_SEP26 = 468.13284; // crore (31-Mar-2026; no change to 30-Sep-2026)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SAGILITY.patch.js: FY22 stub column (Mar 2022, ~3 months of trading) dropped; cover market cap on 468.13 cr shares (31-Mar-2026).', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  const px = num(top['Current Price']);
  if (px > 0) { keep.original.marketCap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_SEP26 * px).toLocaleString('en-IN')} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_SEP26 };

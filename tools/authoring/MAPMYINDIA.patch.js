// MAPMYINDIA (C.E. Info Systems Ltd): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json by hand.
// 1) Cover market value on the issued share count verified at or before the as-of date: 5,47,61,056 equity shares of Rs2
//    at 31-Mar-2026 (AR FY26, note 14 equity share capital, Rs1,095 lakh; 5,44,20,075 a year earlier, the increase is
//    ESOP exercises), not Screener's live figure, read after the as-of date. The as-of freeze multiplies this count by
//    the 30-Sep-2026 close (Rs858.10). No allotment other than small ESOP exercises was found in the Q1FY27 filings.
//    The forecast EPS base stays on Screener's FY26 EPS (Rs24.50 = Rs134 cr / 5.47 cr shares; company basic Rs24.56 on
//    5.46 cr weighted shares, diluted Rs24.46).
// 2) Net Profit needs no profit-for-EPS change: non-controlling interests are tiny (FY26: -Rs0.14 cr of a Rs134.02 cr
//    profit; Gtropy is ~96% owned; AR FY26 consolidated statement of profit and loss).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 28% / 13%; FY26's 29% / 14% sits under TTM; AR FY26: tax Rs54.95 cr on PBT Rs188.97 cr = 29.1%,
//    FY25 Rs58.10 cr on Rs205.69 cr = 28.2%; dividend Rs3.50 a share on EPS Rs24.50 = 14%). Re-aligned (NHPC.patch.js).
// 4) Screener's EBITDA is after the share of loss of the joint venture and associates (FY26 Rs6.74 cr, FY25 Rs3.91 cr;
//    company EBITDA Rs175.5 cr vs Screener Rs169 cr). Left as fetched; our forecasts are on the same basis.
const SHARES_MAR26 = 5.4761056; // crore, issued and paid up (AR FY26, note 14)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MAPMYINDIA.patch.js: cover market cap on 5.476 cr issued shares (31-Mar-2026); annual Tax % and Dividend Payout % re-aligned by one column.', fetchedAt: S.fetchedAt, original: {} };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  const px = num(top['Current Price']);
  if (px > 0) { keep.original.marketCap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_MAR26 * px).toLocaleString('en-IN')} Cr.`; }
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };

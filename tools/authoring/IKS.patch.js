// IKS (Inventurus Knowledge Solutions / IKS Health): in-memory fixes applied by src/model.js on every build (patchRaw);
// idempotent. Never edit screener.json by hand.
// 1) History gap. Screener's annual tables start with "Mar 2015 (S)" and "Mar 2016 (S)" (standalone, before the group
//    structure existed in its current form) and then jump to "Mar 2020" (consolidated): FY17-FY19 are missing. Kept, the
//    engine would treat FY16 -> FY20 as one year (revenue "+160%", ROE and ratios on a standalone base). Both standalone
//    columns are dropped, so the model history is FY20-FY26 consolidated (seven years). MRF.patch.js precedent.
// 2) Cover market value on the issued share count verified at or before the as-of date: 17,15,73,159 equity shares of Rs1
//    at 31-Mar-2026 (AR FY26 note 13; includes 39,55,795 shares held by the ESOP trust, Inventurus Employees Welfare
//    Foundation), not Screener's live figure (Rs27,211 cr / Rs1,585 = 17.17 cr, read in Dec-2026). The as-of freeze
//    multiplies this count by the 30-Sep-2026 close (Rs1,747.5). The forecast EPS base stays on Screener's FY26 EPS
//    (Rs42.03 = Rs722 cr / 17.18 cr shares, within 0.2% of the issued count; company diluted EPS Rs42.26).
// 3) Net Profit is already attributable to owners (no minorities until the post-as-of Sep-2026 quarter, which the as-of
//    freeze removes), and EPS is consistent with it: no change.
const DROP = /\(S\)\s*$/;
const SHARES_MAR26 = 17.1573159; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IKS.patch.js: standalone FY15-FY16 columns dropped (FY17-FY19 missing on Screener); cover market cap on 17.157 cr shares (31-Mar-2026).', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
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
  if (px > 0) { keep.original.marketCap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_MAR26 * px).toLocaleString('en-IN')} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };

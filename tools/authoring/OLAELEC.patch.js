// OLAELEC: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1) Equity raised after Mar-2026 but before our 30-Sep-2026 as-of date. The engine has no share-issue line for
//    industrial companies, so the Mar-2026 balance sheet is put on a pro forma basis: the QIP of Q1FY27
//    (see QIP below; company: "₹780 crore QIP", Q1FY27 shareholders' letter, 7-Aug-2026) is added to cash and
//    equity, and FY26 EPS is restated on the post-QIP share count (reported −₹4.16, AR FY26; Screener −₹4.08).
// 2) Screener's Mar-2026 "Other Income" (₹193 cr) differs from the AR (₹207 cr) by a ₹14 cr reclassification;
//    we keep Screener's figure (EBITDA ties to the company's operating EBITDA). No change made.
// QIP: opened 1-Jun-2026, closed and allotted 4-Jun-2026 at ₹35.86 (₹10 face + ₹25.86 premium; 4.98% below the
// ₹37.74 floor), ₹780.24 cr gross, ₹744.87 cr net of issue costs (Autocar Pro, Entrackr 4-Jun-2026; Angel One
// 5-Jun-2026). Shares = gross ÷ price = 21.758 cr ("about 21.76 crore" reported; equity capital ₹4,411 cr → ₹4,628 cr).
// Cash is added net of issue costs.
// 5) Rights issue (added 23-Dec-2026 for the Q2FY27 results update; authorised by Team A for this purpose). The Rights
//    Issue Committee allotted 37,02,72,665 partly paid shares on 2-Nov-2026 (Autocar Pro and Inc42, 2/3-Nov-2026; basis of
//    allotment finalised with NSE): issue price ₹27 (2 for 25, record date 13-Oct-2026), ₹16.20 paid on application (₹6
//    toward the ₹10 face value + ₹10.20 premium; ₹599.84 cr), ₹10.80 payable on a compulsory call not yet dated (₹399.89 cr;
//    "40% will come in when we make the next call", CMD, Q2FY27 call 12-Nov-2026). Paid-up capital ₹4,628.41 cr → ₹4,850.57 cr
//    alongside 4,62,84,08,313 fully paid shares. For builds whose assumptions.asOf is on or after 2-Nov-2026 every rights share
//    is counted in full and the full ₹999.74 cr consideration is added to the pro forma Mar-2026 cash and equity (the call as
//    cash to come; issue costs not disclosed in the sources used, so none deducted); FY26 EPS and Market Cap use the
//    post-rights count (Screener's own market cap counts the partly paid shares in full). Builds at the initiation as-of
//    (30-Sep-2026) are unchanged.
const QIP = { date: '2026-06-04', shares: 217579476, price: 35.86, grossCr: 780.24, costsCr: 35.37, netCr: 744.87 };
const RIGHTS = { date: '2026-11-02', shares: 370272665, price: 27, appPaid: 16.2, callDue: 10.8 };
RIGHTS.grossCr = RIGHTS.shares * RIGHTS.price / 1e7; RIGHTS.appCr = RIGHTS.shares * RIGHTS.appPaid / 1e7; RIGHTS.callCr = RIGHTS.shares * RIGHTS.callDue / 1e7;
const SHARES_MAR26 = 441.0829885; // crore (AR FY26 note 38: 4,41,08,29,885 weighted = year-end; no issue in FY26)
const SHARES_PF = SHARES_MAR26 + QIP.shares / 1e7; // crore, after the QIP
const SHARES_POST = SHARES_PF + RIGHTS.shares / 1e7; // crore, after the rights issue (partly paid shares counted in full)
const fs = require('fs'), path = require('path');
const asOfNow = () => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'OLAELEC', 'research', 'assumptions.json'), 'utf8')).asOf || ''; } catch (e) { return ''; } };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'OLAELEC.patch.js: Mar-26 balance sheet pro forma for the Q1FY27 QIP; FY26 EPS on post-QIP shares.', fetchedAt: S.fetchedAt };
  const bs = S.tables['balance-sheet'], i = bs.periods.indexOf('Mar 2026');
  if (i >= 0) {
    keep.bsOriginal = Object.fromEntries(['Equity Capital', 'Reserves', 'Other Assets', 'Total Liabilities', 'Total Assets'].map(k => [k, bs.rows[k]?.[i]]));
    const fv = QIP.shares / 1e7 * 10; // ₹10 face value, ₹ crore
    bs.rows['Equity Capital'][i] += fv;
    bs.rows.Reserves[i] += QIP.netCr - fv;
    bs.rows['Other Assets'][i] += QIP.netCr;
    bs.rows['Total Liabilities'][i] += QIP.netCr;
    bs.rows['Total Assets'][i] += QIP.netCr;
    const ce = S.schedules?.['balance-sheet']?.['Other Assets']?.['Cash Equivalents'];
    if (ce && ce['Mar 2026'] != null) { keep.cashOriginal = ce['Mar 2026']; ce['Mar 2026'] += QIP.netCr; }
  }
  const postRights = asOfNow() >= RIGHTS.date, SH = postRights ? SHARES_POST : SHARES_PF;
  if (postRights && i >= 0) { // item 5: the rights issue, full consideration (call as cash to come), all shares counted
    keep.rights = { note: 'Item 5: Mar-26 pro forma also includes the Nov-2026 rights issue (full ₹999.74 cr; 37.03 cr shares).', grossCr: RIGHTS.grossCr, appCr: RIGHTS.appCr, callCr: RIGHTS.callCr, shares: SHARES_POST };
    const fv = RIGHTS.shares / 1e7 * 10;
    bs.rows['Equity Capital'][i] += fv;
    bs.rows.Reserves[i] += RIGHTS.grossCr - fv;
    for (const k of ['Other Assets', 'Total Liabilities', 'Total Assets']) bs.rows[k][i] += RIGHTS.grossCr;
    const ce = S.schedules?.['balance-sheet']?.['Other Assets']?.['Cash Equivalents'];
    if (ce && ce['Mar 2026'] != null) ce['Mar 2026'] += RIGHTS.grossCr;
  }
  const pl = S.tables['profit-loss'], j26 = pl.periods.indexOf('Mar 2026');
  if (j26 >= 0) { keep.epsOriginal = pl.rows['EPS in Rs'][j26]; pl.rows['EPS in Rs'][j26] = pl.rows['Net Profit'][j26] / SH; }
  // 4) FY18 and FY19 (standalone, before any sales: revenue ₹0) make every growth formula in the Excel Model sheet
  //    divide by zero. They carry no information for this report, so we drop them from all statements.
  for (const t of Object.values(S.tables || {})) {
    const drop = t.periods.map(p => /^Mar 201[89]/.test(p));
    if (!drop.some(Boolean)) continue;
    t.periods = t.periods.filter((_, i) => !drop[i]);
    for (const k of Object.keys(t.rows)) t.rows[k] = t.rows[k].filter((_, i) => !drop[i]);
  }
  // 3) Post-as-of data the engine's freeze does not catch: Screener labels its latest shareholding column
  //    "Nov 2026" (not a quarter-end, so the as-of filter keeps it), and its market cap reflects the share count
  //    after the Oct-2026 rights issue. Drop the non-quarter-end shareholding columns and restate the market cap
  //    on the post-QIP share count (the freeze then rescales it to the 30-Sep-2026 close).
  for (const tb of ['quarterly', 'yearly']) {
    const T = S.shareholding?.[tb]; if (!T) continue;
    const keepIdx = T.periods.map(p => /^(Mar|Jun|Sep|Dec) \d{4}$/.test(p));
    if (keepIdx.every(Boolean)) continue;
    keep[`shareholding_${tb}_dropped`] = T.periods.filter((_, i) => !keepIdx[i]);
    T.periods = T.periods.filter((_, i) => keepIdx[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keepIdx[i]);
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SH * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_PF, SHARES_MAR26, SHARES_POST, QIP, RIGHTS };

// MANIPALHOS (Manipal Health Enterprises): in-memory fixes applied by src/model.js (and src/excel.js) on every build
// (patchRaw); idempotent. Never edit screener.json.
// 1) Attributable profit. Screener's consolidated "Net Profit" is before minority interests (FY26 ₹917 cr) while the
//    "Profit for EPS" schedule is after them (FY26 ₹892 cr; minorities ₹24 cr, mostly the ~10% of Sahyadri Hospitals
//    not yet owned and older partner stakes). We put Net Profit on the "Profit for EPS" basis (UPL / BHARATFORG precedent).
// 2) Missing quarter. Screener's quarterly table has no Dec-2025 column (the company was unlisted and published no
//    Q3FY26 result). We insert Q3FY26 as FY26 (RHP restated consolidated) less Q1, Q2 and Q4 (Screener), clearly a
//    derived figure: revenue ₹2,741 cr, EBITDA ₹662 cr. Sahyadri is consolidated from 3-Oct-2025, so Q3 is its first quarter.
// 3) Post-IPO share count. The IPO (allotted early Aug-2026, listed 5-Aug-2026, before our 30-Sep-2026 as-of date) issued
//    13,56,19,881 new shares at ₹590 (fresh issue ₹8,000.22 cr) plus an offer for sale of 2,16,13,834 shares: shares went
//    from 1,17,97,57,321 to 1,31,53,77,202 (RHP capital structure; Chittorgarh / Axis Capital IPO note). The engine fixes
//    shares at FY26 profit ÷ EPS, so FY26 EPS is restated pro forma (₹892 cr ÷ 131.54 cr = ₹6.78; reported basic ₹7.71
//    on the pre-IPO weighted count). Every forecast EPS and the target are on the post-IPO count.
// 4) Mar-26 balance sheet pro forma for the IPO cash (CRAFTSMAN / ATHERENERG precedent: tables only). The engine starts
//    from Mar-26 and has no share-issue line. We add the gross fresh issue (₹8,000.22 cr; the company's share of issue
//    expenses was not found in sources dated by 30-Sep: gap) to equity, take out the ₹5,552.76 cr of NCDs (and accrued
//    interest) that the objects of the offer repay (management on 21-Aug-2026: repayment "in Quarter 2", trigger already
//    initiated), and add the rest (₹2,447 cr, incl. the ₹574 cr earmarked to buy the Sahyadri minority) to investments.
const fs = require('fs');
const path = require('path');
const SHARES_POST_IPO = 131.5377202; // crore
const FRESH = 8000.22, NCD = 5552.76; // ₹ crore
const NEW_SHARES = 13.5619881; // crore; face value ₹2

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MANIPALHOS.patch.js: Net Profit = "Profit for EPS"; Q3FY26 derived (FY26 less Q1, Q2, Q4); FY26 EPS pro forma on 131.54 cr post-IPO shares; Mar-26 pro forma for the Aug-2026 fresh issue and NCD repayment. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`MANIPALHOS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // 2) Q3FY26 = FY26 less the three published quarters
  const pl = S.tables['profit-loss'], q = S.tables.quarters, j = pl.periods.indexOf('Mar 2026');
  if (j >= 0 && !q.periods.includes('Dec 2025')) {
    const at = q.periods.indexOf('Mar 2026'), others = ['Jun 2025', 'Sep 2025', 'Mar 2026'].map(p => q.periods.indexOf(p));
    if (at < 0 || others.some(i => i < 0)) throw new Error('MANIPALHOS patch: quarters missing for Q3FY26');
    const der = {};
    for (const k of ['Sales', 'Expenses', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Net Profit'])
      der[k] = Math.round((pl.rows[k][j] - others.reduce((s, i) => s + q.rows[k][i], 0)) * 100) / 100;
    der['OPM %'] = Math.round(der['Operating Profit'] / der.Sales * 100);
    der['Tax %'] = Math.round((1 - (der['Net Profit'] + 0) / der['Profit before tax']) * 100);
    der['EPS in Rs'] = Math.round(der['Net Profit'] / 117.976 * 100) / 100;
    q.periods.splice(at, 0, 'Dec 2025');
    for (const k of Object.keys(q.rows)) q.rows[k].splice(at, 0, k in der ? der[k] : null);
    keep.derivedQ3FY26 = der;
  }
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_IPO * 100) / 100;
  }
  // 4) Mar-26 pro forma for the IPO
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k >= 0) {
    const r2 = v => Math.round(v * 100) / 100, add = (r, v) => (bs.rows[r][k] = r2(bs.rows[r][k] + v));
    keep.original['bs.Mar26'] = Object.fromEntries(['Equity Capital', 'Reserves', 'Borrowings', 'Investments', 'Total Liabilities', 'Total Assets'].map(r => [r, bs.rows[r][k]]));
    add('Equity Capital', NEW_SHARES * 2); add('Reserves', FRESH - NEW_SHARES * 2); add('Borrowings', -NCD);
    add('Investments', FRESH - NCD); add('Total Liabilities', FRESH - NCD); add('Total Assets', FRESH - NCD);
    // The workbook builds debt from the Borrowings schedule: the NCDs repaid are long-term borrowings.
    const lt = S.schedules?.['balance-sheet']?.Borrowings?.['Long term Borrowings'];
    if (lt && typeof lt['Mar 2026'] === 'number') { keep.original['sched.LTB.Mar26'] = lt['Mar 2026']; lt['Mar 2026'] = r2(lt['Mar 2026'] - NCD); }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_IPO, FRESH, NCD };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'MANIPALHOS', 'screener.json'), 'utf8')));
  const q = S.tables.quarters; console.log(q.periods.join(' | ')); for (const r of ['Sales', 'Operating Profit', 'Net Profit']) console.log(r, q.rows[r].join(' | '));
  const pl = S.tables['profit-loss']; console.log(pl.rows['Net Profit'].join(' | '), '/', pl.rows['EPS in Rs'].join(' | '));
  const bs = S.tables['balance-sheet']; for (const r of ['Equity Capital', 'Reserves', 'Borrowings', 'Investments']) console.log(r, bs.rows[r].join(' | '));
}

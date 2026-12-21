// CEMPRO (Cemindia Projects, formerly ITD Cementation India): in-memory fixes to Screener's consolidated data, applied by
// src/model.js on every build. Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Year-end history. The company reported calendar years to Dec-2017, then one 15-month period (Jan-2018 to Mar-2019,
//    Screener's "Mar 2019 15m" in the P&L and "Mar 2019" elsewhere), and March years since FY20. The engine cannot use
//    December years, and a 15-month year would distort growth rates and the label match (ACC.patch.js note), so the columns
//    before Mar-2020 are dropped: history starts in FY20 on 12-month March years (precedents: AFCONS, AETHER, CROMPTON).
//    The forecast base (FY26), the share count and the valuation are untouched. The valuation window starts in Apr-2021, whose
//    forward years begin with FY23, so nothing the multiple uses is lost.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
//    FY25's; FY26's sits under TTM): re-aligned, as NHPC.patch.js and AFCONS.patch.js do. Check: FY26 tax Rs219.89 cr on PBT of
//    Rs817.62 cr = 27% (AR FY26); FY26 dividend Rs3 a share on EPS of Rs34.79 = 9%; FY25 Rs2 on Rs21.70 = 9%.
// Not patched (checked): no minorities (Screener "Minority share" 0 in FY23-26; non-controlling interest nil at Mar-2026);
// 17,17,87,584 shares of Re1, unchanged since 2018 and to 30-Sep-2026 (FY26 profit / EPS = 17.18 cr); the QIP was launched
// after the as-of date. Quarterly rows to Jun-2026 are as reported (Q1FY27 revenue Rs2,721 cr, PAT Rs141 cr; results
// presentation, Jul-2026). Screener's later columns (Sep 2026 quarter and balance sheet, Oct 2026 shareholding) are removed by
// the engine's as-of freeze. Screener's Operating Profit is before other income; the company's "EBITDA" includes it.
// 3. Shareholding: the engine's as-of freeze removes 'Sep 2026' but keeps Screener's extra 'Oct 2026' column (filed after the
//    October 2026 share sale; the freeze does not read that label as later than the as-of date). Both are dropped here, so the
//    last shareholding shown is 30-Jun-2026, the last one public on 30-Sep-2026.
// 4. Screener's page-level data is as of the fetch date (Dec-2026), after the October 2026 share sale. The engine rescales the
//    market value to the as-of price but keeps the later share count (Rs21,987 cr; 18.44 cr shares). Market Cap is restated on
//    the 17,17,87,584 shares outstanding on 30-Sep-2026 (so the engine gives about Rs20,480 cr) and Book Value on the Mar-2026
//    balance sheet (Rs2,399.59 cr / 17.18 cr = Rs140). Screener's 'cons' lines about the promoter holding falling last quarter
//    and the price-to-book multiple, the concall links after Sep-2026 and the current announcements list are removed.
// Usage: node tools/authoring/CEMPRO.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CEMPRO', 'screener.json');
const DROP = /^(Dec 201[0-9]|Mar 2019( 15m)?)$/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CEMPRO.patch.js: columns before Mar-2020 dropped (December years and the 15-month period to Mar-2019); Tax % and Dividend Payout % re-aligned. Originals below.', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  const R0 = S.tables['profit-loss'].rows;
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = R0[k].slice(); keep.original[k] = r; R0[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  for (const T of Object.values(S.shareholding || {})) {
    if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (/^(Sep|Oct|Nov|Dec) 2026$|20(2[7-9]|[3-9][0-9])$/.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => !idx.map(i => T.periods[i]).includes(p) && keep.dropped.push('shareholding: ' + p));
    const per = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
    T.periods = per;
  }
  const T0 = S.topRatios || {}, cur = parseFloat(String(T0['Current Price'] || '').replace(/[^0-9.]/g, ''));
  if (cur > 0) { keep.original.topRatios = { 'Market Cap': T0['Market Cap'], 'Book Value': T0['Book Value'] }; T0['Market Cap'] = '₹ ' + Math.round(cur * 17.1787584).toLocaleString('en-IN') + ' Cr.'; T0['Book Value'] = '₹ 140'; }
  if (Array.isArray(S.cons)) { keep.original.cons = S.cons.slice(); S.cons = S.cons.filter(c => !/Promoter holding has decreased|times its book value/.test(c)); }
  if (S.documents) {
    if (Array.isArray(S.documents.concalls)) S.documents.concalls = S.documents.concalls.filter(c => !/^(Oct|Nov|Dec) 2026$|20(2[7-9]|[3-9][0-9])$/.test(c.period || ''));
    if (Array.isArray(S.documents.announcements)) S.documents.announcements = [];
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  for (const t of ['balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
}

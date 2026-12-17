// CERA: in-memory fixes to Screener's standalone data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's 19% / 34%; FY26's 24% / 47% sits under TTM). Checked against the AR FY26 standalone P&L: FY26 tax
//    Rs64.93 cr on PBT Rs269.11 cr = 24.1%; FY25 Rs59.61 cr on Rs306.09 cr = 19.5%; dividend Rs75 on EPS Rs158.31 = 47%
//    (FY25 Rs65 on Rs190.40 = 34%). Re-aligned as NHPC.patch.js does.
// 2. Q2FY26 (Sep 2025) as reported. From Q1FY27 Cera shows turnover discounts as a deduction from revenue, not as an
//    expense (Q1FY27 call, 8-Aug-2026). Screener's Jun 2025 (Rs407 cr, was Rs419 cr) and Mar 2026 (Rs624 cr, was Rs644 cr)
//    columns carry the restated comparatives published with the Q1FY27 results on 7-Aug-2026, which is before our as-of
//    date. Its Sep 2025 column (Rs473 cr) is the restated comparative from the Q2FY27 results, published in November 2026,
//    after 30-Sep-2026. We restore the as-reported Q2FY26: revenue Rs488 cr, EBITDA Rs67 cr, margin 13.8% (Q2FY26 call,
//    12-Nov-2025). EBITDA, other income and profit are unchanged by the reclassification. Dec 2025 (Rs499 cr) is still as
//    reported. Annual FY26 (Rs2,050 cr) is as reported in the audited accounts (old presentation).
// Shares: 1,28,97,541 of Rs5 (AR FY26); FY26 profit Rs204.19 cr / EPS Rs158.32 = 1.2897 cr, so no share-count patch.
// Usage: node tools/authoring/CERA.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CERA', 'screener.json');
const Q2FY26 = { Sales: 488, Expenses: 421, 'Operating Profit': 67, 'OPM %': 14, 'YoY Sales growth': 0 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CERA.patch.js: annual Tax % and Dividend Payout % re-aligned (one column late); Sep 2025 quarter restored to as-reported revenue. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('CERA patch: no Mar 2026 column');
  if (pl.rows['Tax %'][j] === 19) { // shifted fetch: under Mar 2026 sits FY25's 19%
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  const q = S.tables.quarters, i = q.periods.indexOf('Sep 2025');
  if (i >= 0 && q.rows.Sales[i] === 473) {
    keep.original['Sep 2025'] = {};
    for (const [k, v] of Object.entries(Q2FY26)) { if (!(k in q.rows)) continue; keep.original['Sep 2025'][k] = q.rows[k][i]; q.rows[k][i] = v; }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, Q2FY26 };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  console.log(pl.periods.slice(-5).join(' | ')); console.log('Tax %', pl.rows['Tax %'].slice(-5).join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].slice(-5).join(' | '));
  console.log(q.periods.slice(-7).join(' | ')); console.log('Sales', q.rows.Sales.slice(-7).join(' | ')); console.log('OP', q.rows['Operating Profit'].slice(-7).join(' | '));
}

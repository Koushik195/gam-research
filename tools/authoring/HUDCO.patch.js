// HUDCO: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Perpetual Tier I bonds. HUDCO allotted ₹1,442 cr of perpetual bonds on 13-Feb-2026 (7.87% coupon, first
//    payment 13-Feb-2027, call after 10 years). Ind AS classifies them as equity, so Screener's Mar-2026 "Reserves"
//    include them and reported book (₹109.78/share) counts them as shareholders' money. They are not: the coupon
//    is paid before any dividend. We move ₹1,442 cr from Reserves to Borrowing from Mar-2026 on, so net worth =
//    common equity (AR FY26: shareholders' funds ₹20,535.20 cr, ₹102.58/share) and the lender model charges the
//    instrument a cost of funds (≈ the coupon, which reduces profit attributable to shareholders from FY27).
// 2. FY26 FX/derivative loss. The Q1FY27 deck restated FY26: ₹936.63 cr of "net loss on fair value changes"
//    (realised derivative loss ₹955.25 cr on FCNR(B) hedges, less ₹18.62 cr investment gains; AR FY26 note 27) moved
//    from finance cost to other cost, so Screener's FY26 "Expenses" (₹1,162 cr) carry it and opex looks 3x normal.
//    Management called it a one-off ("we do not foresee any forex losses", Q1 call 28-Jul-2026; no FCNR maturing in
//    FY27-28). We move it out of Expenses into Other Income (the engine's non-operating/exceptional line). PBT and
//    profit are unchanged. Quarters are left as fetched (the quarterly split of the loss is not disclosed).
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 26% / 31%; FY26's −25% / 30% sits under TTM). Re-aligned (NHPC.patch.js precedent).
// Shares: 200.19 crore of ₹10 throughout (no new shares since FY17; the 2021 and 2023 OFS sold existing shares).
// Usage: node tools/authoring/HUDCO.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'HUDCO', 'screener.json');
const PERP = 1442, FX = 936.63, FROM = 'Mar 2026';
const isP = p => /^[A-Z][a-z]{2} \d{4}$/.test(p);
const ym = p => +p.slice(4) * 100 + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(p.slice(0, 3));

// 4. Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart
//    API (api/company/<id>/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of
//    date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-05', 158.03]];
function addCloses(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HUDCO.patch.js: perpetual bonds moved from Reserves to Borrowing from Mar-2026; FY26 FX/derivative loss moved from Expenses to Other Income; Tax % and payout rows re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const bs = S.tables['balance-sheet'];
  keep.original.reserves = bs.rows.Reserves.slice(); keep.original.borrowing = bs.rows.Borrowing.slice();
  bs.periods.forEach((p, i) => { if (isP(p) && ym(p) >= ym(FROM)) { bs.rows.Reserves[i] -= PERP; bs.rows.Borrowing[i] += PERP; } });
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf(FROM);
  if (j < 0) throw new Error('HUDCO patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  keep.original.fy26 = {};
  for (const k of ['Expenses', 'Financing Profit', 'Financing Margin %', 'Other Income']) if (pl.rows[k]) keep.original.fy26[k] = pl.rows[k][j];
  pl.rows.Expenses[j] = Math.round(pl.rows.Expenses[j] - FX);
  pl.rows['Other Income'][j] = Math.round(pl.rows['Other Income'][j] - FX);
  if (pl.rows['Financing Profit']) pl.rows['Financing Profit'][j] = pl.rows.Revenue[j] - pl.rows.Interest[j] - pl.rows.Expenses[j];
  if (pl.rows['Financing Margin %']) pl.rows['Financing Margin %'][j] = Math.round(pl.rows['Financing Profit'][j] / pl.rows.Revenue[j] * 100);
  const oi = S.schedules?.['profit-loss']?.['Other Income'];
  if (oi?.['Exceptional items']) { keep.original.oiExceptional = oi['Exceptional items'][FROM]; oi['Exceptional items'][FROM] = -FX; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, PERP, FX };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf(FROM), bs = S.tables['balance-sheet'], b = bs.periods.indexOf(FROM);
  for (const k of ['Revenue', 'Interest', 'Expenses', 'Financing Profit', 'Other Income', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k, pl.rows[k]?.[i]);
  const c = pl.rows.Revenue[i] - pl.rows.Interest[i] - pl.rows.Expenses[i] + pl.rows['Other Income'][i] - pl.rows.Depreciation[i];
  console.log('check PBT from lines', c, '| net worth', bs.rows['Equity Capital'][b] + bs.rows.Reserves[b], '| borrowing', bs.rows.Borrowing[b], '| BVPS', ((bs.rows['Equity Capital'][b] + bs.rows.Reserves[b]) / 200.19).toFixed(2));
  console.log('tax row', pl.rows['Tax %'].slice(-8).join(','), '| payout row', pl.rows['Dividend Payout %'].slice(-8).join(','));
}

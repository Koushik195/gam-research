// SUZLON: one in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Share count. The engine fixes shares at FY26 profit ÷ FY26 EPS. Screener's FY26 EPS (₹2.33) is basic EPS on the
// weighted-average count (₹3,163 cr ÷ 2.33 = 1,357.5 cr shares), but 1,371.47 cr shares were outstanding at 31-Mar-2026
// and 1,371.55 cr at the date of the FY26 Directors' report (AR FY26, Directors' report §5.2; ESOP 2022 allotments only).
// Suzlon's share count moved a lot before FY26 (OCD conversion to lenders May-2022, FCCB conversions, the ₹1,200 cr
// rights issue Oct-2022 with the call paid Mar-2023 to Feb-2024, the ₹2,000 cr QIP Aug-2023, ESOP allotments), so the
// weighted count understates today's. Without this patch FY27E-FY29E EPS would be overstated by ~1.0%. We restate FY26
// EPS to a pro forma ₹2.3062 (₹3,163 cr ÷ 1,371.55 cr); every forecast EPS and the target are then on the actual
// share count. Reported FY26 EPS was ₹2.33 (statement note). The forward-P/E history in SUZLON.ctx.js reads Screener's
// unpatched EPS, so the multiple history is unaffected. Net Profit needs no change: minorities are nil since FY24
// (Screener "Minority share" 0) and "Profit for EPS" equals Net Profit.
const SHARES_ASOF = 1371.55; // crore, AR FY26 Directors' report (date of report 25-May-2026)
const FY22_PBT = 0.40, FY22_DEP = 259.84, FY22_INT = 734.52; // Rs crore, consolidated, AR FY2021-22 Directors' report §1 (24-May-2022)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS pro forma on 1,371.55 cr shares outstanding (AR FY26); FY22 PBT Rs0.40 cr unrounded (AR FY22). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('SUZLON patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_ASOF * 10000) / 10000;
  // FY22 profit before tax: Screener rounds the consolidated figure to exactly Rs0 cr, which divides by zero in the Excel
  // model (other income as % of PBT). The audited consolidated PBT was Rs0.40 cr (loss before exceptional items Rs82.72 cr,
  // exceptional gain Rs83.12 cr; tax Rs166.59 cr; net loss Rs176.55 cr): AR FY2021-22, Directors' report §1 (dated
  // 24-May-2022), https://www.bseindia.com/bseplus/AnnualReport/532667/75765532667.pdf (published 2022, for the FY22 AGM).
  const k = pl.periods.indexOf('Mar 2022');
  if (k >= 0 && pl.rows['Profit before tax'][k] === 0) { keep.original.pbt = pl.rows['Profit before tax'].slice(); pl.rows['Profit before tax'][k] = FY22_PBT; }
  // The Excel model rebuilds PBT as EBITDA - depreciation + other income - interest from Screener's rounded rows
  // (900 - 260 + 95 - 735 = 0 for FY22). Same source, unrounded: depreciation Rs259.84 cr and finance cost Rs734.52 cr.
  // Excel's FY22 PBT becomes Rs0.64 cr (Screener's EBITDA and other income stay rounded; the audited figure is Rs0.40 cr).
  if (k >= 0 && pl.rows.Depreciation[k] === 260 && pl.rows.Interest[k] === 735) {
    keep.original.dep = pl.rows.Depreciation.slice(); keep.original.interest = pl.rows.Interest.slice();
    pl.rows.Depreciation[k] = FY22_DEP; pl.rows.Interest[k] = FY22_INT;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, FY22_PBT, FY22_DEP, FY22_INT };

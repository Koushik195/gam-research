// TMCV (Tata Motors Ltd, the demerged commercial-vehicle company; formerly TML Commercial Vehicles Ltd): two
// label/per-share fixes to Screener's standalone data. Applied in memory by src/model.js on every build
// (patchRaw); idempotent; screener.json itself is never edited.
// 1) Period label. The company was incorporated on 23-Jun-2024 and the CV business was demerged into it, its
//    accounts covering the business from Jul-2024 (AR FY26), so its first statutory year (FY25) covers nine months of
//    business (Jul-2024 to Mar-2025: the Sep-24, Dec-24 and Mar-25 quarters add up to the FY25 column exactly).
//    Screener labels the P&L / cash-flow column "Mar 2025 10m" but the balance sheet "Mar 2025", so the engine
//    finds no FY25 net worth. We relabel the P&L period "Mar 2025" (figures unchanged; the report says FY25 is a
//    nine-month year and uses the company's 12-month pro forma figures in the text), as BATAINDIA.patch.js does.
// 2) Quarterly EPS before listing. Screener shows no EPS for quarters before Dec-2025 (the 368.23 crore shares were
//    allotted on 15-Oct-2025 under the demerger scheme, record date 14-Oct-2025, 1:1; listed on 12-Nov-2025). We fill those quarters with Profit for
//    EPS / 368.233 crore shares (the 1:1 entitlement, the same count as today), so the trailing-twelve-month EPS
//    at the 30-Sep-2026 as-of date can be computed. Annual FY25 EPS is left blank (nine-month year).
const SHARES_CR = 368.233;
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'P&L "Mar 2025 10m" relabelled "Mar 2025"; pre-listing quarterly EPS = Profit for EPS / 368.233 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const [tab, T] of Object.entries(S.tables || {})) {
    if (!T || !Array.isArray(T.periods)) continue;
    if (T.periods.some(p => /^Mar 2025 \d+m$/.test(p))) {
      keep.original[tab] = T.periods.slice();
      T.periods = T.periods.map(p => (/^Mar 2025 \d+m$/.test(p) ? 'Mar 2025' : p));
    }
  }
  const Q = S.tables?.quarters, pfe = S.schedules?.quarters?.['Net Profit']?.['Profit for EPS'];
  if (Q && pfe && Q.rows['EPS in Rs']) {
    keep.original.quartersEps = Q.rows['EPS in Rs'].slice();
    Q.rows['EPS in Rs'] = Q.periods.map((p, i) => (Q.rows['EPS in Rs'][i] == null && typeof pfe[p] === 'number' ? Math.round(pfe[p] / SHARES_CR * 100) / 100 : Q.rows['EPS in Rs'][i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

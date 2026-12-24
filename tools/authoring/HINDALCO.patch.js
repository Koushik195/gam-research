// HINDALCO: one in-memory fix applied by src/model.js on every build (patchRaw); idempotent; screener.json is never edited.
// Share count net of treasury shares. Hindalco has 224.72 cr paid-up shares (AR FY26: 2,247,226,523 net of forfeited
// shares), of which 2.74 cr are treasury shares held by two trusts consolidated in the accounts: Trident Trust
// (16,316,130) and the ESOP trust (11,073,315). Hindalco computes EPS on the 221.98 cr shares outside the trusts
// (AR FY26 consolidated EPS note: weighted average 2,220,362,756; basic EPS ₹60.31), but Screener's "EPS in Rs"
// divides by all 224.72 cr (FY26 ₹59.59). The engine infers shares as Net Profit ÷ EPS, so we restate every annual and
// quarterly EPS onto Hindalco's own basis (× 224.72 / 221.98): FY26 EPS becomes ₹60.33 (reported ₹60.31) and Q1FY27
// ₹31.59 (reported ₹31.58). Market value and every per-share figure are then on 221.98 cr shares. Non-controlling
// interests are nil (₹12 cr on the balance sheet), so Net Profit needs no change. Treasury counts drifted by <0.1%
// across years (FY25 net 2,220,443,408), so one factor is used for all periods (IOC.patch.js precedent).
const SH_ISSUED = 224.7226523, SH_TRUST = 2.7389445, SH_NET = SH_ISSUED - SH_TRUST; // crore shares (AR FY26)
const K = SH_ISSUED / SH_NET;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'EPS restated to 221.98 cr shares (net of Trident Trust and ESOP trust treasury shares). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    if (!T) throw new Error(`HINDALCO patch: no ${tab} table`);
    const eps = T.rows['EPS in Rs'];
    keep.original[tab] = { eps: eps.slice() };
    T.rows['EPS in Rs'] = eps.map(v => (typeof v === 'number' ? Math.round(v * K * 1e4) / 1e4 : v));
  }
  // Q2FY27 update (9-Nov-2026): Screener's stored series is weekly (8-Nov muhurat session, then 13-Nov), so add the
  // NSE close on the update date from Screener's daily series (₹960.00; fetched 22-Dec-2026). Dates after a build's
  // as-of are filtered out by the engine, so the 30-Sep initiation build is unaffected.
  const PX = [['2026-11-09', 960]];
  const P = S.charts && S.charts.price && S.charts.price.Price;
  if (Array.isArray(P)) for (const [d, v] of PX) if (!P.some(x => x[0] === d)) { P.push([d, v]); P.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SH_ISSUED, SH_TRUST, SH_NET };

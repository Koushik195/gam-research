// ASTRAL: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹535 cr: owners ₹536.6 cr, non-controlling interests
// −₹1.9 cr, AR FY26 consolidated P&L) while "EPS in Rs" is AFTER minorities (₹19.97). The engine infers shares as Net Profit ÷ EPS
// (26.79 cr instead of the real 26.865 cr). The minorities were the Gem Paints / Astral Chemie partners (bought out in FY26, so
// none remain at Mar-2026; FY23 −₹16 cr was the largest). We put Net Profit on the attributable basis with Screener's own
// "Profit for EPS" schedule (UPL/TATACHEM precedent); the original rows are kept under _gamPatch.
// Q2FY27 results update (6-Nov-2026): Screener's stored series is weekly (30-Oct, then 8-Nov muhurat session), so we add the
// daily closes around the results from Screener's daily series (api/company/309/chart, days=365, fetched 22-Dec-2026):
// 5-Nov ₹1,388.00 (results after market), 6-Nov ₹1,253.60. Only matters for as-of dates after 30-Sep; the initiation is untouched.
const DAILY = [['2026-11-05', 1388.0], ['2026-11-06', 1253.6]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!Array.isArray(P)) return;
  for (const [d, c] of DAILY) if (!P.some(([x]) => x === d)) { const i = P.findIndex(([x]) => x > d); if (i < 0) P.push([d, c]); else P.splice(i, 0, [d, c]); }
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) continue;
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

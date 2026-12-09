// ASTRAL: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹535 cr: owners ₹536.6 cr, non-controlling interests
// −₹1.9 cr, AR FY26 consolidated P&L) while "EPS in Rs" is AFTER minorities (₹19.97). The engine infers shares as Net Profit ÷ EPS
// (26.79 cr instead of the real 26.865 cr). The minorities were the Gem Paints / Astral Chemie partners (bought out in FY26, so
// none remain at Mar-2026; FY23 −₹16 cr was the largest). We put Net Profit on the attributable basis with Screener's own
// "Profit for EPS" schedule (UPL/TATACHEM precedent); the original rows are kept under _gamPatch.
function patchRaw(S) {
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

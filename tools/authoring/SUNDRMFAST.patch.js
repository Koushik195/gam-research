// SUNDRMFAST: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs593 cr) while
// "EPS in Rs" is AFTER them (Rs28.13). The engine infers shares as Net Profit / EPS, which gives 21.08 cr shares
// instead of the real 21.01 cr (paid-up capital Rs21.01 cr of Re1 shares, Q1FY27 results). Minorities are small
// (Rs2-6 cr a year: the outside holders of TVS Next Ltd and Sundram Non-Conventional Energy Systems), but the fix is
// the same as UPL.patch.js / UNOMINDA.patch.js: replace the row with Screener's own "Profit for EPS" schedule.
// FY26 591 / 28.13 = 21.01 cr shares. Screener's quarters to Jun-2026 are the as-reported ones (Q1FY27 revenue
// Rs1,846 cr, PAT Rs168.69 cr: company deck, Aug-2026); the Sep-2026 columns (Q2FY27, filed Oct-2026) are
// dropped by the engine's as-of freeze. Applied in memory by src/model.js on every build; original kept under _gamPatch.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SUNDRMFAST patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

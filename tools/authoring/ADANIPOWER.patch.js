// Adani Power: Screener's consolidated "Net Profit" is profit before minorities (FY26 ₹12,971 cr vs ₹12,834 cr to owners;
// FY25 ₹12,750 cr vs ₹12,939 cr, minorities made a loss), so the implied share count (PAT ÷ EPS) came out at ~1,947.6 cr
// shares instead of 1,928.47 cr. We put Net Profit on the owners' basis (Screener's "Profit for EPS" schedule) for annual
// and quarterly periods, and set FY25/FY26 EPS to owners' profit ÷ 1,928,46,94,705 shares (FV ₹2 after the 1:5 split,
// record date 22-Sep-2025; AR FY26 shareholding pattern), so the engine's share count is the one standing on 30-Sep-2026.
// Company-reported EPS (₹6.62 FY26, ₹6.46 FY25) also deducts distributions on the perpetual securities (fully redeemed
// in FY26); ours does not. Called by src/model.js before the build.
const SHARES = 1928.46947; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit → Profit for EPS (owners); FY25/FY26 EPS on 1,928.47 cr shares', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ADANIPOWER.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], eps = pl.rows['EPS in Rs'];
  keep.original.eps = eps.slice();
  pl.periods.forEach((p, i) => { if (p === 'Mar 2025' || p === 'Mar 2026') eps[i] = Math.round(pl.rows['Net Profit'][i] / SHARES * 1000) / 1000; });
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };

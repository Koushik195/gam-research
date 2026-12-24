// Torrent Power: Screener's consolidated "Net Profit" is profit before minorities (FY26 ₹2,469 cr vs ₹2,416 cr to
// owners; FY25 ₹3,059 cr vs ₹2,988 cr), while its EPS is on owners' profit. Left alone, the engine's implied share
// count (PAT ÷ EPS) would be ~51.5 cr instead of 50.39 cr. We put Net Profit on the owners' basis (Screener's "Profit for
// EPS" schedule) for annual and quarterly periods. Screener's EPS is already owners' profit ÷ year-end shares
// (FY26 ₹47.95 = ₹2,416 cr ÷ 50,39,03,543 shares, unchanged since the Dec-2024 QIP; AR FY26 note 24), i.e. the share count
// standing on 30-Sep-2026; we restate FY25/FY26 EPS as owners' profit ÷ 50,39,03,543 (3 decimals) so the engine's
// share count is exact. The Sep-2026 quarter (published after 30-Sep-2026) is cut from the model by the engine's as-of
// rule. Called by src/model.js before the build.
const SHARES = 50.3903543; // crore

// Q2FY27 results update: ₹1,265.40 is the 5-Nov-2026 close (₹1,234.40 on 4-Nov, the results day) from Screener's daily
// series (api/company/3446/chart, days=365, fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day
// (the weekly series has 30-Oct then 8-Nov). Points after an as-of are dropped by src/model.js as usual (3MINDIA precedent).
const DAILY = [['2026-11-04', 1234.4], ['2026-11-05', 1265.4]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit → Profit for EPS (owners); FY25/FY26 EPS on 50.39 cr shares', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TORNTPOWER.patch: no Profit for EPS schedule for ${tab}`);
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

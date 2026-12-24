// NTPC Green Energy: two fixes to Screener's consolidated data, applied in memory on every build (screener.json is
// never edited). Called by src/model.js (and the Excel export) before the build.
// (1) Screener's "Net Profit" is profit before minorities (FY26 ₹521 cr vs ₹523 cr to owners; FY25 ₹474 cr vs ₹475 cr;
//     the minorities are the partners in GVREL, NRGEL and the other state JV subsidiaries). We put Net Profit on the
//     owners' basis (Screener's "Profit for EPS" schedule) for annual and quarterly periods (TTM kept).
// (2) Screener's EPS is rounded to two decimals (FY26 ₹0.62), so the engine's implied share count (profit ÷ EPS) comes out
//     at ~840 cr instead of the 842.63 cr shares in issue since the IPO (8,42,63,29,669; AR FY26). For every period that
//     ends after the 27-Nov-2024 listing we set EPS = owners' profit ÷ 842.63 cr, unrounded. Earlier periods (pre-IPO,
//     fewer shares) are left as Screener has them. Company-reported basic EPS (FY26 ₹0.62, FY25 ₹0.67) uses weighted shares.
// (3) Q2FY27 results update: ₹83.42 is the 2-Nov-2026 close from Screener's daily series (api/company/1285166/chart, days=365,
//     fetched 22-Dec-2026); inserted so a model as of 2-Nov prices on that day (the weekly series has no 2-Nov point).
const DAILY = [['2026-11-02', 83.42]];
const SHARES = 842.6329669; // crore
const POST_IPO = new Set(['Mar 2025', 'Mar 2026', 'Dec 2024', 'Jun 2025', 'Sep 2025', 'Dec 2025', 'Jun 2026', 'Sep 2026']);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit → Profit for EPS (owners); EPS = owners profit ÷ 842.63 cr shares for post-IPO periods', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NTPCGREEN.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'], eps = T.rows['EPS in Rs'];
    keep.original[tab] = { np: row.slice(), eps: eps.slice() };
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
    T.rows['EPS in Rs'] = T.periods.map((p, i) => (POST_IPO.has(p) ? T.rows['Net Profit'][i] / SHARES : eps[i]));
  }
  const pl = S.tables['profit-loss'], i26 = pl.periods.indexOf('Mar 2026');
  if (Math.abs(pl.rows['EPS in Rs'][i26] - keep.original['profit-loss'].eps[i26]) > 0.006) throw new Error(`NTPCGREEN.patch: FY26 EPS ${pl.rows['EPS in Rs'][i26]} vs Screener ${keep.original['profit-loss'].eps[i26]}`);
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };

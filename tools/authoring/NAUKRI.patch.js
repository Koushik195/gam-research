// NAUKRI: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs1,763 cr) while
// "EPS in Rs" is AFTER them (Rs22.36). The engine infers shares as Net Profit / EPS, which would give ~78.8 cr shares
// instead of the real 64.84 cr. Info Edge's minorities are mostly the outside investors in its controlled AIF trusts
// (Info Edge Venture Fund I/II, Capital 2B), whose share of the funds' fair-value gains was Rs313 cr in FY26 and
// Rs348 cr in FY25. We replace the row with Screener's own "Profit for EPS" schedule (= profit attributable to owners),
// as UPL.patch.js and TIINDIA.patch.js do. FY26: 1,450 / 22.36 = 64.85 cr shares (64.84 cr at Jun-2026). EPS needs no
// patch. Applied in memory by src/model.js on every build (patchRaw); the original rows are kept under _gamPatch.
// Q2FY27 update (29-Oct-2026): Screener's price series is weekly; add the 29-Oct-2026 daily close (Screener daily chart)
// so a build as of the update date prices at that close (as BATAINDIA.patch.js does). Builds as of earlier dates filter it out.
const DAILY = [['2026-10-29', 1173.0]];
function addDaily(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NAUKRI patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

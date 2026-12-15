// JSW Energy: two corrections to Screener's consolidated data, applied in memory on every build (screener.json is
// never edited).
// 1) Screener's "Net Profit" is profit before minorities (FY26 ₹2,762 cr vs ₹2,239 cr to owners: the lenders' 26% of
//    JSW Mahanadi took most of the ₹523 cr). We put Net Profit on the owners' basis (Screener's "Profit for EPS"
//    schedule) for annual and quarterly periods (TTM kept).
// 2) Share count: the engine takes shares as FY26 profit ÷ FY26 EPS. Screener's FY26 EPS (₹12.74) uses the ~175.7 cr
//    weighted shares of FY26. On 30-Sep-2026 there were 183.35 cr shares: 175.73 cr at 31-Mar-2026 (AR FY26:
//    1,75,72,92,260) + 7.62 cr issued in the QIP of 25-May-2026 (7,61,90,476 at ₹525, ₹4,000 cr) = 1,83,34,82,736.
//    The 4.76 cr promoter warrants (₹525, 25% paid; Jan-2026) were not converted by 30-Sep and are handled in the
//    valuation (treasury method), not here. So FY26 EPS is set to owners' profit ÷ 183.35 cr (₹12.21).
// Called by src/model.js (and the Excel export) before the build.
const SHARES = 183.3482736; // crore, standing on 30-Sep-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit → Profit for EPS (owners); FY26 EPS on 183.35 cr shares (30-Sep-2026)', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JSWENERGY.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], i26 = pl.periods.indexOf('Mar 2026');
  if (i26 < 0) throw new Error('JSWENERGY.patch: no Mar 2026 column');
  keep.original.eps26 = pl.rows['EPS in Rs'][i26];
  if (Math.abs(pl.rows['Net Profit'][i26] / keep.original.eps26 - 175.7) > 0.5) throw new Error(`JSWENERGY.patch: FY26 owners' profit ÷ EPS is not ~175.7 cr shares`);
  pl.rows['EPS in Rs'][i26] = pl.rows['Net Profit'][i26] / SHARES; // unrounded, so the engine reads 183.35 cr shares
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };

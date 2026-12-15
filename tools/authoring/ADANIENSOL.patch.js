// ADANIENSOL: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent; screener.json is
// never edited.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is profit before minorities (FY26 ₹2,393 cr) while
//    the owners' profit is ₹2,283 cr: QIA owns 25.1% of Adani Electricity Mumbai (AEML), which made ₹438 cr in FY26
//    (a ₹553 cr loss in FY25, after the Dahanu carve-out). Net Profit is put on Screener's "Profit for EPS" basis (the
//    AR FY26 profit attributable to owners) for annual and quarterly periods, as ADANIENT.patch.js does. In forecasts
//    the tax line carries the minority share (assumptions.json _taxWhy).
// 2) Share count after the Jul-2026 QIP. FY26 EPS (₹19.0 on Screener) is on 120.13 cr shares. AESL allotted
//    2,16,71,826 QIP shares at ₹1,615 on 30-Jul-2026 (₹3,500 cr), before our 30-Sep-2026 as-of date, taking the count
//    to 1,22,29,54,468. The engine fixes shares at FY26 profit ÷ EPS and has no share-issue line, so FY26 EPS is
//    restated to a pro forma figure on 122.2955 cr shares (₹2,283 cr ÷ 122.2955 cr = ₹18.67); every forecast EPS and
//    the target are on the post-QIP count. The ₹3,500 cr of QIP cash is not in the Mar-26 balance sheet the engine
//    starts from; the SOTP adds it as a separate line (see assumptions.json valuation.parts) and the hand-built FY27E
//    interest line is lower for it.
const SHARES_ASOF = 122.2955; // crore (BSE allotment filing, 30-Jul-2026)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit = Screener "Profit for EPS" (owners); FY26 EPS pro forma on ${SHARES_ASOF} cr post-QIP shares. Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ADANIENSOL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows["Net Profit"][j] / SHARES_ASOF * 10000) / 10000;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };

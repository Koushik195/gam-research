// BHARTIARTL: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent; screener.json is never edited.
// 1) Attributable profit. Screener's consolidated "Net Profit" is profit BEFORE minority interests (FY26 Rs33,823 cr) while
//    "EPS in Rs" is after them (Rs43.81). Minorities are large: outside shareholders own ~49% of Indus Towers, 30% of Bharti
//    Hexacom, ~21% of Airtel Africa (37% before the ICIL share swap of Q1FY27) and part of Nxtra; FY26 minority share
//    Rs7,128 cr. The Net Profit rows are replaced by Screener's own "Profit for EPS" schedule (FY26 Rs26,695 cr = profit
//    attributable to owners in the company's results), as RELIANCE/UPL do. In forecasts the tax line carries the minority
//    share (assumptions.json _taxWhy).
// 2) Share count. On the issue of 146,761,335 shares to Indian Continental Investment Ltd (ICIL) at Rs1,923 against 16.31% of
//    Airtel Africa (completed in Q1FY27, Q1FY27 results note 3, 4-Aug-2026), shares rose from 6,094 mn (Mar-2026) to 6,241 mn
//    (Jun-2026, incl. 1.1 mn partly paid; IR pack section 6.1). The engine fixes shares at FY26 profit / EPS (609.3 cr), so
//    FY27-29E EPS would be overstated by 2.4%. FY26 EPS is restated to a pro forma Rs42.77 (Rs26,695 cr / 624.1 cr shares);
//    every forecast EPS and the target are then on the post-swap share count. Reported FY26 EPS was Rs43.81 (statement note).
//    The 1.1 mn partly paid shares (call unpaid) are counted in full; immaterial. No FCCBs remain (all converted by Feb-2025).
const SHARES_POST_SWAP = 624.1; // crore (6,241 mn at 30-Jun-2026, Quarterly IR pack Q1FY27, section 6.1)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 624.1 cr post-swap shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BHARTIARTL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_SWAP * 100) / 100;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_SWAP };

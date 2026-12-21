// GMRAIRPORT: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is profit for the year incl. minorities (FY26 Rs472 cr), while
//    "EPS in Rs" is on profit to owners (Rs175.49 cr, AR FY26 consolidated P&L: Rs296.90 cr belongs to minorities, mainly the
//    Airports Authority of India's 26% of Delhi and the 26% of Hyderabad held by AAI and the Telangana government). We replace
//    the row with Screener's own "Profit for EPS" schedule (UPL / MOTHERSON / ADANIPORTS precedent).
// 2) Share count at the as-of date. On 29-Sep-2026 the company allotted 10,20,00,000 equity shares to GMR Infra Services
//    Pvt Ltd (a Groupe ADP subsidiary) on conversion of 25,50,000 OCRPS at 40 shares each ("0.96% of the post allotment
//    capital"; NSE filing 29-Sep-2026). Shares went from 1,055.90 cr (AR FY26) to 1,066.10 cr before our 30-Sep-2026 as-of
//    date. The engine fixes shares at FY26 profit / EPS, so we restate FY26 EPS to a pro forma Rs0.1646 (Rs175.49 cr / 1,066.10
//    cr; reported Rs0.17), unrounded so the implied count is exact (BHARATFORG.patch.js precedent). The remaining 6.26 cr OCRPS
//    (250.2 cr shares) and the ADP FCCBs (~67 cr shares) are not converted and are not in the count (see the valuation chapter).
// Screener's Tax % and Dividend Payout % rows are aligned in this fetch (FY25 tax 182/635 = 29% shown under Mar 2025): no fix.
const SHARES_ASOF = 1066.0975952; // crore: 10,55,89,75,952 + 10,20,00,000
const PFE_FY26 = 175.49; // Rs crore, AR FY26 consolidated P&L, attributable to equity holders of the parent

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 1,066.10 cr shares after the 29-Sep-2026 OCRPS conversion. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`GMRAIRPORT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('GMRAIRPORT patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = PFE_FY26; // unrounded audited figure (Screener shows 175)
  pl.rows['EPS in Rs'][j] = PFE_FY26 / SHARES_ASOF;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, PFE_FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'GMRAIRPORT', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

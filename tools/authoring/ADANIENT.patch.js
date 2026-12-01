// ADANIENT: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent; screener.json is
// never edited.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is before minority interests (FY26 ₹9,951 cr)
//    while "EPS in Rs" is after them (₹72.31). Minorities (AAI's 26% of Mumbai airport, partners in Navi Mumbai,
//    roads and mining SPVs) are growing, so Net Profit is put on Screener's own "Profit for EPS" basis (FY26
//    ₹9,339 cr = AR FY26 profit attributable to owners), as UPL.patch.js and RELIANCE.patch.js do. In forecasts the
//    tax line carries the minority share (assumptions.json _taxWhy).
// 2) Share count after the rights issue and the QIP. FY26 EPS (₹72.31) is on 129.15 cr weighted shares. AEL issued
//    13.85 cr rights shares at ₹1,800 (Dec-2025), 0.90 cr merger shares (Apr-2026) and 5.20 cr QIP shares at ₹2,883 (Jul-2026, before our 30-Sep-2026
//    as-of date), so 135.37 cr shares were outstanding at the as-of date. The engine fixes shares at FY26 profit ÷
//    EPS and has no share-issue line, so FY26 EPS is restated to a pro forma figure on 135.37 cr shares (₹9,339 cr ÷
//    135.37 cr); every forecast EPS and the target are then on the post-QIP count. Reported FY26 EPS was ₹72.31
//    (statement note). Both rights calls were paid by Mar-2026; only 7.7 lakh rights shares were still partly paid at
//    30-Sep-2026 (counted in full; immaterial). The count also includes 90.1 lakh shares issued on 15-Apr-2026 for the
//    merger of Adani Emerging Business / Adani Infra (India) into AEL.
const SHARES_ASOF = 135.37; // crore, see ADANIENT company.json shares

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on ${SHARES_ASOF} cr shares. Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ADANIENT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_ASOF * 100) / 100;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };

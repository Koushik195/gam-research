// WELSPUNLIV: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// 1) Attributable profit. Screener's consolidated "Net Profit" is BEFORE non-controlling interests (FY26 Rs213 cr), while
//    "EPS in Rs" is AFTER them (Rs2.13-2.14). Minorities: ~23% of Welspun Captive Power Generation, ~2% of Welspun Global
//    Brands and the Christy companies (AR FY26 notes 28-29: Rs8.45 cr in FY26, Rs4.86 cr in FY25). Net Profit is put on
//    Screener's own "Profit for EPS" basis (FY26 Rs204 cr = AR FY26 profit to owners Rs204.44 cr), as UPL/WELCORP do.
// 2) Q3FY26 (Dec 2025): Screener rounds profit to owners to 0. The company reported Rs0.2 cr (Rs2 mn, Q4FY26 presentation
//    of 15-May-2026, p.8: "PAT (after MI) 2" in Rs million, after an Rs19 cr Labour Code charge). We use 0.2 so that
//    quarter-on-quarter ratios in the Excel model do not divide by zero.
// 3) Post-buyback share count. The Rs252 cr tender buyback (1,44,00,000 shares at Rs175; record date 22-May-2026; bids
//    settled 11-Jun-2026 per the letter of offer timetable) closed before our 30-Sep-2026 as-of date: shares went from
//    95.91 cr (AR FY26) to 94.47 cr. The engine fixes shares at FY26 profit / EPS, so FY26 EPS is restated to a pro forma
//    Rs2.16 (Rs204.44 cr / 94.47 cr); every forecast EPS and the target are then on the post-buyback count (BHARATFORG
//    precedent). Reported FY26 EPS was Rs2.14 (statement note in the report). The cash paid out is carried in FY27E
//    through the payout line of assumptions.json, not through a balance-sheet patch (Excel ignores patches).
// 4) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026, 25%, is FY25's 216/860; FY26's 26% sits under TTM). Re-aligned as in NHPC.patch.js.
const fs = require('fs');
const path = require('path');
const SHARES = 94.47; // crore, after the June-2026 buyback (95.91 - 1.44)
const FY26_PAT_OWNERS = 204.44, Q3FY26_PAT_OWNERS = 0.2;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'WELSPUNLIV.patch.js: Net Profit = Screener "Profit for EPS" (after minorities); FY26 EPS pro forma on 94.47 cr post-buyback shares; Tax % and payout rows re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`WELSPUNLIV patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const q = S.tables.quarters, qi = q.periods.indexOf('Dec 2025');
  if (qi >= 0 && Math.abs(q.rows['Net Profit'][qi]) < 0.5) q.rows['Net Profit'][qi] = Q3FY26_PAT_OWNERS;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('WELSPUNLIV patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = FY26_PAT_OWNERS;
  pl.rows['EPS in Rs'][j] = Math.round(FY26_PAT_OWNERS / SHARES * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'WELSPUNLIV', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'Tax %', pl.rows['Tax %'].slice(-4).join('|'), 'payout', pl.rows['Dividend Payout %'].slice(-4).join('|'));
}

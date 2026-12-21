// JSW Infrastructure: three in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is profit incl. minorities (FY26 Rs1,547 cr) while
//    "EPS in Rs" is on profit to owners (Rs7.25; Navkar is 70.37% owned, PNP 50% + 1 share). We use Screener's own
//    "Profit for EPS" schedule (FY26 Rs1,523 cr), as UPL / MOTHERSON / ADANIPORTS do.
// 2) Post-QIP share count. On 25/26-Jun-2026, before our 30-Sep-2026 as-of date, the company allotted 23.0 cr new shares
//    at Rs285 (QIP, Rs6,555 cr fresh issue; the promoter trust sold another 3.33 cr shares in the same book: DSIJ,
//    26-Jun-2026). Issued shares went from 2,10,00,01,567 (AR FY26) to ~233.0 cr (PL, 22-Jul-2026: 2,330 mn). The engine
//    fixes shares at FY26 profit / EPS and has no share-issue line, so we restate FY26 EPS to a pro forma Rs6.54
//    (Rs1,523 cr / 233.0 cr); every forecast EPS and the target are then per post-QIP share (BHARATFORG.patch.js).
//    Reported FY26 EPS was Rs7.25 (statement note). The QIP cash is added in the valuation (JSWINFRA.val.js), not here.
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): FY26 tax
//    (1,873 - 1,547) / 1,873 = 17.4% sits under TTM (17), FY25 (1,803 - 1,521) / 1,803 = 15.6% under Mar 2026 (16).
//    Re-align; FY26 payout = DPS Rs0.90 x 210.0 cr / Rs1,523 cr = 12.4%.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWINFRA', 'screener.json');
const SHARES_POST_QIP = 233.0; // crore, issued shares after the Jun-2026 QIP

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 233.0 cr post-QIP shares; Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JSWINFRA patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('JSWINFRA patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 12.4;
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_QIP * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_QIP };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2));
  console.log('Tax %', pl.rows['Tax %'].join(','), '| payout', pl.rows['Dividend Payout %'].join(','));
}

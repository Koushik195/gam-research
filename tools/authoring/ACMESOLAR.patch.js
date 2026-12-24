// ACME Solar Holdings: in-memory fixes to Screener's consolidated data, applied by src/model.js (and the Excel export)
// on every build (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Attributable profit. Screener's "Net Profit" is before minorities (FY26 ₹498 cr; owners ₹498.92 cr in the AR FY26,
//    the difference is a ₹1 cr minority loss). Net Profit is put on Screener's "Profit for EPS" basis (owners) for annual
//    and quarterly periods, as NTPCGREEN.patch.js does. TTM is left as fetched.
// 2) Share count after the June-2026 QIP. FY26 EPS (₹8.23 on Screener) is on 60.597 cr shares. ACME allotted
//    10,01,78,890 QIP shares at ₹279.50 on 4-Jun-2026 (~₹2,800 cr gross) and 7,23,642 shares to its ESOP trust on
//    18-Jun-2026, taking the count to 70,68,74,336 (AR FY26, Directors' Report; unchanged to 3-Sep-2026). The engine
//    fixes shares at FY26 profit ÷ EPS and has no share-issue line, so FY26 EPS is restated to a pro forma figure on
//    70.6874 cr shares (₹499 cr ÷ 70.6874 cr = ₹7.06); every forecast EPS and the target are on the post-QIP count.
//    The QIP cash is not in the Mar-26 balance sheet the engine starts from: the SOTP adds it as a separate line
//    (assumptions.json valuation.parts) and the hand-built FY27E interest line is lower for it (ADANIENSOL precedent).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 26% under
//    Mar 2026 is FY25's (338 − 251) / 338; FY26's (677 − 498) / 677 = 26% sits under TTM; the payout of 5% under Mar 2026
//    is FY25's ₹0.20 interim for the period to Dec-2024, paid May-2025). Both are shifted one column left; FY26 payout
//    = the ₹0.20 interim of 29-Jan-2026 (₹12.1 cr) ÷ ₹499 cr = 2%. The FY26 board recommended no final dividend.
// Usage: node tools/authoring/ACMESOLAR.patch.js (prints the check).
const SHARES_ASOF = 70.6874336; // crore (70,68,74,336 shares of ₹2; AR FY26 Directors' Report)
const SHARES_PREQIP = 60.5971804; // crore (60,59,71,804 at 31-Mar-2026)
const QIP = { date: '2026-06-04', shares: 10.017889, price: 279.5, grossCr: 2800, netCr: 2772 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `ACMESOLAR.patch.js: Net Profit = Screener "Profit for EPS" (owners); FY26 EPS pro forma on ${SHARES_ASOF} cr post-QIP shares; Tax % and payout realigned. Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ACMESOLAR patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('ACMESOLAR patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  if (Math.abs(keep.original.eps[j] - pl.rows['Net Profit'][j] / SHARES_PREQIP) > 0.02) throw new Error(`ACMESOLAR patch: FY26 EPS ${keep.original.eps[j]} is not on ${SHARES_PREQIP} cr shares`);
  pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES_ASOF;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  const fy26Tax = Math.round((pl.rows['Profit before tax'][j] - keep.original['profit-loss'][j]) / pl.rows['Profit before tax'][j] * 100);
  if (pl.rows['Tax %'][j] !== fy26Tax) throw new Error(`ACMESOLAR patch: realigned FY26 Tax % ${pl.rows['Tax %'][j]} vs computed ${fy26Tax}`);
  pl.rows['Dividend Payout %'][j] = 2;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, SHARES_PREQIP, QIP };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ACMESOLAR', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.periods.map((p, i) => `${p.slice(-4)}:${typeof pl.rows[k][i] === 'number' ? Math.round(pl.rows[k][i] * 100) / 100 : pl.rows[k][i]}`).join('  '));
}

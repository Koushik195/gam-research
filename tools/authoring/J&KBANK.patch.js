// J&KBANK: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (22-Dec-2026): the value
// under Mar 2026 (29% tax, 11% payout) is FY25's (AR FY25 tax ₹851 cr on PBT ₹2,934 cr; DPS ₹2.15 on EPS ₹18.91), and
// FY26's sits under TTM. Re-align them (NHPC.patch.js method). FY26 Tax % = (PBT 2,964 − PAT 2,360) ÷ 2,964 = 20%
// (Q4FY26 tax 7.3%, Earnings Update Mar-2026); FY26 payout = 0 (the Board did not recommend a dividend for FY26, IAR
// FY26 p.~142). Share count is unchanged since the Dec-2023 QIP: 110.12 cr (Earnings Update Jun-2026 p13).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'J&KBANK.patch.js: Tax % and Dividend Payout % re-aligned one column (Screener lag). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('J&KBANK patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j] = Math.round((pl.rows['Profit before tax'][j] - pl.rows['Net Profit'][j]) / pl.rows['Profit before tax'][j] * 100);
  if (pl.rows['Dividend Payout %']) pl.rows['Dividend Payout %'][j] = 0;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'J&KBANK', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' '), '\nTax %', pl.rows['Tax %'].join(' '), '\nPayout', pl.rows['Dividend Payout %'].join(' '));
}

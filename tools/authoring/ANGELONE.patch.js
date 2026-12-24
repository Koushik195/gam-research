// ANGELONE: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js precedent):
//   Tax %: the value under Mar 2026 (26%) is FY25's; FY26's 28% sits under TTM. Company: FY26 tax Rs357.9 cr on PBT Rs1,271.8 cr
//   = 28.1%; FY25 Rs419.9 cr on Rs1,592.0 cr = 26.4% (Q1FY27 deck p.29, consolidated P&L).
//   Dividend Payout %: shifted the same way (FY22-FY25 columns carry FY21-FY24 payouts: MOSL 35.5 / 35.8 / 37.3 / 25.9%);
//   FY25 = 28.5% and FY26 = 35.0% (MOSL Angel One 1QFY27 results update, 16-Jul-2026, p.10).
// Net Profit is already profit to owners (FY26 Rs915 cr = EPS Rs10.05 x 91.0 cr shares; non-controlling interest Rs31 cr of
// equity), so no profit-for-EPS patch is needed. Shares are split-adjusted (1:10 split, record date 26-Feb-2026).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ANGELONE.patch.js: Tax % and Dividend Payout % re-aligned one column (Screener lag); FY25-26 payout from MOSL.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const j26 = pl.periods.indexOf('Mar 2026'), j25 = pl.periods.indexOf('Mar 2025');
  if (j26 < 0 || j25 < 0) throw new Error('ANGELONE patch: no Mar 2025 / Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j26] = 28; pl.rows['Tax %'][j25] = 26;
  pl.rows['Dividend Payout %'][j26] = 35; pl.rows['Dividend Payout %'][j25] = 28.5;
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ANGELONE', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-6).join(' '), '\nTax %', pl.rows['Tax %'].slice(-6).join(' '), '\nPayout %', pl.rows['Dividend Payout %'].slice(-6).join(' '));
}

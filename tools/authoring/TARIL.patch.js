// TARIL: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs272 cr) while "EPS in Rs" is AFTER
// them (Rs8.81). Minorities are small but growing (FY26 Rs8 cr: outside shareholders in the backward-integration
// subsidiaries, e.g. Triveni Transtech, the former Posco-Poggenamp Electrical Steel; Screener "Minority share"), and the
// engine infers shares as Net Profit / EPS, which gives 30.9 cr instead of the real 30.02 cr (Rs30.02 cr of Rs1 shares,
// Q1FY27 investor presentation, balance sheet). We replace the row with Screener's own "Profit for EPS" schedule
// (= profit attributable to owners), as UPL.patch.js / KIRLOSBROS.patch.js do. In memory only (src/model.js applies it
// on every build); screener.json on disk is not changed. Idempotent. Where Profit for EPS rounds to 0 but Net Profit does
// not (FY20: Rs1 cr before a Rs1 cr minority share, EPS Rs0.02) we keep Screener's Net Profit, so ratios such as free cash
// flow / net profit do not divide by zero in the Excel model.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TARIL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' && !(pfe[p] === 0 && row[i] !== 0) ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'TARIL', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}

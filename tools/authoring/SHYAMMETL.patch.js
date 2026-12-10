// Shyam Metalics and Energy: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs1,060 cr; Q1FY27 Rs351 cr) while
// "EPS in Rs" is AFTER them (Rs38.34 for FY26). Minorities are the 40% outside holders of Ramsarup Industries, which is
// still building its plant and loses money, so profit to owners is slightly HIGHER (FY26 Rs1,070 cr). On the raw rows the
// engine infers 27.65 cr shares instead of the real 27.9 cr.
// We replace the row with Screener's own "Profit for EPS" schedule (profit to owners), as JSWSTEEL.patch.js does.
// In-memory only (applied by src/model.js on every build); idempotent. Excel reads the raw file (share count and EPS
// there are Screener's own, so targets are unaffected).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SHYAMMETL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

// Sarda Energy & Minerals: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs1,109 cr; Q1FY27 Rs478 cr) while
// "EPS in Rs" is AFTER them (Rs31.38; Rs13.00). Minorities are small in most years (Rs3.6 cr in FY26) but were Rs19.9 cr
// in Q1FY27 (the 15.35% outside holders' share of the Sikkim hydro tariff true-up in Madhya Bharat Power Corporation).
// The engine infers shares as Net Profit / EPS; on the raw rows that gives 35.35 cr instead of the real 35.24 cr.
// We replace the row with Screener's own "Profit for EPS" schedule (profit to owners), as JSWSTEEL.patch.js does.
// In-memory only (applied by src/model.js on every build); idempotent. Excel reads the raw file (share count and EPS
// there are Screener's own, so targets are unaffected).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SARDAEN patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

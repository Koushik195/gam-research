// Tata Steel: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹10,886 cr) while "EPS in Rs" is AFTER
// them (₹8.65). Minorities are small in FY26 (Tata Steel Thailand 32.1%, Thriveni Pellets 49.99%), but in FY24 they were
// large (Net Profit −₹4,910 cr vs profit to owners −₹4,437 cr), and the engine infers shares as Net Profit ÷ EPS. We replace
// the row with Screener's own "Profit for EPS" schedule (= profit to owners, FY26 ₹10,794 cr; 1,247.2 cr shares), as
// UPL.patch.js and JSWSTEEL.patch.js do. In-memory only (applied by src/model.js on every build); idempotent. Excel reads
// the raw file, which changes nothing there except the profit line's minorities (share count and EPS are Screener's own).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TATASTEEL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

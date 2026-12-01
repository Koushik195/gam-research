// JSW Steel: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹25,508 cr) while "EPS in Rs" is
// AFTER them (₹91.26). In FY26 the minorities were large (₹3,192 cr: the outside shareholders' share of Bhushan Power
// & Steel's gain on the slump sale of its steel business to the JSW JFE joint venture, AR FY26 note 48(a)). The engine
// infers shares as Net Profit ÷ EPS, which would give ~280 cr shares instead of the real 244.5 cr. We replace the row
// with Screener's own "Profit for EPS" schedule (= profit to owners, FY26 ₹22,316 cr), as UPL.patch.js and
// IOC.patch.js do. In-memory only (applied by src/model.js on every build); idempotent. Excel reads the raw file,
// which changes nothing there except the profit line's minorities (the share count and EPS are Screener's own).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JSWSTEEL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

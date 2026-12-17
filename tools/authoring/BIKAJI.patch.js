// BIKAJI: put Screener's consolidated "Net Profit" on the attributable basis (profit after non-controlling interests).
// Why: Screener's "Net Profit" row is profit for the year BEFORE minorities (FY26 Rs 254 cr = AR FY26 consolidated P&L
// "Profit for the year" Rs 25,440.98 lakh) while "EPS in Rs" is AFTER them (Rs 10.30; AR: owners' share Rs 25,826.32 lakh,
// basic EPS Rs 10.31). Bikaji's minorities carry LOSSES (Ariba Foods 45% outside holders, The Hazelnut Factory ~51% outside
// holders, Petunt until Mar-2026), so owners' profit is ABOVE group profit. The engine infers shares as Net Profit / EPS
// (254 / 10.30 = 24.7 cr instead of 25.07 cr in issue), so every per-share value would be 1.6% off. We replace the row with
// Screener's own "Profit for EPS" schedule (= profit attributable to owners), as UPL.patch.js does. Quarters after the
// as-of date are cut by the engine. Applied in memory by src/model.js on every build; never edits screener.json.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after non-controlling interests). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BIKAJI patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

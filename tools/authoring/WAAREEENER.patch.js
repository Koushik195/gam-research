// WAAREEENER: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹3,884 cr) while "EPS in Rs" is AFTER
// minorities (₹129.02). The engine infers shares as Net Profit ÷ EPS (30.1 cr instead of the real 28.77 cr). Minorities:
// 25.54% of Waaree Renewable Technologies (Waaree holds 74.46%, AR FY26), outside holders in other subsidiaries (FY26
// minority share ₹173 cr; Q1FY27 ₹42 cr). We replace the row with Screener's own "Profit for EPS" schedule (= PATMI); the
// original row is kept under _gamPatch. Applied in memory by src/model.js on every build (UPL.patch.js precedent).
// Forecasts: the minorities' share is carried inside the tax-rate input (assumptions.json _taxWhy), as UPL does.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`WAAREEENER patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

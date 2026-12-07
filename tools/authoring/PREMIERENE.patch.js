// PREMIERENE: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: from Q1FY27 Premier consolidates Transcon Ind (51%; 49% outside holders), so Screener's quarterly "Net Profit"
// (Q1FY27 ₹472 cr) is profit BEFORE minorities while "EPS in Rs" (₹10.20) is AFTER them (₹463 cr). Annual rows to FY26
// are unaffected (minorities ~₹0-1 cr). We replace the row with Screener's own "Profit for EPS" schedule (= PATMI);
// the original row is kept under _gamPatch. Applied in memory by src/model.js on every build (UPL/WAAREEENER precedent).
// Forecasts: the minorities' share is carried inside the tax-rate input (assumptions.json _taxWhy).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`PREMIERENE patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

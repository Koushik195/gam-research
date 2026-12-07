// CGPOWER: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs1,199 cr) while "EPS in Rs" (Rs7.66)
// follows profit attributable to owners. Minorities are small but run the other way here: CG Semi (7.66% outside,
// Renesas and Stars), G.G. Tronics (44.4%) and CG Adhesive (16.4%) are loss-making or small, so owners' profit is
// HIGHER than group profit (FY26 Rs1,206 cr vs Rs1,199 cr; Q1FY27 Rs313 cr vs Rs308 cr). The engine infers shares as
// Net Profit / EPS: 1,199 / 7.66 = 156.5 cr, against 157.49 cr in issue at Mar-2026 (AR FY26). With Screener's own
// "Profit for EPS" schedule: 1,206 / 7.66 = 157.4 cr. Same method as TIINDIA.patch.js / UPL.patch.js. EPS needs no
// patch. Applied in memory by src/model.js on every build (patchRaw); the original rows are kept under _gamPatch.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CGPOWER patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

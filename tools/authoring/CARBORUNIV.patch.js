// CARBORUNIV: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests, while "EPS in Rs" follows profit
// attributable to owners (Screener "Profit for EPS" schedule). The gap is material for CUMI: FY23 Rs442 cr vs Rs414 cr owners,
// FY26 Rs168 cr vs Rs195 cr owners (Foskor Zirconia's write-down and losses were 49% borne by the South African partner:
// NCI share -Rs42 cr in FY26; AR FY26 note 15). Outside holders: Sterling Abrasives 40%, CUMI (Australia) 48.78%, Southern
// Energy Development 15.24%, PLUSS Advanced Technologies 24.26%, VAW Russia 2.56%, Foskor Zirconia 49% (AR FY26 note 15).
// The engine infers shares as Net Profit / EPS, so without the patch FY26 implies 16.4 cr shares against 19.05 cr in issue.
// Same method as THERMAX.patch.js / UPL.patch.js. EPS needs no patch. Applied in memory by src/model.js on every build
// (patchRaw); the original rows are kept under _gamPatch. Forecast minorities sit in the tax line (assumptions.json _taxWhy).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CARBORUNIV patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

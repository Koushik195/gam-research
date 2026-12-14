// GRINDWELL: put Screener's "Net Profit" on the owners' basis (after the 30% minority in the Bhutan subsidiary). The gap is tiny
// (FY26 Rs416.79 cr before minorities, Rs415.66 cr for owners; AR FY26), but the engine infers the share count as Net Profit / EPS,
// so without it FY26 implies 11.11 cr shares against 11.072 cr in issue. Same method as CARBORUNIV.patch.js; FY26 uses the annual
// report's unrounded figure. EPS needs no patch. Applied in memory by src/model.js; originals are kept under _gamPatch.
const FY26_OWNERS = 415.66;
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (owners, after minorities); FY26 from the annual report. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`GRINDWELL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : tab === 'profit-loss' && p === 'Mar 2026' ? FY26_OWNERS : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

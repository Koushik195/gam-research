// EIDPARRY: patchRaw for the engine (src/model.js applies it on every build).
// EID Parry's consolidated accounts carry Coromandel International (55.58% at 30-Sep-2026) as a subsidiary, so
// Screener's consolidated "Net Profit" includes the 44% of Coromandel's profit that belongs to its other
// shareholders (FY26: Net Profit Rs1,380 cr vs profit attributable to EID shareholders Rs570 cr). The engine's
// EPS, P/E and payout must be on the attributable figure, so the Net Profit rows (annual and quarterly) are
// replaced by Screener's "Profit for EPS" schedule (= profit attributable to owners). Same pattern as GODREJIND.
// Note: src/excel.js reads the raw screener.json without this patch (open blocker in tools/WORK-SPLIT.md);
// only Net Profit changes here, and the Excel model takes Net Profit from the patched model, so the workbook ties.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to EID Parry shareholders; Coromandel minorities removed).', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`EIDPARRY.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

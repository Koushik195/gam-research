// AZAD: put Screener's "Net Profit" on the attributable basis (profit after minority interests), as UPL.patch.js does.
// Why: the engine infers shares as Net Profit ÷ EPS. Screener's FY26 Net Profit (₹134 cr, before a small minority share in a
// subsidiary) over EPS ₹20.58 gives 6.51 cr shares; the real count is 6,45,81,743 (AR FY26 EPS note). Screener's own
// "Profit for EPS" schedule (FY26 ₹133 cr = profit attributable to owners) gives 6.46 cr. Minorities are tiny (₹-1 to +1 cr a
// year), so this changes nothing else of substance. The original rows are kept under _gamPatch. Applied by src/model.js.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`AZAD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

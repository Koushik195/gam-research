// THERMAX: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities, while "EPS in Rs" follows profit attributable
// to owners (Screener "Profit for EPS" schedule). The gap is small but not zero: FY25 Rs627 cr vs Rs634 cr owners (the 35%
// outside holder of Thermax Bioenergy Solutions carried none of that subsidiary's losses; AR FY26 note 34), FY24 Rs643 cr
// vs Rs645 cr, Q1FY27 Rs22 cr vs Rs25 cr (FEPL project SPVs with 26-31% captive-consumer holders). The engine infers
// shares as Net Profit / EPS, so without the patch FY25 implies 11.77 cr shares against 11.92 cr in issue. Same method as
// CGPOWER.patch.js / UPL.patch.js. EPS needs no patch. Applied in memory by src/model.js on every build (patchRaw); the
// original rows are kept under _gamPatch.
// Note on the share basis: Screener's EPS divides by all 11.92 cr shares in issue; Thermax's reported EPS (Rs63.95 in FY26,
// AR FY26 note 27) divides by 11.27 cr because 0.65 cr shares (5.46%) sit in employee ESOP and welfare trusts and are
// treated as treasury shares. We keep Screener's basis throughout (history, forecasts and P/E history are consistent);
// broker EPS on the 11.27 cr basis is converted where compared.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`THERMAX patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

// TMPV (Tata Motors Passenger Vehicles): put Screener's "Net Profit" on the attributable basis (after minorities).
// Why: Screener's consolidated "Net Profit" is profit BEFORE minorities (FY26 Rs82,645 cr) while "EPS in Rs" is
// after them (Rs223.74). The engine infers shares as Net Profit / EPS (369.4 cr instead of the real 368.24 cr) and
// forecasts profit with no minority line. Minorities are small (Tata Technologies' public holders own 46.65%;
// FY26 minority share Rs255 cr), but we keep the model on the owners' basis: Net Profit rows are replaced by
// Screener's own "Profit for EPS" schedule (FY26 Rs82,390 cr = AR FY26 profit attributable to shareholders).
// History note (not patched, explained in the report): Screener's FY15-FY24 columns are the old Tata Motors
// (passenger + commercial vehicles); FY25 revenue/EBITDA are the re-presented continuing business (PV + JLR)
// while FY25 profit still includes the demerged CV business as discontinued operations; FY26 profit includes
// the CV business to Sep-2025 and the Rs82,616 cr non-cash demerger gain. Applied in memory by src/model.js on
// every build (patchRaw); idempotent; screener.json itself is never edited.
// Q2FY27 results update: Rs262.40 is the 16-Nov-2026 close from Screener's daily series (api/company/3370/chart,
// days=90, fetched 22-Dec-2026); inserted so a model as of 16-Nov prices on that day (the weekly series has no
// 16-Nov point). Points after an as-of are dropped by src/model.js as usual (APOLLOHOSP.patch.js precedent).
const DAILY = [['2026-11-16', 262.4]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TMPV patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

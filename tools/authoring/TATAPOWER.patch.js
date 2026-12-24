// TATAPOWER: in-memory fix applied by src/model.js on every build (patchRaw); idempotent; screener.json is never edited.
// Attributable profit. Screener's consolidated "Net Profit" row is profit before minorities (FY26 ₹5,118 cr) while the
// owners' profit is ₹3,747 cr: the Odisha discoms (GRIDCO 49%), Tata Power Delhi Distribution (Delhi government 49%),
// Maithon Power (DVC 26%) and Tata Power Renewable Energy (GreenForest, i.e. BlackRock and Mubadala, 11.43%) all have
// outside shareholders, whose share was ₹1,370 cr in FY26. Screener's EPS row is already on the owners' basis (₹11.73
// = ₹3,747 cr ÷ 319.53 cr shares), so the engine's share count (FY26 profit ÷ EPS) is only right once Net Profit is put
// on Screener's "Profit for EPS" basis, for annual and quarterly periods (as NTPC.patch.js and ADANIENSOL.patch.js do).
// In forecasts the tax line carries the minority share (assumptions.json _taxWhy). Shares: 319.53 cr at 30-Sep-2026
// (no issue or buyback since FY26; Jun-2026 shareholding pattern).
// Capex. Screener's cash-flow schedule shows no "Fixed assets purchased" for FY25 and FY26 (the purchases sit inside
// "Other investing items", −₹18,020 cr and −₹16,299 cr). We put the reported purchase of property, plant and equipment
// back (MOSL's consolidated cash flow, 28-Jul-2026: ₹17,273 cr and ₹13,695 cr; its FY23 and FY24 figures equal
// Screener's ₹7,656 cr and ₹13,241 cr exactly) and take the same amounts out of "Other investing items", so cash from
// investing is unchanged; Screener's "Free Cash Flow" row is restated to CFO − capex.
const SHARES_ASOF = 319.53; // crore
const CAPEX = { 'Mar 2025': 17273, 'Mar 2026': 13695 };

// Exact closes for later report dates (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/3371/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so
// the 30-Sep-2026 initiation build is unaffected. 12-Nov-2026 = the Q2FY27 update date.
const EXTRA_CLOSES = [['2026-11-11', 360.0], ['2026-11-12', 357.0]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TATAPOWER patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const inv = S.schedules?.['cash-flow']?.['Cash from Investing Activity'], cf = S.tables['cash-flow'];
  if (inv && cf) {
    keep.original.capex = { ...inv['Fixed assets purchased'] };
    for (const [p, v] of Object.entries(CAPEX)) {
      if (inv['Fixed assets purchased'][p] !== 0) continue; // only fill the gap
      inv['Fixed assets purchased'][p] = -v;
      inv['Other investing items'][p] += v;
      const j = cf.periods.indexOf(p);
      if (j >= 0) cf.rows['Free Cash Flow'][j] = cf.rows['Cash from Operating Activity'][j] - v;
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };

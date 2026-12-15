// Adani Green Energy: Screener's consolidated "Net Profit" is profit before minorities (FY26 ₹1,987 cr vs ₹1,652 cr to
// owners; FY25 ₹2,001 cr vs ₹1,444 cr; TotalEnergies' 50% of three platforms sits in minorities). We put Net Profit on the
// owners' basis (Screener's "Profit for EPS" schedule) for annual and quarterly periods (TTM kept). Screener's EPS is
// already on the owners' basis and FY26 EPS (₹10.03) uses the 164.72 cr shares standing on 30-Sep-2026 (1,64,71,76,155
// after the Jan-2024 warrants converted in FY26; AR FY26), so EPS is left alone; we only check it. Company-reported basic
// EPS (₹9.65 FY26) uses the weighted share count and deducts distributions on the perpetual securities.
// Second fix: AGEL's first financial year ran 15 months (Jan-2015 to Mar-2016). Screener's P&L calls it 'Mar 2016 15m';
// the balance sheet, cash flow, ratios and schedules call it 'Mar 2016'. The engine aligns tables on the P&L periods, so
// the FY16 balance sheet was dropped and Excel's FY16 debt/equity (Model!C135) divided by zero. We align the label, as
// in EICHERMOT.patch.js. Nothing else changes.
// Called by src/model.js (and the Excel export) before the build. In memory only; screener.json is never edited.
const SHARES = 164.7176155; // crore
const OLD16 = 'Mar 2016', NEW16 = 'Mar 2016 15m';

function alignFy16(S) {
  for (const [k, t] of Object.entries(S.tables || {})) if (k !== 'profit-loss' && k !== 'quarters' && Array.isArray(t.periods)) t.periods = t.periods.map(p => (p === OLD16 ? NEW16 : p));
  for (const [sec, o] of Object.entries(S.schedules || {})) {
    if (sec === 'quarters') continue;
    for (const par of Object.values(o || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object' && OLD16 in item) { item[NEW16] = item[OLD16]; delete item[OLD16]; }
  }
}

function patchRaw(S) {
  alignFy16(S); // idempotent
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit → Profit for EPS (owners); EPS unchanged (owners, 164.72 cr shares)', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ADANIGREEN.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], i26 = pl.periods.indexOf('Mar 2026');
  const eps26 = pl.rows['Net Profit'][i26] / SHARES;
  if (Math.abs(eps26 - pl.rows['EPS in Rs'][i26]) > 0.05) throw new Error(`ADANIGREEN.patch: FY26 EPS ${pl.rows['EPS in Rs'][i26]} vs owners' profit ÷ shares ${eps26.toFixed(2)}`);
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };

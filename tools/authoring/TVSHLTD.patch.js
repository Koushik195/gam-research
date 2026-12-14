// TVSHLTD: put Screener's "Net Profit" on the attributable basis, and pin the share count.
// 1) Screener's consolidated "Net Profit" is profit BEFORE minorities (FY26 Rs3,390 cr) while "EPS in Rs" is
//    AFTER them. Half the group's profit belongs to TVS Motor's other shareholders, so the engine's
//    Net Profit / EPS would give ~4.0 cr shares instead of 2.0232104 cr. The row is replaced by Screener's own
//    "Profit for EPS" schedule, as GODREJIND.patch.js and TATACHEM.patch.js do.
// 2) FY26 is set to the filed figures (attributable profit Rs1,695.69 cr, EPS Rs838.12; results filed 21-Jul-2026 and
//    FY26 annual report). Screener shows EPS Rs839.45, which implies 2.0204 cr shares. The share count did not
//    change with the Sep-2026 preference-share issue (preference shares carry no equity claim).
// 3) Dividend payout FY24-FY26 is restated to the dividends actually declared per share (Rs94, Rs93, Rs86; annual reports).
//    Screener's payout row (18%, 24%, 16%) implies Rs71, Rs138 and Rs134.
// Applied in memory by src/model.js on every build; this file never rewrites screener.json.
// Check: node tools/authoring/TVSHLTD.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'TVSHLTD', 'screener.json');
const SHARES = 2.0232104, FY26 = { pat: 1695.69, eps: 838.12 }, DPS = { 'Mar 2024': 94, 'Mar 2025': 93, 'Mar 2026': 86 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (after minorities); FY26 profit and EPS as filed. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TVSHLTD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  keep.original.payout = pl.rows['Dividend Payout %'].slice();
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 10000) / 100; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  const b = pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]; patchRaw(S);
  console.log(`FY26 implied shares: before ${b.toFixed(4)} cr, after ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES} cr)`);
}

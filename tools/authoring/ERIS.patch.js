// ERIS: one correction to Screener's consolidated data, applied in memory by src/model.js on every build.
// NET PROFIT ON THE ATTRIBUTABLE BASIS. Screener's "Net Profit" row is profit BEFORE minority interests (FY26 ₹647.51 cr =
// "profit for the year"), while "EPS in Rs" is AFTER them (₹44.72 on ₹619.52 cr attributable to owners; minorities ₹27.99 cr:
// the 30% outside holders of Swiss Parenterals until 16-Jan-2026 and of Eris M.J. Biopharm; AR FY26 consolidated P&L and
// note 37). The engine infers shares as Net Profit ÷ EPS, which gives 14.48 cr shares instead of the real 13.85 cr (equity
// capital ₹13.85 cr at ₹1 a share, AR FY26 note 11). We replace the annual and quarterly rows with Screener's own "Profit for
// EPS" schedule (profit attributable to owners), as MANKIND.patch.js, CIPLA.patch.js and UPL.patch.js do. FY26: ₹620 cr,
// 13.86 cr shares. Not changed: EPS, sales, EBITDA, the balance sheet; the TTM column (the as-of freeze recomputes it from the
// four quarters released by 30-Sep-2026). forwardMedian / forwardSeries read the unpatched screener.json but use only
// "EPS in Rs", which this patch does not touch. Excel reads the unpatched file; this patch changes no forecast input.
// Originals are kept under _gamPatch. Idempotent. Usage: node tools/authoring/ERIS.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ERIS', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (attributable to owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ERIS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2022', 'Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p);
    console.log(`${p} | Net Profit ${pl.rows['Net Profit'][i]} (was ${S._gamPatch.original['profit-loss'][i]}) | EPS ${pl.rows['EPS in Rs'][i]} | implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} cr (actual 13.6-13.85 cr)`);
  }
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log(`Q1FY27 | Net Profit ${q.rows['Net Profit'][j]} | EPS ${q.rows['EPS in Rs'][j]} | implied shares ${(q.rows['Net Profit'][j] / q.rows['EPS in Rs'][j]).toFixed(3)} cr`);
}

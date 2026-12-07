// LTFOODS: one correction to Screener's consolidated data, applied in memory by src/model.js on every build.
// ATTRIBUTABLE PROFIT. Screener's "Net Profit" row is profit before minorities, while "EPS in Rs" is after them. LT Foods
// had material minorities until recently: SALIC's ~29.9% of Daawat Foods (May-2020 to the Nov-2022 share swap) and an
// investor's 17.5% of Nature Bio Foods (bought out on 31-Dec-2024 for ₹110 cr; AR FY26 note 56(b)). Minority share was
// ₹15 cr (FY20, FY21), ₹17 cr (FY22), ₹20 cr (FY23), ₹4 cr (FY24) and ₹6.46 cr (FY25: profit ₹611.80 cr, owners ₹605.34 cr,
// AR FY26 consolidated P&L). Golden Star (US) was a 51% joint venture, equity-accounted, until LT bought the other 49% on
// 22-May-2025; it has been a 100% subsidiary since. From FY26 every subsidiary is wholly owned, so FY26 Net Profit
// (₹625.38 cr) already equals profit attributable to owners. We replace the annual and quarterly Net Profit rows with
// Screener's own "Profit for EPS" schedule (= profit attributable to owners), as TATACONSUM.patch.js and HINDUNILVR.patch.js
// do, so that history (net profit, ROE, payout) is on the same attributable basis as EPS and our forecasts. FY26 is unchanged;
// the implied share count (FY26 profit / EPS = 34.70 cr) matches the 34.7253 cr shares in issue (AR FY26 note 20) within
// 0.1%. The TTM column is left as it is (not used after the as-of freeze). Not changed: everything else. forwardMedian /
// forwardSeries read the unpatched file but use only "EPS in Rs" and prices. Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/LTFOODS.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LTFOODS', 'screener.json');
const SHARES_ISSUED = 34.7253; // crore, AR FY26 note 20 (₹3,472.53 lakh of ₹1 shares)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows -> Screener "Profit for EPS" (profit attributable to owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LTFOODS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], o = S._gamPatch.original['profit-loss'];
  pl.periods.forEach((p, i) => { if (p !== 'TTM' && +p.slice(-4) >= 2019) console.log(`${p}: Net Profit ${o[i]} -> ${pl.rows['Net Profit'][i]} | EPS ${pl.rows['EPS in Rs'][i]} | implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)}`); });
  const i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} vs issued ${SHARES_ISSUED}`);
}

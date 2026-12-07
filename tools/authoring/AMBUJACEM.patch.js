// Ambuja Cements: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Attributable profit. Ambuja consolidates ACC (50.05%) and, since Apr-2025, Orient Cement (72.66%), so Screener's
//    consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹5,637 cr) while "EPS in Rs" is AFTER them (₹19.13 on
//    ₹4,728 cr). The engine infers shares as Net Profit ÷ EPS, which gives 294.7 cr instead of ~247-248 cr. We replace the
//    row with Screener's own "Profit for EPS" schedule (= profit to owners), as UPL / ULTRACEMCO do.
// 2) Post-Sanghi share count. Sanghi Industries merged into Ambuja effective 12-Mar-2026 (swap 12 Ambuja shares per 100
//    Sanghi shares, record date 6-Apr-2026): 1,29,93,708 new shares were "pending issuance" at Mar-26 (AR FY26, note 68;
//    diluted EPS note) and were allotted in Apr-2026, before our 30-Sep-2026 as-of date. Shares: 2,47,18,23,478 at Mar-26
//    (AR FY26 note 15) + 1,29,93,708 = 2,48,48,17,186. The engine has no share-issue line for industrial companies, so we
//    restate FY26 EPS to a pro forma ₹4,728 cr ÷ 248.48 cr = ₹19.03 (reported ₹19.13, on 247.2 cr weighted shares); every
//    forecast EPS and the target are then on the post-Sanghi count (BHARATFORG.patch.js precedent).
//    The ACC (328 Ambuja per 100 ACC) and Orient (33 per 100) mergers were approved by shareholders on 28-29 Sep 2026 but
//    await the tribunal: no shares issued by 30-Sep-2026, so they are NOT in the count (pro forma shown as sensitivity).
// The screener.json file itself is never edited; originals are kept under _gamPatch.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'AMBUJACEM', 'screener.json');
const SHARES_POST_SANGHI = 248.4817186; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (after minorities); FY26 EPS pro forma on 248.48 cr post-Sanghi shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`AMBUJACEM patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => {
      const key = p.replace(/ 15m$/, '');
      return p === 'TTM' ? row[i] : typeof pfe[key] === 'number' ? pfe[key] : row[i];
    });
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_SANGHI * 100) / 100;
  }
  // 3) Align the 15-month FY23 label (LINDEINDIA.patch.js precedent): the P&L calls it 'Mar 2023 15m', the balance sheet,
  //    cash flow, ratios and schedules call it 'Mar 2023', so the engine dropped FY23 balance-sheet and cash-flow values (and
  //    Excel's FY23 debt/equity divided by zero). Labels only; values unchanged.
  const OLD = 'Mar 2023', NEW = 'Mar 2023 15m';
  for (const [k2, t] of Object.entries(S.tables || {})) if (k2 !== 'profit-loss' && k2 !== 'quarters') t.periods = t.periods.map(p => (p === OLD ? NEW : p));
  for (const [sec, o] of Object.entries(S.schedules || {})) {
    if (sec === 'quarters') continue;
    for (const par of Object.values(o || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object' && OLD in item) { item[NEW] = item[OLD]; delete item[OLD]; }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_SANGHI };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
  console.log(pl.periods.map((p, k) => `${p}: ${pl.rows['Net Profit'][k]}`).join(' | '));
}

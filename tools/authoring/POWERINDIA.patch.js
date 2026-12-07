// POWERINDIA: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Hitachi Energy India (listed Mar-2020 after the demerger from ABB India) moved its year-end from December to March:
// the 2021-22 financial period ran 15 months, 1-Jan-2021 to 31-Mar-2022 (AR 2021-22 cover letter, 25-Jun-2022).
// Screener shows BOTH a "Dec 2021" P&L column (calendar 2021, not a statutory period) and the "Mar 2022 15m" period, which
// overlap by 12 months; its cash flow and ratios repeat the 15-month figures under "Dec 2021" and "Mar 2022"; the balance
// sheet and schedules call the 15-month period "Mar 2022". We drop the overlapping "Dec 2021" column everywhere and label the
// 15-month period "Mar 2022 15m" in every table and schedule (ACC.patch.js / LINDEINDIA.patch.js precedent). History is then
// Dec-19, Dec-20, FY22 (15 months), FY23 ... FY26. Values unchanged. No profit patch: no subsidiaries, so Net Profit = Profit
// for EPS. No share-count patch: 4,45,72,363 shares since the Mar-2025 QIP (FY26 PAT Rs988 cr / EPS Rs221.63 = 4.457 cr).
// The screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERINDIA', 'screener.json');
const DROP = 'Dec 2021', OLD = 'Mar 2022', NEW = 'Mar 2022 15m';

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  for (const [k, t] of Object.entries(S.tables || {})) {
    if (k === 'quarters' || !t.periods) continue;
    const i = t.periods.indexOf(DROP);
    if (i >= 0) { t.periods.splice(i, 1); for (const r of Object.keys(t.rows)) if (Array.isArray(t.rows[r]) && t.rows[r].length > i) t.rows[r].splice(i, 1); }
    t.periods = t.periods.map(p => (p === OLD ? NEW : p));
  }
  for (const [sec, o] of Object.entries(S.schedules || {})) {
    if (sec === 'quarters') continue;
    for (const par of Object.values(o || {})) for (const item of Object.values(par || {})) {
      if (!item || typeof item !== 'object') continue;
      delete item[DROP];
      if (OLD in item) { item[NEW] = item[OLD]; delete item[OLD]; }
    }
  }
  S._gamPatch = { note: 'Overlapping calendar-2021 column dropped; FY22 (15 months, Jan-2021 to Mar-2022) labels aligned. Values unchanged.', fetchedAt: S.fetchedAt };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  for (const k of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(k, S.tables[k].periods.join(' | '));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
  console.log('CF PBT sched', JSON.stringify(S.schedules['cash-flow']['Cash from Operating Activity']['Profit before tax']));
}

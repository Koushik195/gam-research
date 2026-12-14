// JWL: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Neither changes a forecast input.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is before minority interests (FY26 Rs166 cr) while "EPS in Rs" is
//    after them (Rs4.00). Jupiter Electric Mobility (75% owned) makes losses, so minorities ADD to owners' profit (FY26 Rs171 cr). We
//    put the row on Screener's own "Profit for EPS" basis, as UPL / MOTHERSON do. FY26 171 / 4.00 = 42.7 cr shares = the real count.
// 2) FY15-FY20 dropped. Those columns (marked "(S)" by Screener) are the standalone accounts of Commercial Engineers & Body Builders
//    (CEBBCO), the small listed truck-body maker into which the unlisted Jupiter Wagons was merged (appointed date 1-Oct-2019, effective
//    18-May-2022; reverse acquisition, so Jupiter Wagons is the accounting acquirer). They are a different business (FY20 sales Rs126 cr
//    against Rs996 cr in FY21) and their zeros (FY18 operating profit, FY20 net profit) break growth formulas in the Excel model.
// FY21 and FY22 EPS in Screener (Rs5.97, Rs5.55) are on 8.95 cr pre-merger shares; on the 38.74 cr post-merger shares the annual report
// shows Rs1.49 and Rs1.28. We restate the two years here so EPS and share count are on one basis (the house forward P/E from Apr-2021
// uses FY23 EPS onward; only its trough test looks back at these two years, and FY23 passes it on either basis).
const MERGED_EPS = { 'Mar 2021': 1.38, 'Mar 2022': 1.29 }; // owners' profit / 38.74 cr shares (AR FY22 weighted basis: 1.49, 1.28)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY15-FY20 (CEBBCO standalone) dropped; FY21-22 EPS on post-merger shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JWL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'];
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  for (const [p, e] of Object.entries(MERGED_EPS)) { const i = pl.periods.indexOf(p); if (i >= 0) pl.rows['EPS in Rs'][i] = e; }
  const standalone = p => /\(S\)/.test(p);
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const n = T.periods.length, idx = T.periods.map((p, i) => i).filter(i => !standalone(T.periods[i]));
    if (idx.length === n) continue;
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
    T.periods = idx.map(i => T.periods[i]);
  }
  for (const sec of Object.values(S.schedules || {})) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {})) {
    if (item && typeof item === 'object') for (const p of Object.keys(item)) if (standalone(p)) delete item[p];
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

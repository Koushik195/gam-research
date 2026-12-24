// 3M India: put one company on one basis through time. In memory only (src/model.js applies patchRaw on every build).
// Why: the only subsidiary, 3M Electro & Communication India, was merged with effect from 1-Apr-2023 (effective 04-Sep-2024). Only
// FY24 was restated, so Screener's standalone FY18-FY23 leaves the subsidiary out while FY24 onwards includes it (FY23 sales
// 3,733 standalone vs 3,959 consolidated). The merged company equals the old consolidated group (FY24: 4,189 and 583 both ways).
// (1) FY18-FY23 annual columns (P&L, balance sheet, cash flow, ratios) are replaced by Screener's consolidated figures, saved in
//     data/raw/3MINDIA/research/screener-consolidated.json; FY15-FY17 are dropped (no consolidated figures, different scope).
// (2) The quarters before Jun-2024 are replaced the same way where the consolidated file has them (the merger restated them).
// (3) FY26 Net Profit 522 -> 522.32 (AR FY26), so profit / EPS gives 1.1265 cr shares (actual 1,12,65,070) and Excel's four-decimal
//     share count agrees with the report. Forecast inputs (FY26, TTM) are otherwise untouched.
const fs = require('fs');
const path = require('path');
// (4) Q2FY27 results update: Rs28,070 is the 9-Nov-2026 close from Screener's daily series (api/company/13/chart, days=365,
//     fetched 22-Dec-2026); inserted so a model as of 9-Nov prices on that day (the weekly series has 8-Nov, the Muhurat
//     session, then 13-Nov). Points after an as-of are dropped by src/model.js as usual (APOLLOHOSP.patch.js precedent).
const DAILY = [['2026-11-06', 27570], ['2026-11-09', 28070]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const K = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', '3MINDIA', 'research', 'screener-consolidated.json'), 'utf8'));
  const KT = K.tables;
  const keep = { note: 'FY18-FY23 and pre-Jun-2024 quarters on the old consolidated basis (= the merged company); FY15-FY17 dropped.', fetchedAt: S.fetchedAt, replaced: {} };
  const early = p => /^Mar (2018|2019|2020|2021|2022|2023)$/.test(p), drop = p => /^Mar (2015|2016|2017)/.test(p);
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios', 'quarters']) {
    const T = S.tables[tab], Q = KT[tab];
    if (!T || !Q) continue;
    const use = tab === 'quarters' ? p => p !== 'Jun 2024' && Q.periods.includes(p) : early;
    const done = [];
    for (const r of Object.keys(T.rows)) {
      if (!Array.isArray(T.rows[r]) || !Q.rows[r] || /^Raw/.test(r)) continue;
      T.rows[r] = T.rows[r].map((v, i) => { const p = T.periods[i], j = Q.periods.indexOf(p); if (!use(p) || j < 0 || Q.rows[r][j] == null) return v; if (!done.includes(p)) done.push(p); return Q.rows[r][j]; });
    }
    keep.replaced[tab] = done;
    if (tab === 'quarters') continue;
    const ok = T.periods.map(p => !drop(p));
    for (const r of Object.keys(T.rows)) if (Array.isArray(T.rows[r])) T.rows[r] = T.rows[r].filter((_, i) => ok[i]);
    T.periods = T.periods.filter((_, i) => ok[i]);
  }
  // Schedules (cash, receivables, inventories, payables, capex, dividends ...): same periods, same source
  for (const sec of Object.keys(K.schedules || {})) for (const par of Object.keys(K.schedules[sec])) for (const item of Object.keys(K.schedules[sec][par])) {
    const to = S.schedules?.[sec]?.[par]?.[item], from = K.schedules[sec][par][item];
    if (!to) continue;
    for (const p of Object.keys(to)) if ((sec === 'quarters' ? p !== 'Jun 2024' : early(p)) && from[p] != null) to[p] = from[p];
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0 && pl.rows['Net Profit'][j] === 522) pl.rows['Net Profit'][j] = 522.32;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

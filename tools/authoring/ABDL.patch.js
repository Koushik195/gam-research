// ABDL (Allied Blenders and Distillers): three corrections to Screener's consolidated data, applied in memory by
// src/model.js on every build (never edit screener.json by hand: a re-fetch would undo it). Originals are kept under
// _gamPatch. Idempotent.
// (1) STRAY STANDALONE COLUMNS. Screener's annual tables start with "Mar 2017 (S)" and "Mar 2019 (S)" (standalone years,
//     with FY18 missing) before the consolidated series begins at Mar 2020. Kept, they give a false FY20 growth rate, break
//     the FY axis and have no schedules (Screener keys those as "Mar 2017"/"Mar 2019"). We drop them (RADICO/MRF precedent);
//     history starts at FY20.
// (2) NET PROFIT = PROFIT ATTRIBUTABLE TO OWNERS. Since FY26 the 80%-owned luxury subsidiary (ABD Maestro) loses money and
//     its partner bears 20% of the loss: FY26 profit after tax Rs220.1 cr, attributable to owners Rs228.3 cr (AR FY26:
//     Rs22,832.21 lakh; minority share -Rs820.47 lakh), EPS Rs8.16. The engine's share count is Net Profit / EPS, so the
//     reported row would give 26.97 cr shares instead of the real 27.971 cr (27,97,10,151 shares of Rs2; unchanged at
//     30-Sep-2026: no allotment since the IPO, ESOPs first vest in Jan-2027). We replace the annual and quarterly rows with
//     Screener's own "Profit for EPS" schedule (UPL/ACUTAAS precedent) and use the exact AR figure for FY26 (228.32), so the
//     cover's share count and market value are right (228.32 / 8.16 = 27.98 cr).
// (3) DIVIDEND PAYOUT. Screener shows 0% for FY25 and 52% for FY26, i.e. the FY25 dividend one year late. Actual: Rs3.6 a
//     share for FY25 (51.6% of EPS Rs6.97) and Rs5.4 for FY26 (66.2% of EPS Rs8.16) (AR FY26; Q4FY26 presentation).
// Not patched: the Rs45.45 cr earlier-year tax and interest charge in Q4FY26 stays in reported profit (the valuation
// history in ABDL.mult.js uses EPS before it); the "Sep 2026" quarter, balance sheet and shareholding are dropped by the
// engine's as-of freeze, not here.
// Usage: node tools/authoring/ABDL.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ABDL', 'screener.json');
const DROP = /\(S\)$/;
const PAT_OWNERS_FY26 = 228.32; // AR FY26 consolidated statement of profit and loss (Rs22,832.21 lakh)
const PAYOUT = { 'Mar 2025': 51.6, 'Mar 2026': 66.2 };
const SHARES = 27.971; // crore, at 31-Mar-2026 and 30-Sep-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Standalone (S) columns removed; Net Profit = profit attributable to owners (Screener "Profit for EPS"; FY26 from the AR); FY25-26 dividend payout corrected. Originals below.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = Object.fromEntries(Object.keys(T.rows).map(k => [k, Array.isArray(T.rows[k]) ? idx.map(i => T.rows[k][i]) : null]));
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ABDL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], i26 = pl.periods.indexOf('Mar 2026');
  if (i26 < 0) throw new Error('ABDL patch: no Mar 2026 column');
  if (Math.abs(pl.rows['Net Profit'][i26] - PAT_OWNERS_FY26) > 1) throw new Error(`ABDL patch: FY26 Profit for EPS ${pl.rows['Net Profit'][i26]} != AR ${PAT_OWNERS_FY26}`);
  pl.rows['Net Profit'][i26] = PAT_OWNERS_FY26;
  const po = pl.rows['Dividend Payout %'];
  keep.original.payout = po.slice();
  for (const [p, v] of Object.entries(PAYOUT)) { const i = pl.periods.indexOf(p); if (i >= 0) po[i] = v; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, PAT_OWNERS_FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
  console.log('P&L periods', pl.periods.join(', '), '| BS', bs.periods.join(', '));
  for (const p of ['Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p);
    console.log(`${p} | Net Profit ${pl.rows['Net Profit'][i]} (was ${S._gamPatch.original['profit-loss'][S._gamPatch.original['profit-loss'].length - pl.periods.length + i]}) | EPS ${pl.rows['EPS in Rs'][i]} | implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} cr (actual ${SHARES}) | payout ${pl.rows['Dividend Payout %'][i]}%`);
  }
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log('Q1FY27 | Net Profit', q.rows['Net Profit'][j], '(was', S._gamPatch.original.quarters[j] + ') EPS', q.rows['EPS in Rs'][j], 'implied shares', (q.rows['Net Profit'][j] / q.rows['EPS in Rs'][j]).toFixed(2));
}

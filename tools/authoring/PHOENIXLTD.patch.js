// PHOENIXLTD (The Phoenix Mills): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Attributable profit. Phoenix's malls sit in platforms part-owned by CPP Investments and GIC, so Screener's
//    "Net Profit" is before non-controlling interests (FY26 Rs1,557 cr; minorities Rs333 cr) while "EPS in Rs" (Rs34.22) is
//    after them. The engine fixes shares at FY26 profit / EPS and has no minority line: without this patch it would count
//    45.5 cr shares instead of the 35.76 cr in issue (27% too many). Net Profit is put on Screener's own "Profit for EPS"
//    basis (FY26 Rs1,224 cr = the company's "net profit after tax, share of associates and minority interest", Q4FY26
//    presentation p.22), annual and quarterly, as UPL / ULTRACEMCO / NHPC do. TTM is left as fetched.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026,
//    18%, is FY25's Rs294 cr / Rs1,595 cr; FY26's 23% = Rs475 cr / Rs2,032 cr sits under TTM). Re-aligned as NHPC.patch.js
//    does. FY26 payout = DPS Rs2.50 / EPS Rs34.22 = 7%.
// 3. Shareholding columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped: the yearly table carries a
//    "Sep 2026" column filed in October (as-of 30-Sep-2026; EMBDL.patch.js precedent).
// No balance-sheet row is changed (Excel reads the raw file; profit-for-EPS patches have been fine there).
// Shares: 35.76 crore of Rs2 (after the 1:1 bonus of Sep-2024); FY26 profit to owners Rs1,224 cr / EPS Rs34.22 = 35.77 cr.
// Check: node tools/authoring/PHOENIXLTD.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'PHOENIXLTD', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
function trim(T, last) {
  if (!T) return 0;
  const keep = T.periods.map(p => ym(p) <= last), n = keep.filter(k => !k).length;
  if (!n) return 0;
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
  return n;
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PHOENIXLTD.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests); Tax % and payout re-aligned; shareholding trimmed to Jun 2026. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`PHOENIXLTD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('PHOENIXLTD patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  keep.shareholding = { quarterly: trim(S.shareholding?.quarterly, 202606), yearly: trim(S.shareholding?.yearly, 202603) };
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), '| Tax %', pl.rows['Tax %'].slice(-4), '| payout', pl.rows['Dividend Payout %'].slice(-4));
  console.log('Q1FY27 NP', q.rows['Net Profit'][j], 'pre-minority', S._gamPatch.original.quarters[j], '| shareholding', S.shareholding.quarterly.periods.slice(-2), S.shareholding.yearly.periods.slice(-2));
}

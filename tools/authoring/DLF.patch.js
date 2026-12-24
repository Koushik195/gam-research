// DLF: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Share of profit of joint ventures. DLF Cyber City Developers (DCCDL, 66.67%), Atrium Place (67%) and Westpark (51%)
//    are equity-accounted: DLF books only its share of their profit, after tax, BELOW profit before tax (FY26 Rs1,793 cr of
//    the Rs4,415 cr net profit; AR FY26 consolidated statement of profit and loss). Screener keeps it out of "Other Income"
//    and "Profit before tax" (its schedule row "Profit from Associates"), so net profit is larger than PBT and the tax
//    rate comes out meaningless. The engine has no associate/JV line. We add the share to Other Income and to Profit
//    before tax, annual and quarterly, so that every year reads: PBT (including JV share) less tax = net profit.
//    Net Profit, EPS, sales, operating profit and the balance sheet are NOT changed. No minorities (nil in FY26).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's -19% / 34%; FY26's 11% / 45% sits under TTM). Payout is shifted back (FY26 = DPS Rs8 / EPS Rs17.83 = 45%);
//    Tax % is recomputed as (PBT including JV share - net profit) / PBT including JV share, i.e. tax as a share of
//    profit before tax including the JV share (FY26: Rs310 cr / Rs4,725 cr = 6.6%).
// Shares: 247.53 crore (Rs495.06 cr of Rs2 shares; AR FY26); FY26 net profit / EPS gives 247.6, so no share patch.
// Usage: node tools/authoring/DLF.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'DLF', 'screener.json');
const SHARES = 247.5311706; // crore
const r1 = v => Math.round(v * 10) / 10;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'DLF.patch.js: share of JV profit (Screener schedule "Profit from Associates") added to Other Income and Profit before tax; Tax % recomputed; annual Dividend Payout % shifted back one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], R = T.rows, jv = S.schedules?.[tab]?.['Net Profit']?.['Profit from Associates'];
    if (!T || !jv) throw new Error(`DLF patch: no Profit from Associates schedule for ${tab}`);
    keep.original[tab] = { 'Other Income': R['Other Income'].slice(), 'Profit before tax': R['Profit before tax'].slice(), 'Tax %': R['Tax %'].slice() };
    const add = T.periods.map(p => (typeof jv[p] === 'number' ? jv[p] : 0));
    R['Other Income'] = R['Other Income'].map((v, i) => (typeof v === 'number' ? v + add[i] : v));
    R['Profit before tax'] = R['Profit before tax'].map((v, i) => (typeof v === 'number' ? v + add[i] : v));
    R['Tax %'] = T.periods.map((p, i) => { const pbt = R['Profit before tax'][i], np = R['Net Profit'][i]; return typeof pbt === 'number' && pbt > 0 && typeof np === 'number' ? r1((pbt - np) / pbt * 100) : null; });
    const oi = S.schedules[tab]['Other Income']?.['Other income normal'];
    if (oi) { keep.original[tab].oiNormal = { ...oi }; T.periods.forEach((p, i) => { if (typeof oi[p] === 'number') oi[p] += add[i]; }); }
  }
  const pl = S.tables['profit-loss'], po = pl.rows['Dividend Payout %'];
  keep.original.payout = po.slice();
  pl.rows['Dividend Payout %'] = po.map((v, i) => (i < po.length - 1 ? po[i + 1] : null));
  // 3. Exact close for the Q2FY27 results-update date (Screener's stored series is weekly; Monday 19-Oct-2026 close
  //    Rs672.85 from Screener's daily price series, fetched 22-Dec-2026). Only used when no exchange close file exists.
  const px = S.charts?.price?.Price;
  if (Array.isArray(px) && !px.some(([d]) => d === '2026-10-19')) { px.push(['2026-10-19', 672.85]); px.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].slice(i - 4, i + 1).join(' | '), '| Q1FY27', q.rows[k]?.[j]);
  console.log('PBT from lines FY26', pl.rows['Operating Profit'][i] + pl.rows['Other Income'][i] - pl.rows.Interest[i] - pl.rows.Depreciation[i], '| implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2));
}

// REDINGTON (Redington Ltd): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Attributable profit. Screener's "Net Profit" is profit BEFORE non-controlling interests (FY26 Rs1,284 cr; FY25
//    Rs1,821 cr) while "EPS in Rs" is AFTER them (Rs19.06; Rs20.53). The outside holders own 50.6% of Arena (Turkey;
//    Redington Gulf holds 49.40%, AR FY26) and smaller stakes elsewhere. Arena's losses and the FY26 impairment put the
//    minorities' share at -Rs206 cr in FY26 (+Rs216 cr in FY25, their half of the Paynet gain), so the engine's share
//    count (FY26 profit / EPS) would be 67.4 cr instead of the 78.18 cr in issue. Net Profit is put on Screener's own
//    "Profit for EPS" basis (FY26 Rs1,490 cr = AR FY26 profit attributable to shareholders Rs1,490.22 cr), annual and
//    quarterly (UPL / NHPC precedent). TTM is left as fetched (the as-of freeze recomputes it from quarters).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 22% / 33%; FY26's 24% / 31% sits under TTM). Both rows are moved one column to the left
//    (NHPC.patch.js precedent). Checks: FY26 tax Rs412.94 cr / PBT Rs1,697.09 cr = 24.3%; FY26 dividend Rs6.00 / EPS
//    Rs19.06 = 31%; FY25 Rs6.80 / Rs20.53 = 33%; FY24 Rs6.20 / Rs15.59 = 40% (AR FY26).
// 3) Cover market value on the shares in issue: 78,17,74,431 shares of Rs2 (AR FY26; unchanged since FY24).
// Usage: node tools/authoring/REDINGTON.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'REDINGTON', 'screener.json');
const SHARES_ASOF = 78.1774; // crore
// 4) Q2FY27 results update (5-Nov-2026): Rs356.40 is the 5-Nov-2026 close and Rs366.75 the 4-Nov close from Screener's daily
//    series (api/company/2708/chart, days=365, fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day (the
//    weekly series has 30-Oct then 8-Nov). Points after an as-of are dropped by src/model.js (3MINDIA.patch.js precedent).
const DAILY = [['2026-11-04', 366.75], ['2026-11-05', 356.4]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'REDINGTON.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests); Tax % and Dividend Payout % moved one column left; Market Cap on 78.1774 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`REDINGTON patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('REDINGTON patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`REDINGTON patch: no ${k} row`);
    keep.original[k] = r.slice();
    if (r[0] !== '' && r[0] != null) throw new Error(`REDINGTON patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  if (Math.abs(pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j] - SHARES_ASOF) > 0.3) throw new Error(`REDINGTON patch: FY26 profit / EPS = ${(pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2)} cr shares, expected ${SHARES_ASOF}`);
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  console.log('periods  ', pl.periods.join(' | '));
  console.log('NP was   ', S._gamPatch.original['profit-loss'].join(' | '), '\nNP now   ', pl.rows['Net Profit'].join(' | '));
  console.log('Q NP now ', q.periods.map((p, i) => `${p}:${q.rows['Net Profit'][i]}`).join(' '));
  for (const k of ['Tax %', 'Dividend Payout %']) console.log(k, '\n  was', S._gamPatch.original[k].join(' | '), '\n  now', pl.rows[k].join(' | '));
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}

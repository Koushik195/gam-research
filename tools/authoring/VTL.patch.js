// VTL (Vardhman Textiles): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// screener.json is never edited. Originals kept under S._gamPatch.
// 1) Attributable profit. Screener's consolidated "Net Profit" is BEFORE non-controlling interests (FY26 Rs753 cr); the
//    29.26% of Vardhman Acrylics held by outsiders took Rs7.95 cr in FY26 (Q1FY27 results, 30-Jul-2026). Net Profit is put
//    on Screener's own "Profit for EPS" basis (FY26 Rs745 cr = profit to owners Rs745.25 cr), as UPL/WELSPUNLIV do.
// 2) Share count and EPS. Screener divides by all 28.93 cr issued shares (FY26 EPS Rs25.76). The audited consolidated EPS
//    is Rs26.18 (AR FY26 note 41; Rs31.05 in FY25) because 46,61,745 shares (1.61%) are held by the wholly owned
//    subsidiary VTL Investments Ltd (AR FY26 note 16.7) and are treated as the group's own shares on consolidation.
//    Outside shares: 28.9282 - 0.4662 = 28.4620 cr at Mar-2026; + 1,94,000 ESOP shares issued in Q1FY27 (results note 3)
//    = 28.4814 cr on 30-Sep-2026. Every period's EPS is scaled by GROSS / NET (1.0164) to the reported consolidated basis
//    (FY25: 30.54 -> 31.04 vs 31.05 reported; FY22: 53.54 -> 54.42 vs 54.4 in MOFSL's table), and FY26 is set pro forma on
//    the 30-Sep count: Rs745.25 cr / 28.4814 cr = Rs26.17 (reported Rs26.18), so forecast EPS and the target are per
//    outside share (BHARATFORG / WELSPUNLIV precedent).
// 3) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026, 24% / 16%, is FY25's; FY26's 21% / 19% sits under TTM: AR FY26 tax Rs201.93 cr on PBT Rs955.13 cr = 21.1%;
//    dividend Rs5 x 28.93 cr = Rs144.6 cr on Rs745 cr = 19.4%). Re-aligned as NHPC.patch.js / KPRMILL.patch.js do.
// Usage: node tools/authoring/VTL.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const GROSS_MAR26 = 28.92818, HELD_BY_SUB = 0.4661745, ESOP_Q1FY27 = 0.0194;
const SHARES = Math.round((GROSS_MAR26 - HELD_BY_SUB + ESOP_Q1FY27) * 1e4) / 1e4; // 28.4814 cr outside shares at 30-Sep-2026
const SCALE = GROSS_MAR26 / (GROSS_MAR26 - HELD_BY_SUB);
const FY26_PAT_OWNERS = 745.25;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'VTL.patch.js: Net Profit = Screener "Profit for EPS" (after minorities); EPS on shares outside the group (reported consolidated basis); FY26 EPS pro forma on 28.4814 cr shares; Tax % and payout rows re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`VTL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = { np: row.slice(), eps: T.rows['EPS in Rs'].slice() };
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
    T.rows['EPS in Rs'] = T.rows['EPS in Rs'].map(v => (typeof v === 'number' ? Math.round(v * SCALE * 100) / 100 : v));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('VTL patch: no Mar 2026 column');
  const pbt = pl.rows['Profit before tax'], npOrig = keep.original['profit-loss'].np;
  const trueTax = Math.round((1 - npOrig[j] / pbt[j]) * 100);
  if (pl.rows['Tax %'][j] !== trueTax && pl.rows['Tax %'][j + 1] === trueTax) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  pl.rows['Net Profit'][j] = FY26_PAT_OWNERS;
  pl.rows['EPS in Rs'][j] = Math.round(FY26_PAT_OWNERS / SHARES * 10000) / 10000;
  // 4) Market value on shares outside the group: the engine reads the share count as Market Cap / Current Price.
  const top = S.topRatios, num = s => Number(String(s).replace(/[^0-9.\-]/g, ''));
  if (top && top['Market Cap'] && top['Current Price']) {
    keep.original.marketCap = top['Market Cap'];
    top['Market Cap'] = `₹ ${Math.round(SHARES * num(top['Current Price']))} Cr.`;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, SCALE, GROSS_MAR26, HELD_BY_SUB };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'VTL', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('SHARES', SHARES, 'SCALE', SCALE.toFixed(5));
  console.log(pl.periods.slice(-7).join(' | '));
  console.log('NP ', pl.rows['Net Profit'].slice(-7).join(' | '));
  console.log('EPS', pl.rows['EPS in Rs'].slice(-7).join(' | '), 'implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4));
  console.log('Tax %', pl.rows['Tax %'].slice(-7).join(' | '), 'payout', pl.rows['Dividend Payout %'].slice(-7).join(' | '));
  const q = S.tables.quarters; console.log('Q', q.periods.slice(-6).join(' | '), 'NP', q.rows['Net Profit'].slice(-6).join(' | '), 'EPS', q.rows['EPS in Rs'].slice(-6).join(' | '));
}

// LATENTVIEW (Latent View Analytics): in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Net Profit -> Screener's "Profit for EPS" (profit attributable to owners) in the annual and quarterly tables. Decision
//    Point (70% bought 1-Jul-2024, 80% from 2-Jun-2025) has a minority: FY26 profit Rs202.1 cr, of which owners Rs198.1 cr
//    and minorities Rs4.0 cr (AR FY26, consolidated P&L); FY25 Rs173.5 cr / Rs174.2 cr / -Rs0.7 cr. Screener's EPS is on the
//    owners' profit, so the engine's share count (profit / EPS) is only right on that basis: Rs198 cr / Rs9.57 = 20.69 cr.
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the 24% under Mar 2026 is FY25's:
//    Rs55.2 cr on PBT Rs228.7 cr; FY26's 22.6% = Rs59.0 cr on Rs261.2 cr sits under TTM). Moved one column left
//    (NHPC / NEWGEN precedent). No dividend has been paid since listing, so the payout row is zero either way.
// 3) Mar 2013 and Mar 2014 dropped: Screener shows two early years, then nothing until Mar 2019, so the engine would read
//    FY19 growth off FY14 (AETHER precedent for dropping broken early years).
// 4) Cover market value on the shares in issue at the latest count published by the as-of date: 20,69,24,980 shares of Rs1
//    at 31-Mar-2026 (AR FY26 note 10.1; Prabhudas Lilladher shows 206.93 mn on 3-Aug-2026), not Screener's later Market Cap.
// Usage: node tools/authoring/LATENTVIEW.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'LATENTVIEW', 'screener.json');
const SHARES_ASOF = 20.6925; // crore, in issue at 31-Mar-2026
const DROP = /^Mar 201[34]\b/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'LATENTVIEW.patch.js: Net Profit on the owners\' basis (Profit for EPS); Tax % and payout rows moved one column left; Mar 2013-14 dropped; Market Cap on 20.6925 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {}, dropped: [] };
  // 1) owners' profit
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LATENTVIEW patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // 2) tax and payout rows
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('LATENTVIEW patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`LATENTVIEW patch: no ${k} row`);
    keep.original[k] = r.slice();
    if (r[0] !== '' && r[0] != null) throw new Error(`LATENTVIEW patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // 3) drop the two stray early years
  for (const tn of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tn]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${tn}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  // FY19 growth can no longer be read off FY14
  const g = pl.rows['Sales growth']; if (g && pl.periods[0] === 'Mar 2019') g[0] = null;
  // 4) market value on the as-of share count
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price'])).toLocaleString('en-IN')} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Sales growth']) console.log(k, pl.rows[k].join(' | '));
  console.log('Q Net Profit', S.tables.quarters.rows['Net Profit'].join(' | '));
  console.log('dropped', S._gamPatch.dropped.join(', '), '| Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}

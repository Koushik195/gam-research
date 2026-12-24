// PTCIL: drop Screener's pre-FY21 annual columns (in memory; src/model.js applies patchRaw on every build).
// Why: Screener's consolidated annual tables for PTC Industries are broken before FY21. The P&L and cash-flow tables
// carry Mar-2013 to Mar-2017, skip FY18 and FY19 entirely, then show Mar-2020; the balance sheet skips Mar-2018 to
// Mar-2020 altogether (it jumps from Mar-2017 to Mar-2021). Aerolloy Technologies (the titanium subsidiary) was only
// incorporated on 17-Feb-2020, so FY21 is also the first year of the group as it exists today. Mixed gaps break the
// year-on-year formulas in the Excel Model sheet and misalign the P&L with the balance sheet. History now starts in
// FY21 in every table (six full years, FY21-FY26, plus TTM); nothing else changes (forecast base FY26, share count,
// profit and valuation are untouched). Precedents: AETHER, CROMPTON, JUBLINGREA ("drop empty early years entirely").
// screener.json itself is never edited. Idempotent. Usage: node tools/authoring/PTCIL.patch.js (prints the periods).
const DROP = /^Mar 20(0\d|1\d|20)\b/;
// Q2FY27 results update (16-Nov-2026): the QIP allotted 8,54,700 shares at Rs 21,060 on 9-Oct-2026 (Rs 1,800 cr; listed
// 13-Oct-2026), taking the count to 1,58,47,249. For a model as of 9-Oct-2026 or later (assumptions.asOf), FY26 EPS is
// restated pro forma on the post-QIP count (engine shares = FY26 profit / FY26 EPS; it has no share-issue line, as for
// ADANIENSOL.patch.js), the market cap uses the same count, and the post-Jun-2026 shareholding columns are left to the
// engine's own as-of freeze. Builds as of 30-Sep-2026 are unchanged. Also adds the 16-Nov-2026 close (Rs 23,850, Screener
// daily series api/company/1270757/chart days=365, fetched 22-Dec-2026; the weekly series has 13-Nov and 20-Nov).
const ASOF = (() => { try { return JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PTCIL', 'research', 'assumptions.json'), 'utf8')).asOf || ''; } catch { return ''; } })();
const POSTQIP = ASOF >= '2026-10-09', SHARES = POSTQIP ? 1.5847249 : 1.4992549;
const DAILY = [['2026-11-16', 23850]];
function patchRaw(S) {
  const dropped = [];
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  // Share count. The engine sets shares = FY26 net profit / FY26 EPS. Screener rounds consolidated profit to Rs 102 cr,
  // which gives 1.5058 cr shares; the audited figure is Rs 101.56 cr (Rs 10,155.87 lakh, AR FY26 Directors' report and
  // consolidated P&L, published 8-Sep-2026) and 101.56 / 67.74 = 1.4993 cr, the 1,49,92,549 shares outstanding at
  // 31-Mar-2026 (AR FY26 note 19). No share was issued between then and 30-Sep-2026 (the Rs 1,800 cr QIP opened on
  // 6-Oct-2026, after our as-of date, and is deliberately left out).
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0 && pl.rows['Net Profit'][j] === 102) { (S._gamPatch ||= { fetchedAt: S.fetchedAt }).netProfitFY26 = { original: 102, patched: 101.56 }; pl.rows['Net Profit'][j] = 101.56; }
  if (POSTQIP && j >= 0 && pl.rows['EPS in Rs'][j] === 67.74) { (S._gamPatch ||= { fetchedAt: S.fetchedAt }).epsFY26 = { original: 67.74, patched: 'pro forma on 1.5847 cr post-QIP shares' }; pl.rows['EPS in Rs'][j] = Math.round(101.56 / SHARES * 10000) / 10000; }
  // Market cap: the engine scales Screener's live market cap to the as-of close (live mcap ÷ live price × as-of price), so
  // the live share count leaks in. Screener's Dec-2026 market cap includes the 8,54,700 QIP shares allotted in Oct-2026
  // (after our as-of date). Restate the live market cap on the 31-Mar-2026 count (1,49,92,549 shares, AR FY26 note 19), so the
  // as-of market value is 1.4993 cr x ₹22,190 = ~₹33,270 cr.
  const top = S.topRatios || {}, px = Number(String(top['Current Price'] || '').replace(/[^0-9.]/g, ''));
  if (px > 0 && !S._gamMcap) { S._gamMcap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES * px)} Cr.`; }
  // Shareholding: Screener carries an "Oct 2026" column (the pattern filed for the post-as-of QIP allotment). The engine's
  // as-of freeze drops "Sep 2026" but not "Oct 2026", so we drop every quarterly column after Jun-2026 here.
  const sh = S.shareholding?.quarterly;
  if (!POSTQIP && sh && Array.isArray(sh.periods)) {
    const late = p => { const [m, y] = p.split(' '); return +y > 2026 || (+y === 2026 && ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].includes(m)); };
    const keep = sh.periods.map((p, i) => (late(p) ? -1 : i)).filter(i => i >= 0);
    if (keep.length < sh.periods.length) {
      sh.periods.filter(late).forEach(p => dropped.push(`shareholding: ${p}`));
      sh.periods = keep.map(i => sh.periods[i]);
      for (const r of Object.keys(sh.rows)) sh.rows[r] = keep.map(i => sh.rows[r][i]);
    }
  }
  if (dropped.length) S._gamPatch = { ...(S._gamPatch || {}), note: 'Dropped the pre-FY21 annual columns (FY18-FY20 missing or partial on Screener); FY26 net profit unrounded to Rs 101.56 cr (AR FY26).', fetchedAt: S.fetchedAt, dropped };
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PTCIL', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
  console.log(S._gamPatch?.dropped?.length, 'columns dropped');
}

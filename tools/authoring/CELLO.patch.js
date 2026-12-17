// CELLO (Cello World): corrections applied in memory by src/model.js on every build (patchRaw); idempotent. Never edit
// screener.json by hand: a re-fetch would undo it. Originals are kept under _gamPatch.
// (1) POST-SCHEME SHARE COUNT. The Wim Plast composite scheme (NCLT order 14-May-2026, effective 27-May-2026, appointed date
//     1-Apr-2025, record date 9-Jun-2026) gives Wim Plast's minority shareholders 46,53,239 new Cello World shares (55 + 31 per
//     100 WPL shares). The company restated FY25 and FY26 on the pooling method and reports EPS on 22,55,38,273 shares
//     including the 'shares pending issuance' (AR FY26 note 36: FY26 EPS Rs14.70, FY25 Rs16.16). Screener divides by the
//     22,08,85,034 shares in issue at 31-Mar-2026 (FY26 EPS Rs15.01), and the engine infers the forecast share count as FY26
//     profit / EPS, so without this patch every forecast EPS and the target would be ~2.1% too high. We set FY25 and FY26 net
//     profit and EPS to the company's restated figures (Rs364.6 cr / Rs16.16; Rs331.5 cr / Rs14.70): 331.5 / 14.70 = 22.55 cr.
//     The new shares were not yet credited on 10-Aug-2026 (CFO, Q1 call) but were in issue by 30-Sep-2026 (Screener's Sep-2026
//     equity capital Rs113 cr = 22.55 cr x Rs5); either way they rank for earnings from the appointed date.
// (2) ATTRIBUTABLE PROFIT BEFORE THE SCHEME. Until Q3FY26 Wim Plast was a ~55% subsidiary, so Screener's quarterly and FY21-FY24
//     'Net Profit' include minorities; we use Screener's own 'Profit for EPS' for those periods (UPL / DOMS precedent).
// (3) COVER MARKET CAP on the post-scheme 22.5538 cr shares (Screener's live Market Cap / Price gives 22.09 cr).
// Not patched: the 'Sep 2026' quarter, balance sheet and shareholding columns are dropped by the engine's as-of freeze.
// Usage: node tools/authoring/CELLO.patch.js (prints the checks).
const SHARES_ASOF = 22.5538273; // crore: 22,08,85,034 + 46,53,239
const RESTATED = { 'Mar 2025': { pat: 364.6, eps: 16.16 }, 'Mar 2026': { pat: 331.5, eps: 14.70 } }; // q1ppt p.22 / AR FY26
const num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY25-26 net profit and EPS = company restated figures on 22.55 cr post-scheme shares; earlier periods = Profit for EPS; cover Market Cap on 22.5538 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], E = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !E) throw new Error(`CELLO patch: no Profit for EPS schedule for ${tab}`);
    keep.original[tab] = { np: [...T.rows['Net Profit']], eps: [...T.rows['EPS in Rs']] };
    T.rows['Net Profit'] = T.rows['Net Profit'].map((v, i) => {
      const p = T.periods[i];
      if (p === 'TTM') return v;
      if (tab === 'profit-loss' && RESTATED[p]) return RESTATED[p].pat;
      return E[p] != null && Number.isFinite(+E[p]) ? +E[p] : v;
    });
    if (tab === 'profit-loss') T.rows['EPS in Rs'] = T.rows['EPS in Rs'].map((v, i) => (RESTATED[T.periods[i]] ? RESTATED[T.periods[i]].eps : v));
  }
  // (4) Drop the standalone stub years 'Mar 2019 (S)' (empty) and 'Mar 2020 (S)' (the holding company alone, before the group
  //     was consolidated under Cello World in FY21): zero or non-comparable columns put #DIV/0! cells in the Excel Model
  //     sheet (CROMPTON / AETHER precedent). History starts FY21, the first consolidated year.
  keep.droppedPeriods = [];
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab];
    if (!T) continue;
    const drop = T.periods.map((p, i) => (/^Mar 20(19|20) \(S\)/.test(p) ? i : -1)).filter(i => i >= 0);
    if (!drop.length) continue;
    keep.droppedPeriods.push(`${tab}: ${drop.map(i => T.periods[i]).join(', ')}`);
    T.periods = T.periods.filter((_, i) => !drop.includes(i));
    for (const k2 of Object.keys(T.rows)) if (Array.isArray(T.rows[k2])) T.rows[k2] = T.rows[k2].filter((_, i) => !drop.includes(i));
  }
  const top = S.topRatios || {};
  if (num(top['Current Price']) > 0) {
    keep.original.marketCap = top['Market Cap'];
    top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, RESTATED };
if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'CELLO', 'screener.json'), 'utf8'));
  patchRaw(S);
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('annual NP', pl.rows['Net Profit'].join(' | '), '\nannual EPS', pl.rows['EPS in Rs'].join(' | '));
  console.log('quarterly NP', S.tables.quarters.rows['Net Profit'].join(' | '));
  console.log(`FY26 shares = ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr; Market Cap ${S.topRatios['Market Cap']}`);
}

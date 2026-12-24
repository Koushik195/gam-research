// CAMS: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent; screener.json is
// never edited. Originals kept under S._gamPatch.
// 1) Minorities (UPL / TATACHEM precedent): Screener's "Net Profit" is profit for the year including the non-controlling share
//    of the losses in Think Analytics (55% owned) and Fintuple. We use profit attributable to owners, the basis of reported EPS:
//    FY26 Rs476.01 cr (total 472.02; NCI -3.99) and FY25 Rs470.19 cr (total 464.70; NCI -5.50) from AR FY26 consolidated P&L
//    (PDF p.305); FY24 Rs353.64 cr (total 350.98) from the Q4FY25 investor deck consolidated P&L (BSE, May-2025). EPS set to
//    reported basic EPS on the post-split share count (Rs2 face value, 1:5 split effective 5-Dec-2025): FY26 19.23, FY25 19.08
//    (AR FY26), FY24 14.41 (72.06 / 5, Q4FY25 deck). Quarterly rows: Q1FY27 and Q4FY26 owners' profit Rs128.02 / 126.43 cr
//    (Q1FY27 deck p.20).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): the value under
//    Mar 2026 is FY25's (payout 76%), FY26's (65%) sits under TTM. Check: FY26 dividends Rs8.50 interim + Rs4.00 final = Rs12.50
//    a share on EPS Rs19.23 = 65% (AR FY26 directors' report; Q4FY26 call: "retaining 35% of the profits"). Moved one column left.
// 3) Years before FY20 (FY15-FY17 standalone, FY18-FY19) are dropped: the report starts at FY20 (AETHER / HDFCAMC precedent).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CAMS', 'screener.json');
const OWN = { 'Mar 2024': [353.64, 14.41], 'Mar 2025': [470.19, 19.08], 'Mar 2026': [476.01, 19.23] };
const QOWN = { 'Mar 2026': 126.43, 'Jun 2026': 128.02 };
const FIRST = 'Mar 2020';
const base = p => String(p).replace(' (S)', '');
const yr = p => (/^Mar \d{4}/.test(base(p)) ? +base(p).slice(4, 8) : 9999);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CAMS.patch.js: owners\' profit and basic EPS FY24-26, Tax % and Dividend Payout % moved one column left, FY15-FY19 dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  keep.original.periods = pl.periods.slice();
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  // 2) realign Tax % and Dividend Payout %
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('CAMS patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`CAMS patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // 1) owners' profit and EPS
  pl.periods.forEach((p, i) => {
    const o = OWN[base(p)]; if (!o) return;
    const np = pl.rows['Net Profit'][i];
    if (Math.abs(np - o[0]) > 8) throw new Error(`CAMS patch: ${p} net profit ${np} vs owners ${o[0]}: check before building`);
    pl.rows['Net Profit'][i] = o[0]; pl.rows['EPS in Rs'][i] = o[1];
  });
  const q = S.tables.quarters;
  if (q) q.periods.forEach((p, i) => { if (QOWN[p] != null && q.rows['Net Profit']) q.rows['Net Profit'][i] = QOWN[p]; });
  // 3) drop annual years before FY20
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    const keepIdx = T.periods.map(p => yr(p) >= yr(FIRST));
    T.periods = T.periods.filter((_, i) => keepIdx[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keepIdx[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, OWN };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  console.log(Object.keys(S.schedules || {}));
}

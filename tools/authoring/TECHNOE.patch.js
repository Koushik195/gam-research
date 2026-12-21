// Techno Electric & Engineering (TECHNOE): in-memory fixes to Screener's CONSOLIDATED data, applied by src/model.js on every
// build (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Drop FY15-FY17. Today's company is the former Simran Wind Project Limited, into which the old Techno Electric &
//    Engineering Company was merged (NCLT Allahabad order of 20-Jul-2018, appointed date 1-Apr-2017; new shares listed on
//    4-Dec-2018: AR FY19, secretarial audit report). Screener's "Mar 2015 (S)" to "Mar 2017" columns are the wind company alone
//    (sales Rs64-120 cr against Rs1,283 cr in FY18) on its old share capital (Rs166-178 cr), so they are a different business.
//    History starts in FY18 (AETHER / CROMPTON precedent for dropping early columns).
// 2. FY18 EPS. Screener shows Rs2.31 (FY18 profit over the pre-merger share count). The consolidated statement of profit and
//    loss in the FY19 annual report gives basic and diluted EPS of Rs18.25 for FY18 (Rs17.16 for FY19, which Screener has).
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
//    FY25's; FY26's sits under TTM): re-aligned, as NHPC.patch.js / KPIL.patch.js do. Check: FY26 tax = 1 - 474 / 600 = 21%
//    (Screener counts the after-tax profit of discontinued operations in other income); payout = DPS Rs7 / EPS Rs40.75 = 17%.
// Nothing else changes: net profit, EPS (Rs40.75 on 11.63 cr shares, the count after the Jul-2024 QIP) and the balance sheet
// are as fetched. One-off items (gain on the wind sale in FY23, late-payment surcharge in FY25-26) stay in reported history
// and are stripped only in TECHNOE.ctx.js for the multiple.
// Usage: node tools/authoring/TECHNOE.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'TECHNOE', 'screener.json');
const DROP = /^Mar 201[567]\b/;
const EPS_FY18 = 18.25;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'TECHNOE.patch.js: FY15-FY17 (pre-merger wind company) dropped; FY18 EPS from the FY19 annual report; Tax % and payout re-aligned.', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  const TABS = ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios'];
  for (const t of TABS) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of TABS) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) {
    if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  }
  const pl = S.tables['profit-loss'], R = pl.rows;
  const i18 = pl.periods.indexOf('Mar 2018');
  if (i18 < 0) throw new Error('TECHNOE patch: no Mar 2018 column');
  keep.original.eps18 = R['EPS in Rs'][i18];
  R['EPS in Rs'][i18] = EPS_FY18;
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = R[k].slice(); keep.original[k] = r; R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  if (R['Sales growth']) R['Sales growth'][i18] = null;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, EPS_FY18 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('implied shares FY26', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(3), 'cr (11.63 cr in issue)');
  console.log(S._gamPatch.dropped.join('; '));
}

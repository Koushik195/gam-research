// DIACABS (Diamond Power Infrastructure): in-memory fixes applied by src/model.js and src/excel.js on every build (patchRaw).
// screener.json is never edited. Idempotent (keyed on fetchedAt).
//
// 1) Drop the pre-insolvency years. Screener's annual tables hold FY09-FY17 (the old Diamond Power, before CIRP was admitted on
//    24-Aug-2018) and then jump to FY24; FY18-FY23 are missing. The FY09-FY17 company is not the business we value: under the
//    resolution plan (NCLT order 20-Jun-2022; GSEC Ltd + Rakesh Shah took charge on 17-Sep-2022) 99% of the old equity was
//    extinguished, ~Rs2,400 cr of liabilities were settled and the plant restarted in Dec-2022 (AR FY26 note 48). History
//    therefore starts in FY24, the first full year under the new owners. Same mechanism as AETHER.patch.js.
// 2) Tax % realigned. Screener's yearly "Tax %" row arrives one column late (BRIEF 16-Dec; NHPC.patch.js): FY24 -1%, FY25 0%,
//    FY26 2.3% (consolidated tax Rs3.77 cr on PBT Rs161.94 cr, AR FY26 Directors' report, financial summary).
// 3) Post-QIP share count. 7,11,00,000 shares were allotted at Rs227 in the Rs1,613.97 cr QIP on 28-Jul-2026 (before our 30-Sep-2026
//    as-of date): 52.697 cr -> 59.807 cr shares (AR FY26 note 16; Q1FY27 presentation p.33). The engine fixes the share count at
//    FY26 profit / EPS, so FY26 EPS is restated pro forma to Rs158.17 cr / 59.807 cr = Rs2.64 (reported Rs3.00). BHARATFORG precedent.
// 4) Pro forma Mar-2026 balance sheet (the engine's forecast base), for three events known by 30-Sep-2026:
//    a) QIP: +Rs1,613.97 cr equity (Rs7.11 cr capital, the rest reserves) and cash. Issue expenses not disclosed by then (gap).
//    b) Promoter-group inter-corporate deposits of ~Rs400 cr repaid from the QIP ("Rs400 crores unsecured loan from the promoter,
//       which has been paid back post-QIP", Q1FY27 call 14-Aug-2026): borrowings and cash -Rs400 cr.
//    c) The 0.001% unsecured redeemable bonds issued under the resolution plan (face Rs1,899.27 cr, repayable after 30 years, held by
//       Gomax Aviation, a promoter-group company) are carried as a present value of Rs45.57 cr PLUS a "deferred liability" of
//       Rs1,853.70 cr (AR FY26 note 19). We keep the present value as debt and move the deferred liability out of borrowings into
//       net worth, so that net debt, EV/EBITDA and the DCF see the economic claim, not the face value due in ~2052. This is a GAM
//       Research view, not the company's accounting; the report shows the face-value case as a sensitivity.
//    d) Prior-period depreciation: Q1FY27 results recognise a short provision of depreciation of Rs370.08 cr for the pre-takeover
//       asset block (results summary, 13-Aug-2026); it did not pass through Q1FY27 profit. Net block and reserves -Rs370.08 cr.
//    Profit and EPS history are untouched; only the Mar-2026 balance-sheet column (and its schedules) change. The report labels the
//    column "Mar-26 pro forma" wherever it is shown and quotes reported balance-sheet figures from company.json.
// 5) Price history from relisting (22-Sep-2023). Screener's price chart runs from 2005, through the old equity that the resolution
//    plan extinguished (99%) and the capital reduction; 5- and 10-year returns over that break are meaningless. The cover's performance
//    block and price chart therefore start at the first close after relisting (DIACABS.ctx.js uses the same start).
const SH_PRE = 52.6971, SH_QIP = 7.11, SHARES = SH_PRE + SH_QIP; // crore
const QIP = 1613.97, ICD_REPAID = 400, BOND_DEFERRED = 1853.70, PRIOR_DEP = 370.08, PAT26 = 158.17;
const DROP = /^Mar 20(0\d|1\d)\b/, RELIST = '2023-09-22';

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'History from FY24; Tax % realigned; FY26 EPS pro forma on 59.807 cr post-QIP shares; Mar-26 balance sheet pro forma (QIP, ICD repayment, bond deferred liability, prior-period depreciation).', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  const T = S.tables;
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const X = T?.[t]; if (!X || !Array.isArray(X.periods)) continue;
    const idx = X.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    X.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    X.periods = idx.map(i => X.periods[i]);
    for (const k of Object.keys(X.rows)) if (Array.isArray(X.rows[k])) X.rows[k] = idx.map(i => X.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = T['profit-loss'], P = p => pl.periods.indexOf(p);
  // 2) Tax %
  const tax = pl.rows['Tax %']; keep.original.tax = tax.slice();
  [['Mar 2024', -1], ['Mar 2025', 0], ['Mar 2026', 2.3]].forEach(([p, v]) => { if (P(p) >= 0) tax[P(p)] = v; });
  // 3) FY26 EPS pro forma
  const j = P('Mar 2026'); keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = PAT26; pl.rows['EPS in Rs'][j] = Math.round(PAT26 / SHARES * 10000) / 10000; // 4 decimals so implied shares = 59.807 cr
  // 4) Mar-26 balance sheet pro forma
  const bs = T['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows, add = (row, v) => { R[row][k] = Math.round((R[row][k] + v) * 100) / 100; };
  keep.original.bs = Object.fromEntries(Object.keys(R).map(r => [r, R[r][k]]));
  const cashIn = QIP - ICD_REPAID;
  add('Equity Capital', SH_QIP); add('Reserves', QIP - SH_QIP + BOND_DEFERRED - PRIOR_DEP);
  add('Borrowings', -(ICD_REPAID + BOND_DEFERRED));
  add('Fixed Assets', -PRIOR_DEP); add('Other Assets', cashIn);
  add('Total Liabilities', cashIn - PRIOR_DEP); add('Total Assets', cashIn - PRIOR_DEP);
  const sch = S.schedules['balance-sheet'];
  sch['Other Assets']['Cash Equivalents']['Mar 2026'] += cashIn;
  sch.Borrowings['Long term Borrowings']['Mar 2026'] -= ICD_REPAID + BOND_DEFERRED;
  sch['Fixed Assets']['Accumulated Depreciation']['Mar 2026'] += PRIOR_DEP;
  // 5) Price history from relisting
  for (const [key, arr] of Object.entries(S.charts?.price || {})) if (Array.isArray(arr)) S.charts.price[key] = arr.filter(x => !Array.isArray(x) || x[0] >= RELIST);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, SH_PRE, SH_QIP, QIP, ICD_REPAID, BOND_DEFERRED, PRIOR_DEP };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'DIACABS', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet']) console.log(t, S.tables[t].periods.join(', '));
  const bs = S.tables['balance-sheet']; console.log(Object.fromEntries(Object.entries(bs.rows).map(([r, v]) => [r, v.slice(-2)])));
  console.log('eps', S.tables['profit-loss'].rows['EPS in Rs'], 'tax', S.tables['profit-loss'].rows['Tax %']);
}

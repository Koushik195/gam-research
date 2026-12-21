// IREDA: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Missing years. Screener's consolidated page has no FY22 or FY23 columns (it jumps from Mar 2021 to Mar 2024),
//    so growth rates and averages across FY21-FY24 would be wrong. IREDA had no subsidiary until IREDA Global Green
//    Energy Finance IFSC Ltd was incorporated on 7-May-2024 (AR FY26, directors' report §9), so the standalone
//    statements ARE the group's statements for FY22 and FY23. We insert those two columns (P&L, balance sheet, cash
//    flow, ratios and the line-item schedules) from Screener's standalone fetch, kept at
//    data/raw/IREDA/research/screener-standalone.json (fetched 21-Dec-2026). FY24 onward stay consolidated (the
//    subsidiary's FY26 PAT was Rs0.67 cr and net worth Rs30 cr: immaterial).
// 2. Screener's yearly "Tax %" arrives one column late (FY24 shows 39%, which is FY21's). Recomputed for every year as
//    (PBT - net profit) / PBT. "Dividend Payout %" likewise: set from company data. IREDA paid no dividend for FY20-FY25
//    (AR FY26: "first-ever dividend post-listing") and Rs1.35 a share for FY26 (interim Rs0.60 + final Rs0.75) =
//    Rs379.25 cr = 20.24% of PAT (AR FY26 directors' report §8).
// 3. Screener's quarterly "Gross NPA %" / "Net NPA %" rows do not match the company's figures (e.g. Sep-2025 3.13% vs
//    3.97% reported). Replaced with the company's reported ratios (quarterly presentations); quarters we could not
//    source are blanked. NOTE: the Excel Quarterly sheet reads the unpatched screener.json (engine limit), see report.
// Net profit is attributable (wholly-owned subsidiary; no minorities). Shares: 280.92 cr at 30-Sep-2026 (Rs2,809.23 cr
// of Rs10 shares after the Jun-2025 QIP of 12.15 cr shares; no issue since), = FY26 profit / Screener EPS.
const fs = require('fs');
const path = require('path');
const SA = path.join(__dirname, '..', '..', 'data', 'raw', 'IREDA', 'research', 'screener-standalone.json');
const ADD = ['Mar 2022', 'Mar 2023'];
const PAYOUT = { 'Mar 2020': 0, 'Mar 2021': 0, 'Mar 2022': 0, 'Mar 2023': 0, 'Mar 2024': 0, 'Mar 2025': 0, 'Mar 2026': 20.24 };
const QNPA = { // company-reported gross / net NPA (%), quarterly presentations
  'Mar 2024': [2.36, 0.99], 'Sep 2024': [2.19, 1.04], 'Dec 2024': [2.68, 1.50], 'Mar 2025': [2.45, 1.35], 'Jun 2025': [4.13, 2.06],
  'Sep 2025': [3.97, 1.97], 'Dec 2025': [3.75, 1.68], 'Mar 2026': [3.49, 1.29], 'Jun 2026': [3.76, 1.23],
};
const ym = p => { const m = /([A-Z][a-z]{2}) (\d{4})/.exec(p); return m ? +m[2] * 100 + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(m[1]) : 999999; };

function insertCols(T, TS, keep, tab) {
  for (const p of ADD) {
    if (T.periods.includes(p)) continue;
    const j = TS.periods.indexOf(p);
    if (j < 0) throw new Error(`IREDA patch: standalone ${tab} has no ${p}`);
    let at = T.periods.findIndex(x => x !== 'TTM' && ym(x) > ym(p));
    if (at < 0) at = T.periods.filter(x => x !== 'TTM').length;
    T.periods.splice(at, 0, p);
    for (const [k, row] of Object.entries(T.rows)) row.splice(at, 0, TS.rows[k] ? TS.rows[k][j] ?? null : null);
    keep.inserted.push(`${tab} ${p}`);
  }
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const X = JSON.parse(fs.readFileSync(SA, 'utf8'));
  const keep = { note: 'IREDA.patch.js: FY22-FY23 from the standalone fetch; Tax % recomputed; payout from company; quarterly NPA from company.', fetchedAt: S.fetchedAt, inserted: [], original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) insertCols(S.tables[tab], X.tables[tab], keep, tab);
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow']) {
    for (const [par, items] of Object.entries(S.schedules?.[sec] || {})) for (const [item, obj] of Object.entries(items || {})) {
      const src = X.schedules?.[sec]?.[par]?.[item];
      if (obj && typeof obj === 'object' && src) for (const p of ADD) if (obj[p] == null && src[p] != null) obj[p] = src[p];
    }
  }
  const pl = S.tables['profit-loss'], R = pl.rows;
  keep.original.tax = R['Tax %'].slice(); keep.original.payout = R['Dividend Payout %'].slice();
  R['Tax %'] = pl.periods.map((p, i) => (R['Profit before tax'][i] > 0 && R['Net Profit'][i] != null ? Math.round((R['Profit before tax'][i] - R['Net Profit'][i]) / R['Profit before tax'][i] * 100) : null));
  R['Dividend Payout %'] = pl.periods.map((p, i) => (p in PAYOUT ? PAYOUT[p] : p === 'TTM' ? R['Dividend Payout %'][i] : null));
  const q = S.tables.quarters;
  keep.original.qGnpa = q.rows['Gross NPA %'].slice(); keep.original.qNnpa = q.rows['Net NPA %'].slice();
  q.rows['Gross NPA %'] = q.periods.map(p => { const k = p.replace(/ \(S\)$/, ''); return QNPA[k] ? QNPA[k][0] : null; });
  q.rows['Net NPA %'] = q.periods.map(p => { const k = p.replace(/ \(S\)$/, ''); return QNPA[k] ? QNPA[k][1] : null; });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'IREDA', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
  console.log('P&L periods:', pl.periods.join(', '));
  for (const k of ['Revenue', 'Interest', 'Expenses', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' '));
  console.log('BS periods:', bs.periods.join(', '));
  for (const k of ['Equity Capital', 'Reserves', 'Borrowing', 'Total Assets']) console.log(k.padEnd(18), bs.rows[k].join(' '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('Implied FY26 shares (cr):', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2), 'vs 280.92 in issue');
}

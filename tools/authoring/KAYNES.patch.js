// KAYNES (Kaynes Technology India): data corrections applied in memory by src/model.js on every build (patchRaw); idempotent.
// Quarters as they were reported by 30-Sep-2026. Kaynes restated its FY26 and Q1FY27 accounts in its Q2FY27 filing (after
// our as-of date), and Screener has replaced two quarterly columns with those restated figures: Sep 2025 (Q2FY26: Rs912 cr
// revenue and Rs116 cr profit vs Rs906 cr and Rs121 cr reported) and Jun 2026 (Q1FY27: Rs45 cr profit and EPS Rs7.62 vs
// Rs56.4 cr and Rs8.42 reported). That is look-ahead data, so we put back the numbers known on 30-Sep-2026:
//   - Q2FY26 from the consolidated results for the quarter and nine months to 31-Dec-2025 (filed 5-Feb-2026), column
//     "30th September 2025": revenue Rs9,062.18 mn, other income Rs430.72 mn, materials Rs6,414.79 mn less inventory change
//     Rs401.84 mn, employees Rs772.60 mn, finance cost Rs227.69 mn, depreciation Rs166.33 mn, other expenses Rs796.56 mn,
//     PBT Rs1,516.77 mn, tax Rs302.64 mn, PAT Rs1,214.13 mn, basic EPS Rs18.56.
//   - Q1FY27 from the consolidated results for the quarter to 30-Jun-2026 (board meeting 7-Aug-2026): revenue Rs9,460.17 mn,
//     other income Rs144.31 mn, materials Rs6,689.91 mn less inventory change Rs485.29 mn, employees Rs851.07 mn, finance
//     cost Rs371.36 mn, depreciation Rs369.88 mn, other expenses Rs928.79 mn, PBT Rs878.76 mn, tax Rs314.50 mn, PAT
//     Rs564.26 mn, basic EPS Rs8.42 (company-wide; Gridcrest and the other subsidiaries with profit are 100% owned).
// The annual FY26 column on Screener is still the audited FY26 as published in May-2026 (revenue Rs3,626 cr, PAT Rs364 cr,
// EPS Rs54.28 on Screener's basis; basic EPS Rs54.85), so no annual patch is needed. Minorities are tiny (Sensonic 61%,
// Cryo and Aerocaliph 76%): FY26 Profit for EPS equals Net Profit on Screener. Shares: 6,70,34,654 at Jun-2026 (BSE
// shareholding pattern), unchanged since the Jun-2025 QIP; implied FY26 shares 364 / 54.28 = 6.706 cr: no share patch.
// Usage (check only): node tools/authoring/KAYNES.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'KAYNES', 'screener.json');

const AS_REPORTED = {
  'Sep 2025': { Sales: 906, 'YoY Sales growth': 58, Expenses: 758, 'Operating Profit': 148, 'OPM %': 16, 'Other Income': 43, Interest: 23, Depreciation: 17, 'Profit before tax': 152, 'Tax %': 20, 'Net Profit': 121, 'EPS in Rs': 18.56 },
  'Jun 2026': { Sales: 946, 'YoY Sales growth': 40, Expenses: 798, 'Operating Profit': 148, 'OPM %': 16, 'Other Income': 14, Interest: 37, Depreciation: 37, 'Profit before tax': 88, 'Tax %': 36, 'Net Profit': 56, 'EPS in Rs': 8.42 },
};
const QSCHED = { 'Sep 2025': { 'Minority share': 0, 'Exceptional items AT': 0, 'Profit excl Excep': 121, 'Profit for PE': 121, 'Profit for EPS': 121 },
  'Jun 2026': { 'Minority share': 0, 'Exceptional items AT': 0, 'Profit excl Excep': 56, 'Profit for PE': 56, 'Profit for EPS': 56 } };
const MARGINS = { '2025-09-30': { 'Quarter Sales': 906.2, OPM: 16.33, NPM: 13.4 }, '2026-06-30': { 'Quarter Sales': 946.0, OPM: 15.6, NPM: 5.96 } };

// Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/1275358/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-16', 2980]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

// Team A, 23-Dec-2026: the restated quarters were filed with the Q2FY27 results (board 14-Nov-2026), so a build dated on or
// after that (the results update) keeps Screener's restated figures; only earlier builds (the 30-Sep initiation) put back
// the numbers as reported.
const RESTATED_FROM = '2026-11-14';
function buildAsOf() { try { return JSON.parse(fs.readFileSync(path.join(path.dirname(F), 'research', 'assumptions.json'), 'utf8')).asOf || ''; } catch { return ''; } }

function patchRaw(S) {
  addCloses(S);
  if (buildAsOf() >= RESTATED_FROM) return S;
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Quarters Sep-2025 and Jun-2026 as reported by 30-Sep-2026 (Screener shows the restated figures from the Q2FY27 filing). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const q = S.tables.quarters;
  for (const [p, vals] of Object.entries(AS_REPORTED)) {
    const j = q.periods.indexOf(p); if (j < 0) continue;
    keep.original[`q.${p}`] = {};
    for (const [kk, v] of Object.entries(vals)) if (q.rows[kk]) { keep.original[`q.${p}`][kk] = q.rows[kk][j]; q.rows[kk][j] = v; }
  }
  for (const [p, vals] of Object.entries(QSCHED)) for (const items of Object.values(S.schedules?.quarters || {}))
    for (const [it, obj] of Object.entries(items || {})) if (obj && typeof obj === 'object' && it in vals && p in obj) obj[p] = vals[it];
  for (const [d, vals] of Object.entries(MARGINS)) for (const [kk, v] of Object.entries(vals)) {
    const s = S.charts?.margins?.[kk]; const pt = s && s.find(x => x[0] === d); if (pt) pt[1] = v;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, AS_REPORTED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const q = S.tables.quarters; console.log(q.periods.join(' | '));
  for (const r of ['Sales', 'Operating Profit', 'Net Profit', 'EPS in Rs']) console.log(r, q.rows[r].join(' | '));
  console.log(JSON.stringify(S._gamPatch.original));
}

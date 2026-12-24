// JYOTHYLAB: in-memory fix to Screener's STANDALONE data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
//
// BASIS. data/raw/JYOTHYLAB/screener.json must be the standalone fetch (node src/fetch-screener.js JYOTHYLAB --standalone).
// Screener's consolidated page stops at Mar-2025 (TTM EPS frozen at the Aug-2025 value, the problem PLAYBOOK 7c notes):
// Jyothy Labs sold its last subsidiary (75% of Jyothy Kallol Bangladesh, approved 25-Mar-2025) and has reported standalone
// accounts only since Q1FY26 (AR FY26: "no subsidiaries, associate companies / joint ventures" at 31-Mar-2026). The
// standalone page is current: FY26, the Jun-2026 quarter (reported 12-Aug-2026) and a live TTM EPS series. The patch
// throws if a consolidated file is put back.
//
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the value under Mar 2026 is FY25's
//    24% / 35%; FY26's 26% / 39% sits under TTM). Re-aligned (NHPC.patch.js practice). Check: FY26 tax Rs118.00 cr on PBT
//    Rs451.19 cr = 26.2%; dividend Rs3.50 on EPS Rs9.07 = 38.6% (AR FY26).
// No other change: standalone has no minorities (shares = FY26 profit Rs333.19 cr / EPS Rs9.07 = 36.72 cr = shares in
// issue), and no quarter published by 30-Sep-2026 was restated in the fetch (Jun-2026 quarter: revenue Rs773 cr, EBITDA
// Rs65 cr, PAT Rs48 cr, EPS Rs1.30 = the 12-Aug-2026 results). The Sep-2026 quarter and half-year balance sheet in the
// file are cut by the engine's as-of rule.
// Usage: node tools/authoring/JYOTHYLAB.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JYOTHYLAB', 'screener.json');

// Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/1667/chart/?q=Price-Volume&days=180), fetched 22-Dec-2026. src/model.js drops points after the as-of date,
// so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-05', 199.22]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (S.basis !== 'standalone' || j < 0) throw new Error('JYOTHYLAB patch: screener.json must be the standalone fetch with a Mar 2026 column (run: node src/fetch-screener.js JYOTHYLAB --standalone)');
  const keep = { note: 'JYOTHYLAB.patch.js: annual Tax % and Dividend Payout % re-aligned one column earlier. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const late = Math.abs(pl.rows['Tax %'][j] - 26) > 1; // FY26 is 26.2%; a correct fetch already shows 26
  if (late) for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (Math.abs(pl.rows['Tax %'][j] - 26) > 1 || Math.abs(pl.rows['Dividend Payout %'][j] - 39) > 1) throw new Error('JYOTHYLAB patch: FY26 tax / payout not 26% / 39% after re-alignment');
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k].join(' | '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('implied shares (cr):', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2));
}

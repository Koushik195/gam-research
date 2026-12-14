// AFFLE (Affle 3i): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// Net Profit needs no fix: Screener's consolidated Net Profit is the profit attributable to shareholders (minority share
// Rs-1 cr in FY22-23, nil since FY24; AR FY26: no non-controlling interest), and FY26 Net Profit / EPS (Rs455 cr /
// Rs32.31) gives 14.08 cr weighted shares.
// Cover market value on the shares in issue at the as-of date. Screener's 25-Nov-2026 Market Cap / Current Price
// (Rs23,389 cr / Rs1,625 = 14.39 cr) is a later fact: it includes the 12,77,155 warrant-conversion shares of Oct-2026.
// We use 14.0914 cr: 140,796,384 shares at 30-Jun-2026 (Q1FY27 presentation) + 34,964 shares allotted to Affle Holdings
// on warrant conversion on 14-Aug-2026 (NSE filing) = 140,914,348. The 7,365,036 warrants still outstanding at
// 30-Sep-2026 are not counted (shown as a dilution sensitivity in the report).
// Standalone shell years dropped: Screener's "Mar 2015 (S)" to "Mar 2017 (S)" columns are standalone (pre-IPO, sales Rs39-72 cr,
// PBT Rs1-5 cr); FY17's ~zero PBT leaves #DIV/0! cells in the Excel Model sheet (other income as % of PBT, first E110).
// History now starts in FY18, the first consolidated year; the report's charts already started there. Precedent: AETHER.
// Usage: node tools/authoring/AFFLE.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'AFFLE', 'screener.json');
const SHARES_ASOF = 14.0914; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'AFFLE.patch.js: Market Cap set to 14.0914 cr shares (30-Jun-2026 count + 34,964 warrant-conversion shares of 14-Aug-2026) x Current Price. Off-cycle shareholding columns (Oct 2026) dropped. Standalone FY15-FY17 columns dropped. Net Profit unchanged (no minorities). Original below.', fetchedAt: S.fetchedAt };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  // Screener adds an off-cycle 'Oct 2026' shareholding column (filed after the Oct-2026 warrant conversion). The engine's
  // as-of freeze only knows quarter-end months, so it would keep it: drop off-cycle columns here (a later fact).
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ && Array.isArray(SQ.periods)) {
    const ok = SQ.periods.map(p => /^(Mar|Jun|Sep|Dec) /.test(p));
    if (ok.includes(false)) {
      keep.droppedShareholding = SQ.periods.filter((_, i) => !ok[i]);
      for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]);
      SQ.periods = SQ.periods.filter((_, i) => ok[i]);
    }
  }
  const DROP = /\(S\)$/; keep.droppedPeriods = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables && S.tables[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((q, i) => (DROP.test(q.trim()) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(q => DROP.test(q.trim()) && keep.droppedPeriods.push(t + ': ' + q));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values((S.schedules || {})[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const q of Object.keys(item)) if (DROP.test(q.trim())) delete item[q];
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied weighted shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(in issue 14.0914 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}

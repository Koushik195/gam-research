// AFCONS (Afcons Infrastructure): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build.
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Drop the FY15-FY19 columns. Screener marks them "Mar 2015 (S)" ... "Mar 2019 (S)": they are STANDALONE years shown ahead of
//    the consolidated series, which starts in FY20 (the group has large joint operations and overseas subsidiaries, so the two
//    bases differ: FY19 standalone revenue Rs7,732 cr against FY20 consolidated Rs9,934 cr), and their cash-flow rows are empty.
//    The "(S)" suffix also stops the engine matching the columns to the schedules (TIMKEN / ATHERENERG notes in WORK-SPLIT).
//    History now starts in FY20 on one basis; the forecast base (FY26), share count and valuation are untouched.
//    Precedents for dropping early columns: AETHER, CROMPTON, JUBLINGREA.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
//    FY25's; FY26's sits under TTM): re-aligned, as NHPC.patch.js and KEC.patch.js do. Check: FY26 tax Rs136.05 cr on PBT of
//    Rs386.79 cr = 35% (AR FY26); FY26 dividend Rs2.00 a share on EPS of Rs6.82-6.84 = 29%; FY25 Rs2.50 on Rs13.24 = 19%.
// Not patched (checked): no minorities to speak of (non-controlling interest Rs1 cr); shares 36.78 crore of Rs10 since the
// Nov-2024 IPO (FY26 profit / EPS = 36.7 cr), unchanged to 30-Sep-2026; quarterly rows are as reported (Q1FY27 revenue
// Rs2,671 cr, PAT Rs30 cr, EPS Rs0.82-0.83 in the 07-Aug-2026 presentation). Screener's Interest row is the statutory finance
// cost (it includes bank guarantee commission and interest on client advances), so Operating Profit is before those charges
// and before other income; the company's own "EBITDA" adds other income and deducts the bank charges (explained in the report).
// Usage: node tools/authoring/AFCONS.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AFCONS', 'screener.json');
const DROP = /^Mar 201[5-9] \(S\)$/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'AFCONS.patch.js: FY15-FY19 standalone "(S)" columns dropped; Tax % and Dividend Payout % re-aligned. Originals below.', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  const early = /^Mar 201[5-9]( \(S\))?$/;
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (early.test(p)) delete item[p];
  const R = S.tables['profit-loss'].rows;
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = R[k].slice(); keep.original[k] = r; R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  for (const t of ['balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
}

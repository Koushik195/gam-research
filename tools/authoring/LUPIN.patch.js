// LUPIN: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs5,355 cr = company "profit for the
// year" Rs5,355.5 cr) while "EPS in Rs" is AFTER minorities (Rs116.65 on Rs5,332.8 cr attributable to owners;
// minorities, mainly the 43.7% outside shareholders of Multicare Philippines, took Rs22.6 cr). The engine infers shares as
// Net Profit / EPS, which gives 45.91 cr shares instead of the real ~45.7 cr (equity capital Rs91.44 cr at Rs2 a share,
// AR FY26 balance sheet; 457.2 mn shares per the Jun-2026 shareholding filing): a 0.4% gap in FY26 and up to 1.7% in FY15.
// We replace the row with Screener's own "Profit for EPS" schedule (= profit attributable to owners), as CIPLA.patch.js
// and UPL.patch.js do. The original row is kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/LUPIN.patch.js  (prints the check; src/model.js applies patchRaw in memory)
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'LUPIN', 'screener.json');

// In-memory version, applied by src/model.js on every build so a fresh Screener fetch cannot undo it.
// Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/1924/chart/?q=Price&days=90&consolidated=true), fetched 22-Dec-2026: 5-Nov-2026 close Rs1,988.0.
// src/model.js drops points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-05', 1988.0]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LUPIN patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2015', 'Mar 2021', 'Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p);
    console.log(`${p} | Net Profit ${pl.rows['Net Profit'][i]} (was ${S._gamPatch.original['profit-loss'][i]}) | EPS ${pl.rows['EPS in Rs'][i]} | implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)} cr (actual ~45.2-45.7 cr)`);
  }
}

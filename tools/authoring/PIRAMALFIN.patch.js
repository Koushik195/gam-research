// PIRAMALFIN: keep only the history that belongs to today's shareholders.
// Why: Screener's PIRAMALFIN page (company id 799) is the legal entity that absorbed everything: it started as
// Dewan Housing Finance (DHFL), became Piramal Capital & Housing Finance (PCHFL) after the Sep-2021 insolvency
// acquisition, was renamed Piramal Finance in 2025 and then absorbed its listed parent Piramal Enterprises (PEL)
// on 16-Sep-2025 (1 PFL share per PEL share; listed 7-Nov-2025). So on Screener:
//  - FY15-FY21 annual columns are DHFL; FY22-FY24 are PCHFL, the unlisted subsidiary (equity capital ₹21,365-23,365 cr,
//    EPS ₹0.25 / −₹0.85). Only FY25 (restated comparatives) and FY26 are on the merged, PEL-shareholder basis
//    (net worth ₹27,096 cr / ₹28,148 cr; PAT ₹485 cr / ₹1,506 cr, matching Motilal Oswal's PEL history).
//  - FY25 EPS (₹0.19) is still on PCHFL's ~2,550 cr share basis; the merged company had ~22.6 cr shares.
//  - Quarters before Sep-2024 are PCHFL; Sep-2024 to Jun-2025 profit is on the merged basis but EPS on PCHFL shares.
//  - The price, P/E and P/B charts before 7-Nov-2025 are DHFL's old listing (delisted 2021), not PEL.
// Fix (in memory only; src/model.js applies patchRaw on every build and Excel follows the model's history columns;
// screener.json is never edited): drop FY15-FY24 annual columns (precedents AETHER, CROMPTON, JUBLINGREA); put FY25
// EPS on the merged share basis (₹21.5, Motilal Oswal 27-Apr-2026 p10 and Emkay 17-Jul-2026 p1); drop quarters before
// Sep-2024 and restate Sep-2024 to Jun-2025 EPS on 22.6 cr shares (226m, Motilal Oswal 17-Jul-2026 p1); trim the
// chart series to dates from the listing (7-Nov-2025). FY24 (a PEL loss year) stays in the text, sourced, not in the model.
// Idempotent. Usage: node tools/authoring/PIRAMALFIN.patch.js (prints what is left).
const LISTED = '2025-11-07';
const DROP_FY = /^Mar 20(1\d|2[0-4])$/;
const DROP_Q = /^(Dec 2022|Mar 2023|Jun 2023|Sep 2023|Dec 2023|Mar 2024|Jun 2024)$/;
const SHARES_CR = 22.6, EPS_FY25 = 21.5;
// Q2FY27 results update (dated 21-Oct-2026: results and call on 19-Oct, 20-Oct a market holiday). Screener's price series is
// weekly; the 21-Oct-2026 NSE close is inserted from Screener's daily series (api/company/799/chart/?q=Price&days=120, fetched
// 22-Dec-2026). src/model.js drops points after the as-of, so the 30-Sep initiation build is unaffected.
const DAILY = [['2026-10-21', 2019.0]];

function dropCols(T, re, out, tag) {
  if (!T || !Array.isArray(T.periods)) return;
  const keep = T.periods.map((p, i) => (re.test(p) ? -1 : i)).filter(i => i >= 0);
  if (keep.length === T.periods.length) return;
  T.periods.forEach(p => re.test(p) && out.push(`${tag}: ${p}`));
  T.periods = keep.map(i => T.periods[i]);
  for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keep.map(i => T.rows[k][i]);
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) dropCols(S.tables?.[t], DROP_FY, dropped, t);
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios'])
    for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {}))
      if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP_FY.test(p)) delete item[p];
  dropCols(S.tables?.quarters, DROP_Q, dropped, 'quarters');
  for (const par of Object.values(S.schedules?.quarters || {})) for (const item of Object.values(par || {}))
    if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP_Q.test(p)) delete item[p];
  // FY25 EPS on the merged share count
  const pl = S.tables['profit-loss'], i25 = pl.periods.indexOf('Mar 2025');
  const fixed = {};
  if (i25 >= 0) { fixed['EPS FY25'] = [pl.rows['EPS in Rs'][i25], EPS_FY25]; pl.rows['EPS in Rs'][i25] = EPS_FY25; }
  // quarterly EPS before the merger on the merged share count
  const q = S.tables.quarters;
  q.periods.forEach((p, i) => {
    if (!/^(Sep 2024|Dec 2024|Mar 2025|Jun 2025)$/.test(p)) return;
    const np = q.rows['Net Profit'][i], e = Math.round(np / SHARES_CR * 100) / 100;
    fixed[`EPS ${p}`] = [q.rows['EPS in Rs'][i], e]; q.rows['EPS in Rs'][i] = e;
  });
  // shareholding: Dec-2019 to Jun-2021 (and Mar-2017 to Jun-2021 yearly) are DHFL's register
  for (const k of ['quarterly', 'yearly']) {
    const T = S.shareholding?.[k]; if (!T) continue;
    dropCols(T, /20(1\d|2[01])$/, dropped, `shareholding ${k}`);
  }
  // charts: DHFL's old listing before 7-Nov-2025 is a different security
  for (const c of Object.values(S.charts || {})) for (const [n, a] of Object.entries(c)) {
    if (!Array.isArray(a) || /^Median/.test(n)) continue;
    c[n] = a.filter(x => x[0] >= LISTED);
  }
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  S._gamPatch = { note: 'Dropped DHFL/PCHFL years (FY15-FY24) and pre-merger quarters; FY25 and pre-merger quarterly EPS on 22.6 cr shares; charts from the 7-Nov-2025 listing.', fetchedAt: S.fetchedAt, dropped, fixed };
  return S;
}

module.exports = { patchRaw, LISTED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PIRAMALFIN', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'quarters']) console.log(t, S.tables[t].periods.join(', '));
  console.log(S._gamPatch.fixed, S.charts.price.Price.slice(0, 2));
}

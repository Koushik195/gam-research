// NIACL: in-memory data corrections applied by src/model.js on every build (patchRaw); idempotent.
// 1. Basis. data/raw/NIACL/screener.json is Screener's consolidated page (kept as fetched: other reports may read it as a peer).
//    The company reports, guides, and is quoted (P/B, ROE, solvency, dividends) on STANDALONE accounts, so the report's
//    history uses Screener's standalone fetch, kept in data/raw/NIACL/research/screener-standalone.json (fetched 21-Dec-2026
//    with --standalone --out). Only the statement tables are swapped; prices, shareholding and documents are the same.
// 2. Book value. Screener's "Reserves" for an insurer = reserves and surplus + the SHAREHOLDERS' fair value change account
//    (FVCA, unrealised gains on equity holdings). The company's net worth (and IRDAI's) excludes the FVCA. We restate Reserves
//    to reserves and surplus from the audited standalone balance sheets (company.json bookHistory, ARs FY21, FY22, FY24, FY26),
//    so book value, ROE and P/B in the model are on reported net worth. The FVCA is shown separately in the report.
// 3. Years. FY15-FY19 are dropped: we have not sourced the shareholders' FVCA for them, and the house window starts in FY21.
// 4. Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC note): realigned.
const fs = require('fs');
const path = require('path');
const SA = path.join(__dirname, '..', '..', 'data', 'raw', 'NIACL', 'research', 'screener-standalone.json');
// Reserves and surplus (Rs crore) from the audited standalone balance sheets; share capital Rs824 cr throughout.
const RS = { 'Mar 2020': 16632.38, 'Mar 2021': 18192.33, 'Mar 2022': 18227.92, 'Mar 2023': 19505.38, 'Mar 2024': 20311.32, 'Mar 2025': 21060.22, 'Mar 2026': 22795.27 };
const FIRST = 2020;

function patchRaw(S) {
  if (S._gamPatch) return S;
  const T = JSON.parse(fs.readFileSync(SA, 'utf8'));
  const keep = { note: 'Standalone tables (research/screener-standalone.json); reserves exclude the shareholders\' FVCA; FY15-FY19 dropped; tax % and payout % realigned.', original: { basis: S.basis, saFetchedAt: T.fetchedAt } };
  S.tables = JSON.parse(JSON.stringify(T.tables));
  S.schedules = JSON.parse(JSON.stringify(T.schedules || {}));
  S.basis = 'standalone';
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = pl.rows[k]; if (r) pl.rows[k] = r.map((_, i) => (i < r.length - 1 ? r[i + 1] : null)); }
  for (const [name, t] of Object.entries(S.tables)) {
    if (name === 'quarters') continue;
    const keepIx = t.periods.map(p => !/^[A-Z][a-z]{2} \d{4}$/.test(p) || +p.slice(-4) >= FIRST);
    t.periods = t.periods.filter((_, i) => keepIx[i]);
    for (const k of Object.keys(t.rows)) t.rows[k] = t.rows[k].filter((_, i) => keepIx[i]);
  }
  const bs = S.tables['balance-sheet'];
  keep.original.reserves = bs.rows.Reserves.slice();
  bs.periods.forEach((p, i) => { if (RS[p] != null) bs.rows.Reserves[i] = RS[p]; });
  // Keep the balance sheet balanced: the shareholders' FVCA moves from reserves into other liabilities.
  bs.periods.forEach((p, i) => { if (RS[p] != null) bs.rows['Other Liabilities'][i] += keep.original.reserves[i] - RS[p]; });
  for (const sec of Object.values(S.schedules)) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {}))
    if (item && typeof item === 'object') for (const p of Object.keys(item)) if (/^[A-Z][a-z]{2} \d{4}$/.test(p) && /^Mar/.test(p) && +p.slice(-4) < FIRST) delete item[p];
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, RS };

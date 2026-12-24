// GICRE (General Insurance Corporation of India, GIC Re): in-memory data corrections applied by src/model.js on every build
// (patchRaw); idempotent. data/raw/GICRE/screener.json stays Screener's consolidated page as fetched (STARHEALTH and NIACL read it
// as a peer).
// 1. Basis. The company reports, guides and is valued by brokers (HSIE, Angel One) on STANDALONE accounts; the consolidated page adds
//    associates (Agriculture Insurance Co, GIC Housing Finance, India International Insurance) whose profit swings (Q1FY27
//    consolidated profit fell 31% while standalone rose 10%). Statement tables are swapped for Screener's standalone fetch, kept in
//    data/raw/GICRE/research/screener-standalone.json (fetched 21-Dec-2026). Prices, shareholding and documents are unchanged.
// 2. Book value. Valued, as HSIE values it, on book INCLUDING unrealised gains: the company's "net worth including fair value change"
//    (net worth excluding the FVCA, i.e. share capital + reserves and surplus - catastrophe reserve, plus the shareholders' AND
//    policyholders' fair value change accounts). Screener's standalone "Reserves" = reserves and surplus (incl. the catastrophe
//    reserve) + the shareholders' FVCA only. We restate Reserves so that equity = the company's figure (ADJ below, audited balance
//    sheets: AR FY21, FY23, FY24, FY26; FY26 Rs84,030 cr = Q1FY27 deck p.20). The difference moves to Other Liabilities.
// 3. Years. FY15-FY19 dropped (FVCA history not sourced; the house window starts in FY21; FY19 had the 1:1 bonus).
// 4. Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC note): realigned.
// 5. Shareholding "yearly" table: Screener's Sep-2026 column (filed in October) is dropped (JIOFIN note: the freeze misses it).
const fs = require('fs');
const path = require('path');
const SA = path.join(__dirname, '..', '..', 'data', 'raw', 'GICRE', 'research', 'screener-standalone.json');
// Net worth excluding FVCA (company definition) and total FVCA (shareholders + policyholders), Rs crore, 31 March.
const NW = { 2020: 20529.45, 2021: 22452.34, 2022: 24439.72, 2023: 32356.08, 2024: 37581.78, 2025: 43106.52, 2026: 51301.27 };
const FV = { 2020: 3275.69 + 11620.73, 2021: 6154.82 + 21036.03, 2022: 7180.81 + 24037.19, 2023: 9108.16 + 22285.37, 2024: 13313.28 + 30435.19, 2025: 12817.90 + 27299.91, 2026: 11164.61 + 21563.68 };
const CAP = 877.2, FIRST = 2020;
const ADJ = Object.fromEntries(Object.keys(NW).map(y => [y, NW[y] + FV[y]]));

// 6. Q2FY27 results update: Rs334.65 is the 9-Nov-2026 close (trading day after the 6-Nov-2026 earnings call; results board
//    meeting 30-Oct-2026) from Screener's daily series (api/company/1274184/chart, days=365, fetched 22-Dec-2026); the weekly
//    series has no 9-Nov point. Points after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
const DAILY = [['2026-11-09', 334.65]];
function patchRaw(S) {
  if (S._gamPatch) return S;
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  const T = JSON.parse(fs.readFileSync(SA, 'utf8'));
  const keep = { note: 'Standalone tables (research/screener-standalone.json); equity = net worth incl. total FVCA (company definition); FY15-FY19 dropped; tax % and payout % realigned.', original: { basis: S.basis, saFetchedAt: T.fetchedAt } };
  S.tables = JSON.parse(JSON.stringify(T.tables));
  S.schedules = JSON.parse(JSON.stringify(T.schedules || {}));
  S.basis = 'standalone';
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = pl.rows[k]; if (r) pl.rows[k] = r.map((_, i) => (i < r.length - 1 ? r[i + 1] : null)); }
  for (const [name, t] of Object.entries(S.tables)) {
    if (name === 'quarters') continue;
    const ix = t.periods.map(p => !/^[A-Z][a-z]{2} \d{4}$/.test(p) || +p.slice(-4) >= FIRST);
    t.periods = t.periods.filter((_, i) => ix[i]);
    for (const k of Object.keys(t.rows)) t.rows[k] = t.rows[k].filter((_, i) => ix[i]);
  }
  const bs = S.tables['balance-sheet'];
  keep.original.reserves = bs.rows.Reserves.slice();
  bs.periods.forEach((p, i) => {
    const y = /^Mar \d{4}$/.test(p) ? p.slice(-4) : null; if (!y || ADJ[y] == null) return;
    const r = Math.round((ADJ[y] - CAP) * 100) / 100;
    bs.rows['Other Liabilities'][i] = Math.round((bs.rows['Other Liabilities'][i] + keep.original.reserves[i] - r) * 100) / 100;
    bs.rows.Reserves[i] = r;
  });
  for (const sec of Object.values(S.schedules)) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {}))
    if (item && typeof item === 'object') for (const p of Object.keys(item)) if (/^Mar \d{4}$/.test(p) && +p.slice(-4) < FIRST) delete item[p];
  const Y = S.shareholding?.yearly;
  if (Y) { const ix = Y.periods.map(p => p !== 'Sep 2026'); Y.periods = Y.periods.filter((_, i) => ix[i]); for (const k of Object.keys(Y.rows)) Y.rows[k] = Y.rows[k].filter((_, i) => ix[i]); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NW, FV, ADJ, CAP };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'GICRE', 'screener.json'), 'utf8')));
  const bs = S.tables['balance-sheet'], pl = S.tables['profit-loss'];
  console.log(bs.periods.join(' | ')); console.log('Equity', bs.periods.map((p, i) => Math.round(bs.rows['Equity Capital'][i] + bs.rows.Reserves[i])).join(' | '));
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | ')); console.log('EPS', pl.rows['EPS in Rs'].join(' | '));
}

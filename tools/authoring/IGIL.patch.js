// IGIL: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. The screener.json file is never edited.
// International Gemological Institute moved from a calendar (Jan-Dec) to a March year-end: the period after CY2024 was a
// 15-month financial year, 1-Jan-2025 to 31-Mar-2026 (AR 2025-26, Board's report, 'transitioned its financial year'; Q4FY26
// presentation, 20-May-2026). Screener shows it as 'Mar 2026 15m'; the engine would use 15 months as the FY26 base.
// What we do (SIEMENS.patch.js precedent):
//  1. P&L: 'Mar 2026 15m' becomes 'Mar 2026' = the twelve months Apr-2025 to Mar-2026, the SUM OF THE FOUR REPORTED QUARTERS
//     Jun-2025, Sep-2025, Dec-2025 and Mar-2026 (Screener quarterly table; ties to the company's quarterly presentations:
//     revenue Rs3,009 + 3,037 + 3,197 + 3,686 mn = Rs1,293 cr; EBITDA Rs1,735 + 1,763 + 1,913 + 2,360 mn = Rs777 cr). Ratios are
//     recomputed; the dividend payout = Rs5.00 a share declared for the period (two interims of Rs2.50, AR 2025-26) / FY26 EPS.
//  2. P&L schedules keyed to the 15-month column are rebuilt from the quarterly schedules where they exist (else dropped).
//  3. Balance sheet 'Mar 2026' (31-Mar-2026, audited) is the FY26 year-end: unchanged. Cash flow 'Mar 2026' is the 15-month
//     statement (no 12-month cash flow is published): unchanged and flagged in the report.
//  4. Earlier columns: the history kept is CY2023 ('Dec 2023') and CY2024 ('Dec 2024'), the first two years that include the
//     IGI Belgium and IGI Netherlands groups bought from the promoter under common control (Dec-2024, Rs1,300 cr from the IPO).
//     Mar-2019 to Dec-2022 are the India company alone (Screener marks most of them '(S)'; Dec-2020 is a 9-month period), so
//     they are dropped from every table and schedule (AETHER / CROMPTON precedent for non-comparable early years).
//  5. CY2023 EPS: Screener leaves it blank (pre-IPO); we use the reported basic EPS of Rs8.34 (Q4FY26 presentation, EPS trend
//     slide) so the engine can derive a share count.
// Shares: 43,21,59,696 at Mar-2026 (AR 2025-26) = Screener's Dec-2024 implied count (427 / 9.89). No minorities.
const FY = ['Jun 2025', 'Sep 2025', 'Dec 2025', 'Mar 2026'];
const OLD15 = 'Mar 2026 15m', DROP = ['Mar 2019 (S)', 'Mar 2020 (S)', 'Dec 2020 (S) 9m', 'Dec 2020 (S)', 'Dec 2021 (S)', 'Dec 2022', 'Mar 2019', 'Mar 2020', 'Dec 2020', 'Dec 2021'];
const DPS_FY26 = 5.0, EPS_CY23 = 8.34, SHARES = 43.2159696;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 = Apr-2025 to Mar-2026 from the four reported quarters (replaces the 15-month column); pre-CY2023 India-only columns dropped; CY2023 EPS = reported Rs8.34.', fetchedAt: S.fetchedAt, original15m: {} };
  // drop early columns everywhere
  for (const [k, t] of Object.entries(S.tables || {})) {
    if (k === 'quarters' || !t.periods) continue;
    const idx = t.periods.map((p, i) => (DROP.includes(p) ? i : -1)).filter(i => i >= 0).reverse();
    for (const i of idx) { t.periods.splice(i, 1); for (const r of Object.keys(t.rows)) if (Array.isArray(t.rows[r]) && t.rows[r].length > i) t.rows[r].splice(i, 1); }
  }
  for (const [sec, o] of Object.entries(S.schedules || {})) {
    if (sec === 'quarters') continue;
    for (const par of Object.values(o || {})) for (const item of Object.values(par || {})) {
      if (!item || typeof item !== 'object') continue;
      for (const d of DROP) delete item[d];
    }
  }
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  const j = pl.periods.indexOf(OLD15);
  if (j >= 0) {
    const qi = FY.map(p => q.periods.indexOf(p));
    if (qi.some(i => i < 0)) throw new Error('IGIL.patch: FY26 quarters missing');
    const qsum = k => Math.round(qi.reduce((s, i) => s + (q.rows[k][i] || 0), 0) * 100) / 100;
    const set = (k, v) => { if (pl.rows[k]) { keep.original15m[k] = pl.rows[k][j]; pl.rows[k][j] = v; } };
    const sales = qsum('Sales'), op = qsum('Operating Profit'), pbt = qsum('Profit before tax'), np = qsum('Net Profit'), eps = qsum('EPS in Rs');
    set('Sales', sales); set('Expenses', qsum('Expenses')); set('Operating Profit', op); set('OPM %', Math.round(op / sales * 100));
    set('Other Income', qsum('Other Income')); set('Interest', qsum('Interest')); set('Depreciation', qsum('Depreciation'));
    set('Profit before tax', pbt); set('Tax %', Math.round((pbt - np) / pbt * 100)); set('Net Profit', np); set('EPS in Rs', Math.round(np / SHARES * 100) / 100); // = sum of quarterly EPS (Rs13.20) before rounding; keeps the engine's share count at 43.22 cr
    set('Sales growth', Math.round((sales / pl.rows.Sales[j - 1] - 1) * 100));
    set('Dividend Payout %', Math.round(DPS_FY26 / eps * 100));
    pl.periods[j] = 'Mar 2026';
    const sq = S.schedules.quarters || {}, sp = S.schedules['profit-loss'] || {};
    const w = qi.map(i => q.rows.Sales[i]), wt = w.reduce((s, x) => s + x, 0);
    for (const [par, o] of Object.entries(sp)) for (const [item, v] of Object.entries(o)) {
      if (!v || typeof v !== 'object' || !(OLD15 in v)) continue;
      keep.original15m[`${par}/${item}`] = v[OLD15];
      const src = sq?.[par]?.[item], vals = src ? FY.map(p => src[p]) : null;
      if (!vals || vals.some(x => typeof x !== 'number')) v['Mar 2026'] = /Profit for (EPS|PE)|Profit excl Excep/.test(item) ? np : /Exceptional/.test(item) ? 0 : null;
      else v['Mar 2026'] = /%/.test(item) ? (/Growth/.test(item) ? null : Math.round(vals.reduce((s, x, k) => s + x * w[k], 0) / wt * 100) / 100) : Math.round(vals.reduce((s, x) => s + x, 0) * 100) / 100;
      delete v[OLD15];
    }
  }
  const i23 = pl.periods.indexOf('Dec 2023');
  if (i23 >= 0 && pl.rows['EPS in Rs'][i23] == null) pl.rows['EPS in Rs'][i23] = EPS_CY23;
  if (i23 >= 0 && pl.rows['Sales growth']) pl.rows['Sales growth'][i23] = null; // vs the India-only CY2022: not like for like
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, DPS_FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'IGIL', 'screener.json'), 'utf8')));
  for (const k of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(k, S.tables[k].periods.join(' | '));
  const pl = S.tables['profit-loss'];
  for (const k of Object.keys(pl.rows)) console.log(k, JSON.stringify(pl.rows[k]));
  console.log('15m originals', JSON.stringify(S._gamPatch.original15m));
}

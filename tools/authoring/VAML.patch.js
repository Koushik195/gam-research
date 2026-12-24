// VAML (Vedanta Aluminium Metal): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent;
// screener.json is never edited.
// 1) Basis. src/fetch-screener.js falls back to the STANDALONE page when the consolidated P&L has fewer than four
//    columns. VAML's consolidated page has only "Mar 2025 (S)" (the pre-demerger shell) and "Mar 2026" (the first
//    full year of the aluminium undertaking, BALCO consolidated at 51%), so data/raw/VAML/screener.json holds the
//    standalone shell (FY25-FY26 revenue nil). We swap in the consolidated tables, schedules and charts saved from the
//    same Screener page by the same parser (data/raw/VAML/research/screener-consolidated.json; fetched 1-Dec-2026;
//    the as-of freeze then drops every period released after 30-Sep-2026).
// 2) History. The "Mar 2025 (S)" column is the shell company (all zeros), not the business: dropped. FY26 is the only
//    reported year; FY22-FY25 are shown in the report from Vedanta's aluminium-segment disclosures, labelled as such.
// 3) Missing quarter. Screener's consolidated quarters skip Dec-2025 (Q3FY26): we insert it as FY26 less the other
//    three quarters (every P&L row), labelled "derived" in the report.
// 4) Owners' basis. Net Profit = Screener "Profit for EPS" (after the Government of India's 49% minority in BALCO:
//    FY26 Rs2,334 cr); EPS on the 391.04 cr shares allotted 1:1 to Vedanta shareholders (Screener's pre-listing EPS
//    uses the shell's 1 lakh shares). FY26 cash-flow rows are the shell's zeros on Screener: set to null (not reported).
// 5) Gross block. Screener gives no Gross Block / Accumulated Depreciation split for VAML; see GB below.
const fs = require('fs');
const path = require('path');
const CONS = path.join(__dirname, '..', '..', 'data', 'raw', 'VAML', 'research', 'screener-consolidated.json');
const SHARES = 391.04; // crore (VAML allotment, 1:1, effective 1-May-2026)
const GB = require('./VAML.gb'); // { 'Mar 2026': { gross, accDep, src } } — sourced opening gross block

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const C = JSON.parse(fs.readFileSync(CONS, 'utf8'));
  const keep = { note: 'Consolidated tables swapped in; shell FY25 dropped; Q3FY26 derived; Net Profit = Profit for EPS; EPS on 391.04 cr shares.', fetchedAt: S.fetchedAt, originalBasis: S.basis, consFetchedAt: C.fetchedAt };
  S.basis = 'consolidated'; S.tables = C.tables; S.schedules = C.schedules; S.charts = { ...S.charts, ...C.charts };
  // 2) drop the shell column (FY25) from every annual table and schedule
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    // (An empty FY25 column was tried: it fixes the cover's two-actual-years table but leaves 15 #DIV/0! history-growth
    // cells in the Excel model, so the column is dropped instead.)
    const T = S.tables[t]; const ix = T.periods.map((p, i) => (/\(S\)/.test(p) ? -1 : i)).filter(i => i >= 0);
    T.periods = ix.map(i => T.periods[i]); for (const k of Object.keys(T.rows)) T.rows[k] = ix.map(i => T.rows[k][i]);
  }
  for (const sec of Object.values(S.schedules)) for (const par of Object.values(sec)) for (const it of Object.values(par)) if (it && typeof it === 'object') delete it['Mar 2025'];
  // 3) insert Q3FY26 = FY26 less the other three quarters
  const Q = S.tables.quarters, PL = S.tables['profit-loss'], fy = PL.periods.indexOf('Mar 2026');
  if (!Q.periods.includes('Dec 2025')) {
    const at = Q.periods.indexOf('Mar 2026'), others = ['Jun 2025', 'Sep 2025', 'Mar 2026'].map(p => Q.periods.indexOf(p));
    if (at < 0 || fy < 0 || others.some(i => i < 0)) throw new Error('VAML patch: expected Jun/Sep-2025 and Mar-2026 quarters');
    const dec = {};
    for (const k of ['Sales', 'Expenses', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Net Profit']) dec[k] = PL.rows[k][fy] - others.reduce((s, i) => s + Q.rows[k][i], 0);
    dec['OPM %'] = Math.round(dec['Operating Profit'] / dec.Sales * 100); dec['Tax %'] = Math.round((1 - dec['Net Profit'] / dec['Profit before tax']) * 100);
    Q.periods.splice(at, 0, 'Dec 2025');
    for (const k of Object.keys(Q.rows)) Q.rows[k].splice(at, 0, k in dec ? dec[k] : null);
    for (const [parent, par] of Object.entries(S.schedules.quarters || {})) for (const [item, v] of Object.entries(par)) {
      const a = S.schedules['profit-loss']?.[parent]?.[item];
      if (v && typeof v === 'object' && a && typeof a['Mar 2026'] === 'number' && !/%/.test(item)) v['Dec 2025'] = a['Mar 2026'] - ['Jun 2025', 'Sep 2025', 'Mar 2026'].reduce((s, p) => s + (v[p] || 0), 0);
    }
    keep.q3fy26 = dec;
  }
  // 4) Net Profit -> Profit for EPS; EPS on 391.04 cr shares
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules[tab]['Net Profit']['Profit for EPS'];
    T.rows['Net Profit'] = T.periods.map((p, i) => (typeof pfe[p] === 'number' ? pfe[p] : T.rows['Net Profit'][i]));
    T.rows['EPS in Rs'] = T.rows['Net Profit'].map(v => (typeof v === 'number' ? Math.round(v / SHARES * 100) / 100 : v));
  }
  const BS = S.tables['balance-sheet'], m26 = BS.periods.indexOf('Mar 2026');
  if (BS.rows['Equity Capital'][m26] < 1) { BS.rows.Reserves[m26] -= Math.round(SHARES); BS.rows['Equity Capital'][m26] = Math.round(SHARES); } // shares pending allotment at Mar-26
  const CF = S.tables['cash-flow'], c26 = CF.periods.indexOf('Mar 2026');
  for (const k of Object.keys(CF.rows)) CF.rows[k][c26] = null;
  for (const par of Object.values(S.schedules['cash-flow'] || {})) for (const it of Object.values(par)) if (it && typeof it === 'object') delete it['Mar 2026'];
  // 5) gross block and accumulated depreciation (sourced, see VAML.gb.js)
  const FA = (S.schedules['balance-sheet']['Fixed Assets'] ||= {});
  FA['Gross Block'] = Object.fromEntries(Object.entries(GB).map(([p, g]) => [p, g.gross]));
  FA['Accumulated Depreciation'] = Object.fromEntries(Object.entries(GB).map(([p, g]) => [p, g.accDep]));
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };

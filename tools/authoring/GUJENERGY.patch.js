// GUJENERGY (Gujarat Energy, formerly Gujarat Gas): in-memory fixes applied by src/model.js on every build; idempotent.
// screener.json is the STANDALONE fetch (the street values the company on standalone accounts) and is never edited.
// Why a patch: the composite scheme (GSPC, GSPL and GSPC Energy merged in from 1-Apr-2024; gas transmission separated
// from 1-Apr-2025; effective 1-May-2026) leaves Screener's columns on mixed perimeters and mixed share counts.
// 1) Share count: 93.82 crore shares after the 16-May-2026 allotment (AR FY26 notes 19 and 58). Screener divides FY25
//    and FY26 profit by the old 68.84 crore. EPS FY26 Rs24.50 = AR FY26; FY25 on continuing operations Rs37.11 = AR FY26.
// 2) FY25 net profit: Screener's Rs4,204 cr includes Rs722.04 cr from the transmission business (discontinued). Its sales
//    and EBITDA already exclude transmission, so we use profit from continuing operations, Rs3,481.98 cr (AR FY26 P&L).
// 3) Dec-2025 quarter: Screener has the old Gujarat Gas (reported before the scheme). Merged quarter = AR FY26 less the
//    three other quarters, which Screener has on the merged basis. It matches Motilal Oswal's 12-Aug-2026 table
//    (EBITDA Rs956 cr, PAT Rs692 cr).
// 4) Quarters before Jun-2025 are the old Gujarat Gas only: dropped, as they are not comparable.
// 5) Equity capital Mar-25 and Mar-26: Screener shows the old shares less GSPL's cancelled holding (Rs63 cr); the new
//    shares were pending allotment (in reserves). Moved Rs124.54 cr from reserves to capital; net worth is unchanged.
// 6) Annual columns before FY21 dropped: a different company (old Gujarat Gas) and older than the valuation window.
// Not fixed (no source): FY21-FY24 are the old Gujarat Gas; the Mar-25 balance sheet still includes transmission.
const SHARES = 93.8222; // crore
const AR26 = { Sales: 23387.71, 'Operating Profit': 3151.23, 'Other Income': 554.67, Interest: 38.24, Depreciation: 579.01, 'Profit before tax': 3088.65, 'Net Profit': 2298.55 }; // after Rs66.22 cr of exceptional cost
const PAT25_CONT = 3481.98, DISC25 = 722.04;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  if (S.basis !== 'standalone') throw new Error('GUJENERGY patch: screener.json must be the standalone fetch');
  const keep = { note: 'EPS on 93.82 crore shares; FY25 net profit = continuing operations; Dec-2025 quarter restated to the merged company; pre-merger quarters dropped.', fetchedAt: S.fetchedAt, original: {} };
  const r2 = v => Math.round(v * 100) / 100;
  const PL = S.tables['profit-loss'], i25 = PL.periods.indexOf('Mar 2025'), i26 = PL.periods.indexOf('Mar 2026');
  keep.original.np = PL.rows['Net Profit'].slice(i25, i26 + 1); keep.original.eps = PL.rows['EPS in Rs'].slice(i25, i26 + 1);
  PL.rows['Net Profit'][i25] = Math.round(PAT25_CONT);
  // Screener puts the discontinued profit inside FY25 other income, so take it out there too: PBT Rs2,232 cr = AR FY26.
  for (const k of ['Other Income', 'Profit before tax']) { keep.original[k] = PL.rows[k][i25]; PL.rows[k][i25] -= Math.round(DISC25); }
  for (const i of [i25, i26]) PL.rows['EPS in Rs'][i] = Math.round(PL.rows['Net Profit'][i] / SHARES * 1000) / 1000;
  keep.original.tax = PL.rows['Tax %'].slice(i25, i26 + 1);
  PL.rows['Tax %'][i25] = -56; PL.rows['Tax %'][i26] = 26; // AR FY26: credit of Rs1,249.74 cr on PBT Rs2,232.24 cr; charge of Rs790.10 cr on Rs3,088.65 cr
  // Payout = declared dividend per share (Q1FY27 presentation, p.11; FY21 = Rs137.5 cr paid in FY22, MOSL 1-Jun-2026 cash flow) over EPS.
  // Screener's percentages miss part of it (FY23 11% against Rs6.65 on EPS of Rs22.16).
  keep.original.payout = [...PL.rows['Dividend Payout %']];
  for (const [p, d] of Object.entries({ 'Mar 2021': 2.00, 'Mar 2022': 2.00, 'Mar 2023': 6.65, 'Mar 2024': 5.66, 'Mar 2025': 5.82, 'Mar 2026': 8.90 })) { const i = PL.periods.indexOf(p); PL.rows['Dividend Payout %'][i] = r2(d / PL.rows['EPS in Rs'][i] * 100); }

  const Q = S.tables.quarters, others = ['Jun 2025', 'Sep 2025', 'Mar 2026'].map(p => Q.periods.indexOf(p)), d = Q.periods.indexOf('Dec 2025');
  if (d < 0 || others.some(i => i < 0)) throw new Error('GUJENERGY patch: FY26 quarters missing');
  keep.original.dec25 = Object.fromEntries(Object.keys(Q.rows).map(k => [k, Q.rows[k][d]]));
  for (const [k, fy] of Object.entries(AR26)) Q.rows[k][d] = Math.round(fy - others.reduce((s, i) => s + Q.rows[k][i], 0));
  Q.rows.Expenses[d] = Q.rows.Sales[d] - Q.rows['Operating Profit'][d];
  Q.rows['OPM %'][d] = Math.round(Q.rows['Operating Profit'][d] / Q.rows.Sales[d] * 100);
  Q.rows['Tax %'][d] = Math.round((1 - Q.rows['Net Profit'][d] / Q.rows['Profit before tax'][d]) * 100);
  const from = Q.periods.indexOf('Jun 2025');
  keep.original.quartersDropped = Q.periods.slice(0, from);
  Q.periods = Q.periods.slice(from);
  for (const k of Object.keys(Q.rows)) Q.rows[k] = Q.rows[k].slice(from);
  Q.rows['EPS in Rs'] = Q.rows['Net Profit'].map(v => (typeof v === 'number' ? r2(v / SHARES) : v));
  for (const k of Object.keys(Q.rows)) if (/^YoY/.test(k)) Q.rows[k] = Q.rows[k].map((v, i) => (i < 4 ? null : v));
  for (const par of Object.values(S.schedules?.quarters || {})) for (const it of Object.values(par)) if (it && typeof it === 'object') { for (const p of keep.original.quartersDropped) delete it[p]; delete it['Dec 2025']; }

  const BS = S.tables['balance-sheet'], cap = Math.round(SHARES * 2);
  for (const p of ['Mar 2025', 'Mar 2026']) { const i = BS.periods.indexOf(p), add = cap - BS.rows['Equity Capital'][i]; if (add > 0) { BS.rows['Equity Capital'][i] += add; BS.rows.Reserves[i] -= add; } }
  keep.original.yearsDropped = S.tables['profit-loss'].periods.filter(p => /^Mar (201\d|2020)$/.test(p));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[t], ix = T.periods.map((p, i) => (keep.original.yearsDropped.includes(p) ? -1 : i)).filter(i => i >= 0);
    T.periods = ix.map(i => T.periods[i]); for (const r of Object.keys(T.rows)) T.rows[r] = ix.map(i => T.rows[r][i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };

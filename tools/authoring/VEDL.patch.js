// VEDL (Vedanta Ltd after the 1-May-2026 demerger): in-memory fixes applied by src/model.js and src/excel.js on every
// build (patchRaw); idempotent; screener.json is never edited.
// 1) History. Screener's consolidated columns before FY26 mix two companies: FY15-FY24 are the old Vedanta (aluminium,
//    oil and gas, iron ore, power, zinc, copper) and FY25 is re-presented for continuing operations in the P&L only (its
//    balance sheet is the whole group). Only FY26 is kept as an annual column: its P&L is continuing operations (Zinc
//    India, Zinc International, copper, others; AR FY26 consolidated P&L, published 19-Jun-2026) and its balance sheet
//    is put on a pro-forma post-demerger basis below. Quarters kept: Jun-2025 onwards (continuing-operations basis in
//    the Q1FY27 results, 30-Jul-2026); older quarters are the old group or partly re-presented.
// 2) Discontinued profit. Screener adds the profit of the demerged businesses (aluminium, oil and gas, iron ore and
//    steel, power) to Other Income ("Exceptional items"): FY26 Rs12,616 cr; Q1FY27 Rs2,624 cr (April only). We take it
//    out of Other Income and PBT, so PBT is continuing operations (FY26 Rs17,126 cr; Q1FY27 Rs7,189 cr).
// 3) Owners' basis. Net Profit = profit from continuing operations attributable to Vedanta's shareholders = reported
//    basic EPS from continuing operations x weighted shares (FY26 Rs18.09; Q1FY26 Rs3.09; Q4FY26 Rs6.00; Q1FY27 Rs7.95;
//    weighted shares = owners' total profit / total basic EPS). Q2FY26 and Q3FY26 (EPS not in our documents) split the
//    FY26 balance in proportion to continuing PAT less 38.16% of Hindustan Zinc's PAT. EPS on 391.04 cr shares.
// 4) Balance sheet Mar-26 (pro forma, post-demerger): assets held for distribution (Rs1,59,240 cr) and the liabilities
//    directly associated with them (Rs1,05,915 cr) taken out (AR FY26 consolidated balance sheet, note 47); BALCO's
//    non-controlling interest (estimated Rs10,034 cr = Rs18,925 cr total less Hindustan Zinc's 39.29% x Rs22,629 cr
//    of HZL book equity at Mar-26) leaves with aluminium; owners' equity falls by the rest of the net assets
//    distributed (Rs53,325 cr - Rs10,034 cr = Rs43,291 cr) to Rs6,361 cr. Fixed assets, CWIP, investments and
//    borrowings in Screener's Mar-26 column are already continuing operations.
// 5) FY26 cash flow is the whole group (discontinued operations included): set to null (not comparable).
const ANNUAL_KEEP = ['Mar 2026', 'TTM'];
const Q_KEEP = ['Jun 2025', 'Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026', 'Sep 2026'];
const SHARES = 391.04; // crore (paid-up Rs391 cr at Re1; unchanged by the demerger)
// Owners' continuing profit (Rs crore); 'Sep 2026' is after the as-of date and is dropped by the freeze (Screener basis kept).
const OWNERS = { 'Mar 2026': 7057, 'Jun 2025': 1208, 'Sep 2025': 1334, 'Dec 2025': 2173, 'Mar 2026q': 2343, 'Jun 2026': 3104, 'Sep 2026': 3650 };
const DISC_FY26 = 12616; // profit after tax from discontinued operations, FY26 (AR FY26)
const PBT_FY26 = 17126, PAT_CONT_FY26 = 12480; // continuing operations (AR FY26)
const BS = { heldAssets: 159240, heldLiab: 105915, nciBalco: 10034, nciHzl: 8891 };

// Q2FY27 results update: Rs234.55 is the 29-Oct-2026 close from Screener's daily series (api/company/2943/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 29-Oct-2026 prices on that day (the weekly series has no 29-Oct point).
// Points dated after an as-of are dropped by src/model.js as usual (BATAINDIA.patch.js precedent). Idempotent.
const DAILY = [['2026-10-29', 234.55]];
function addDaily(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 only (continuing ops); discontinued profit out of other income; owners\' continuing profit; pro-forma Mar-26 balance sheet.', fetchedAt: S.fetchedAt };
  const cut = (T, ok) => { const ix = T.periods.map((p, i) => (ok(p) ? i : -1)).filter(i => i >= 0); T.periods = ix.map(i => T.periods[i]); for (const k of Object.keys(T.rows)) T.rows[k] = ix.map(i => T.rows[k][i]); };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) cut(S.tables[t], p => ANNUAL_KEEP.includes(p));
  cut(S.tables.quarters, p => Q_KEEP.includes(p));
  for (const [sec, okList] of [['profit-loss', ANNUAL_KEEP], ['balance-sheet', ANNUAL_KEEP], ['cash-flow', ANNUAL_KEEP], ['ratios', ANNUAL_KEEP], ['quarters', Q_KEEP]])
    for (const par of Object.values(S.schedules?.[sec] || {})) for (const it of Object.values(par || {})) if (it && typeof it === 'object') for (const p of Object.keys(it)) if (/^[A-Z][a-z]{2} \d{4}$/.test(p) && !okList.includes(p)) delete it[p];

  // 2) + 3) P&L: annual FY26
  const PL = S.tables['profit-loss'], a = PL.periods.indexOf('Mar 2026');
  if (a < 0) throw new Error('VEDL patch: Mar 2026 column missing');
  PL.rows['Other Income'][a] -= DISC_FY26; PL.rows['Profit before tax'][a] = PBT_FY26;
  PL.rows['Tax %'][a] = Math.round((1 - PAT_CONT_FY26 / PBT_FY26) * 100);
  PL.rows['Net Profit'][a] = OWNERS['Mar 2026']; PL.rows['EPS in Rs'][a] = Math.round(OWNERS['Mar 2026'] / SHARES * 100) / 100;
  if (PL.rows['Dividend Payout %']) PL.rows['Dividend Payout %'][a] = null; // FY26 dividends were paid by the old group
  const sp = S.schedules['profit-loss'];
  if (sp?.['Other Income']?.['Exceptional items']) sp['Other Income']['Exceptional items']['Mar 2026'] = 20; // continuing exceptional gain (AR note 36)
  if (sp?.['Net Profit']) { for (const k of ['Profit for EPS', 'Profit for PE']) if (sp['Net Profit'][k]) sp['Net Profit'][k]['Mar 2026'] = OWNERS['Mar 2026'];
    if (sp['Net Profit']['Profit excl Excep']) sp['Net Profit']['Profit excl Excep']['Mar 2026'] = OWNERS['Mar 2026'] - 15;
    if (sp['Net Profit']['Exceptional items AT']) sp['Net Profit']['Exceptional items AT']['Mar 2026'] = 15;
    if (sp['Net Profit']['Minority share']) sp['Net Profit']['Minority share']['Mar 2026'] = -(PAT_CONT_FY26 - OWNERS['Mar 2026']); }

  // Quarters: take the discontinued profit (Screener 'Exceptional items' in Other Income) out; owners' continuing profit
  const Q = S.tables.quarters, sq = S.schedules.quarters || {}, exc = sq['Other Income']?.['Exceptional items'] || {};
  Q.periods.forEach((p, i) => {
    const d = typeof exc[p] === 'number' ? exc[p] : 0, pbt0 = Q.rows['Profit before tax'][i], np0 = Q.rows['Net Profit'][i];
    const contPat = np0 - d; // Screener Net Profit includes the discontinued PAT
    Q.rows['Other Income'][i] -= d; Q.rows['Profit before tax'][i] = pbt0 - d;
    Q.rows['Tax %'][i] = Math.round((1 - contPat / (pbt0 - d)) * 100);
    const own = OWNERS[p === 'Mar 2026' ? 'Mar 2026q' : p];
    Q.rows['Net Profit'][i] = own; Q.rows['EPS in Rs'][i] = Math.round(own / SHARES * 100) / 100;
    if (exc[p] !== undefined) exc[p] = 0;
    for (const k of ['Profit for EPS', 'Profit for PE', 'Profit excl Excep']) if (sq['Net Profit']?.[k]) sq['Net Profit'][k][p] = own;
    if (sq['Net Profit']?.['Exceptional items AT']) sq['Net Profit']['Exceptional items AT'][p] = 0;
  });
  if (Q.rows['YoY Sales growth']) Q.rows['YoY Sales growth'] = Q.rows['YoY Sales growth'].map(() => null);
  if (sq['Net Profit']?.['YOY Profit Growth %']) for (const p of Object.keys(sq['Net Profit']['YOY Profit Growth %'])) sq['Net Profit']['YOY Profit Growth %'][p] = null;

  // 4) Balance sheet Mar-26, pro forma post-demerger
  const B = S.tables['balance-sheet'], b = B.periods.indexOf('Mar 2026');
  if (B.rows['Other Assets'][b] > 100000) {
    const distOwners = BS.heldAssets - BS.heldLiab - BS.nciBalco;
    B.rows['Other Assets'][b] -= BS.heldAssets; B.rows['Total Assets'][b] -= BS.heldAssets;
    B.rows['Other Liabilities'][b] -= BS.heldLiab + BS.nciBalco; B.rows.Reserves[b] -= distOwners; B.rows['Total Liabilities'][b] -= BS.heldAssets;
    const sb = S.schedules['balance-sheet'];
    if (sb?.['Other Assets']?.['Other asset items']) sb['Other Assets']['Other asset items']['Mar 2026'] -= BS.heldAssets;
    if (sb?.['Other Liabilities']?.['Other liability items']) sb['Other Liabilities']['Other liability items']['Mar 2026'] -= BS.heldLiab;
    if (sb?.['Other Liabilities']?.['Non controlling int']) sb['Other Liabilities']['Non controlling int']['Mar 2026'] = BS.nciHzl;
  }
  // 5) cash flow FY26: whole group, not comparable
  const CF = S.tables['cash-flow'], c = CF.periods.indexOf('Mar 2026');
  if (c >= 0) for (const k of Object.keys(CF.rows)) CF.rows[k][c] = null;
  for (const par of Object.values(S.schedules['cash-flow'] || {})) for (const it of Object.values(par || {})) if (it && typeof it === 'object') delete it['Mar 2026'];
  const RT = S.tables.ratios, r = RT.periods.indexOf('Mar 2026');
  if (r >= 0) for (const k of Object.keys(RT.rows)) RT.rows[k][r] = null; // group ratios (days, ROCE) not comparable
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, OWNERS, BS };

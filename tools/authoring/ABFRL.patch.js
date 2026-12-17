// ABFRL (Aditya Birla Fashion and Retail): in-memory fixes to Screener's consolidated data, applied by src/model.js on every
// build (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// WHY. The Madura lifestyle brands were demerged into ABLBL (effective 1-May-2025, record date 22-May-2025). Screener's
// history mixes three perimeters: FY23 and earlier = the combined company (FY23 sales Rs12,418 cr); FY24 = restated
// continuing-operations revenue (Rs6,441 cr) next to the combined company's loss and balance sheet; FY25 = continuing
// revenue next to a net profit that includes the discontinued Madura profit and the demerger gain. Only FY25 and FY26 can be
// put on one clean perimeter (today's ABFRL), as for ABLBL, so:
// 1. Annual history starts in FY25: columns before Mar 2025 are dropped (profit-loss, balance-sheet, cash-flow, ratios).
//    Quarters before Jun 2024 (combined-company quarters) are dropped too.
// 2. FY25 and FY26 profit and loss are put on the company's lines for CONTINUING operations (AR FY26 consolidated statement
//    of profit and loss, p.442): operating profit = revenue less materials, employee, rent and other expenses (no other
//    income); Other Income keeps Screener's placement (other income + exceptional items + share of associate/JV).
//      FY26: revenue 8,176.92; opex 7,490.28; operating profit 686.64; other income 309.61 - 39.86 - 29.35 = 240.40;
//            finance cost 515.68; depreciation 1,339.49; PBT -928.13; loss -829.89; owners -775.89; EPS -6.36 (Screener;
//            AR basic -6.38 on weighted shares).
//      FY25: revenue 7,354.73; opex 6,678.31; operating profit 676.42; other income 195.72 + 161.15 - 17.88 = 338.99;
//            finance cost 567.39; depreciation 1,166.40; PBT -718.38; tax credit 94 (Q4FY26 presentation); continuing
//            loss -624; owners' share -544 (minorities bore Rs80 cr); continuing EPS -5.12 (AR).
// 3. Net Profit = profit attributable to owners (Screener's "Profit for EPS" = Net Profit + minority share), annual and
//    quarterly, because the engine sets shares = FY26 profit / EPS and has no minority line (UPL / NHPC precedent).
//    FY26: 775.89 / 6.36 = 122.0 crore shares (actual 122.05 crore).
// 4. Screener's annual "Tax %" row arrives one column late (NHPC precedent): FY25 = -13, FY26 = -11 (tax credits on losses).
// The FY25 cash-flow column still includes Madura's cash flows for the year (the cash-flow statement is not restated);
// the report says so. Forecast base (FY26 balance sheet, shares) is unchanged except for the FY26 lines above.
// Usage: node tools/authoring/ABFRL.patch.js (prints the check).
const DROP_Y = p => /^Mar 20(1\d|2[0-4])\b/.test(p);
const DROP_Q = p => /^(Sep|Dec) 2023$|^Mar 2024$/.test(p);
const PL = {
  'Mar 2025': { Sales: 7355, Expenses: 6678, 'Operating Profit': 676, 'OPM %': 9, 'Other Income': 339, Interest: 567, Depreciation: 1166, 'Profit before tax': -718, 'Tax %': -13, 'Net Profit': -544, 'EPS in Rs': -5.12 },
  'Mar 2026': { Sales: 8177, Expenses: 7490, 'Operating Profit': 687, 'OPM %': 8, 'Other Income': 240, Interest: 516, Depreciation: 1339, 'Profit before tax': -928, 'Tax %': -11, 'Net Profit': -776, 'EPS in Rs': -6.36 },
};

function dropCols(S, tabs, test) {
  const dropped = [];
  for (const t of tabs) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => test(p) && dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
    for (const par of Object.values(S.schedules?.[t] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (test(p)) delete item[p];
  }
  return dropped;
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ABFRL.patch.js: history from FY25 (post-demerger perimeter); FY25-26 P&L on company continuing-operations lines; Net Profit = owners\' share.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  keep.original.annual = { periods: pl.periods.slice(), rows: JSON.parse(JSON.stringify(pl.rows)) };
  keep.dropped = [...dropCols(S, ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios'], DROP_Y), ...dropCols(S, ['quarters'], DROP_Q)];
  for (const [per, vals] of Object.entries(PL)) {
    const j = pl.periods.indexOf(per); if (j < 0) throw new Error(`ABFRL patch: no ${per} column`);
    for (const [k, v] of Object.entries(vals)) if (pl.rows[k]) pl.rows[k][j] = v;
  }
  const j25 = pl.periods.indexOf('Mar 2025'), j26 = pl.periods.indexOf('Mar 2026');
  if (pl.rows['Sales growth']) { pl.rows['Sales growth'][j25] = null; pl.rows['Sales growth'][j26] = 11; }
  const sch = S.schedules?.['profit-loss'] || {};
  if (sch['Other Income']?.['Other income normal']) { sch['Other Income']['Other income normal']['Mar 2025'] = 196; sch['Other Income']['Other income normal']['Mar 2026'] = 310; }
  if (sch['Net Profit']?.['Profit for EPS']) { sch['Net Profit']['Profit for EPS']['Mar 2025'] = -544; sch['Net Profit']['Profit for EPS']['Mar 2026'] = -776; }
  // Quarterly net profit on the owners' share (Screener "Profit for EPS")
  const Q = S.tables.quarters, pfe = S.schedules?.quarters?.['Net Profit']?.['Profit for EPS'];
  if (Q && pfe) { keep.original.quartersNetProfit = Q.rows['Net Profit'].slice(); Q.rows['Net Profit'] = Q.periods.map((p, i) => (typeof pfe[p] === 'number' ? pfe[p] : Q.rows['Net Profit'][i])); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ABFRL', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'quarters']) console.log(t, S.tables[t].periods.join(', '));
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Net Profit', 'EPS in Rs']) console.log(k.padEnd(20), S.tables['profit-loss'].rows[k].join(' | '));
  console.log('Q net profit', S.tables.quarters.rows['Net Profit'].join(' | '));
}

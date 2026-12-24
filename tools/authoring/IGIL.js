// Authoring source for the International Gemological Institute (IGI) initiating-coverage report (as of 30-Sep-2026; results basis
// Q1FY27 = Apr-Jun 2026). Part A (this file): chapters built on reported financials (Screener consolidated; IGIL.patch.js turns the
// 15-month FY26 into the twelve months Apr-2025 to Mar-2026 and drops the India-only years before CY2023). Part B (IGIL.research.js
// + part2-4b, shared IGIL.ctx.js / IGIL.mult.js) adds the research chapters. IGIL.val.js first syncs the derived multiples.
// Usage: node tools/authoring/IGIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IGIL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/IGIL.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IGIL: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SRC ={ co: 'Company filings, Screener.in (consolidated), GAM Research' };

function partA() {
  const X = require('./IGIL.ctx');
  const { A, F, n0, n1, n2, ai, fin, Y26, SA, C } = X;
  const at = (k, y) => A[k][ai(y)];
  const S = fin('sales'), P = fin('pat'), E = fin('ebitdaMargin');
  const yrs = ['Dec23', 'Dec24', 'FY26'], yl = { Dec23: 'CY2023', Dec24: 'CY2024', FY26: 'FY26 (Apr-Mar)' };
  const fm = Y26.fifteenMonths;
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ~20% a year since CY2023 with a ~60% EBITDA margin; profit compounding faster than revenue`,
    blocks: [
      { p: `IGI's history as a listed group is short and awkward. The group took its present shape in Dec-2024, when the IPO money bought the Belgium and Netherlands businesses from Blackstone, and the reporting year then moved from calendar years to April-March through a 15-month year (Jan-2025 to Mar-2026). We show CY2023 and CY2024 (both include the bought businesses, restated) and **FY26 = the twelve months Apr-2025 to Mar-2026**, built from the four reported quarters. On that basis revenue went from ₹${n0(at('sales', 'Dec23'))} cr (CY2023) to ₹${n0(at('sales', 'Dec24'))} cr (CY2024, +${n0(A.salesGrowth[ai('Dec24')])}%) and ₹${n0(at('sales', 'FY26'))} cr (FY26). Like for like, Apr-2025 to Mar-2026 was +${n1((SA[2].rev / 1079.9 - 1) * 100)}% on the twelve months before (₹1,080 cr from the quarterly decks). The EBITDA margin (before other income) moved from ${n1(at('ebitdaMargin', 'Dec23'))}% to ${n1(at('ebitdaMargin', 'FY26'))}%: the fee per report fell in 2024 and the labs absorbed it with volume.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'Dec23'))} cr (CY2023) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'all', source: SRC.co + '. Dec23/Dec24 = calendar years; FY26 = Apr-2025 to Mar-2026; GAM estimates FY27-29E' },
        { type: 'column', title: `Net profit: ₹${n0(at('pat', 'Dec23'))} cr to ₹${n0(F.pat[2])} cr (FY29E)`, unit: 'Net profit (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: 55% to ~60%, ~62% by FY29E on our numbers', unit: 'EBITDA margin (%), excl. other income', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: SRC.co + '; GAM estimates FY27-29E' },
        { type: 'column', title: `Reports issued: ${SA[0].reports} m (CY2024) to ${SA[2].reports} m (FY26)`, unit: 'Reports (million)', x: ['CY2024', 'CY2025', 'FY26 (Apr-Mar)', '15M FY26'], series: [{ name: 'Reports', values: [SA[0].reports, SA[1].reports, SA[2].reports, X.SG.fifteenMonths.reports], fmt: 'n2' }], labels: 'all', source: 'Company presentations (27-Jan-2026, 20-May-2026); FY26 = sum of quarters' },
      ] },
      { exhibit: { type: 'table', title: 'Growth and returns (₹ crore)', head: ['', ...yrs.map(y => yl[y]), '15M FY26 (audited)'], rows: [
        ['Revenue', ...yrs.map(y => n0(at('sales', y))), n0(fm.revenue / 10)],
        ['EBITDA margin (excl. other income)', ...yrs.map(y => `${n1(at('ebitdaMargin', y))}%`), `${n1(fm.ebitda / fm.revenue * 100)}%`],
        ['Depreciation and amortisation', ...yrs.map(y => n0(at('dep', y))), '56'],
        ['Other income', ...yrs.map(y => n0(at('otherIncome', y))), n0(fm.otherIncome / 10)],
        ['Net profit', ...yrs.map(y => n0(at('pat', y))), n0(fm.pat / 10)],
        ['EPS (₹)', ...yrs.map(y => n2(at('eps', y))), n2(fm.epsBasic)],
        ['ROE (on average equity)', '–', '–', `${n1(at('roe', 'FY26'))}%`, '–'],
      ], source: SRC.co + '. CY2023 EPS is the reported basic EPS on pre-IPO shares; ROE for CY2023-24 is not meaningful (equity was negative at Dec-2023 after the common-control purchase was recorded). FY26 ROE uses Dec-2024 and Mar-2026 equity.' } },
      { callout: `**Our view:** a toll on the diamond trade's paperwork that compounds. Profit rose faster than revenue (CY2024 +${n0((SA[0].pat / 330.8 - 1) * 100)}%, CY2025 +${n0((SA[1].pat / SA[0].pat - 1) * 100)}%) because labs, graders and schools are a mostly fixed cost. We forecast EPS growth of ${n0(X.epsCagrFwd)}% a year to FY29E (₹${n2(A.eps[X.b])} → ₹${n2(F.eps[2])}). The weak spot is price: average realisation per report fell from ₹${n0(SA[0].arp)} (CY2024) to ₹${n0(SA[1].arp)} (CY2025) before recovering to ₹${n0(C.q1fy27.arpRs)} in Q1FY27, partly through AGL.` },
    ],
  };
  const yc = ['Dec23', 'Dec24', 'FY26'];
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Asset-light and cash-rich: ~₹800 cr of deposits, no debt, a ~38% payout, and a small first acquisition',
    blocks: [
      { p: `IGI needs little capital: capex was ₹${n0(at('capex', 'Dec23'))} cr in CY2023, ₹${n0(at('capex', 'Dec24'))} cr in CY2024 and ₹${n0(at('capex', 'FY26'))} cr in the 15 months to Mar-2026, against operating cash of ₹${n0(at('cfo', 'FY26'))} cr in those 15 months (Screener). The IPO raised ₹1,475 cr of fresh money, of which ₹1,300 cr went straight to the promoter for the Belgium and Netherlands businesses (a related-party purchase disclosed in the offer document) and the rest to general purposes. Since then cash has built up: ₹${n0(C.balanceMar26.grossCashMn / 10)} cr of cash and deposits at Mar-2026 and no borrowings (lease liabilities only). Dividends: ₹5.00 a share for the 15-month year (two interims of ₹2.50). The first acquisition as a listed company was small: AGL (US coloured-stone lab) for US$13.2 m, completed 10-Feb-2026.` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore (FY26 column = 15 months)', x: ['CY2023', 'CY2024', '15M FY26'], series: [{ name: 'Cash from operations', values: yc.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Capex', values: yc.map(y => at('capex', y)), fmt: 'num' }, { name: 'Dividends paid', values: yc.map(y => at('dividendsPaid', y)), fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow (consolidated). The FY26 cash flow is the audited 15-month statement; no 12-month version is published.' },
        { type: 'column', title: `Gross cash: ₹${n0(C.balanceMar26.grossCashMn / 10)} cr at Mar-26, ~₹${n0(X.grossEnd[2])} cr by Mar-29E`, unit: '₹ crore', x: ['Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Cash and bank deposits', values: [Math.round(C.balanceMar26.grossCashMn / 10), ...X.grossEnd.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR 2025-26 notes 10, 15-16; GAM engine path (net cash + leases) at a 38% payout' },
      ] },
      { callout: `**The capital question:** on our numbers IGI generates ₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr of free cash a year in FY27-29E and pays out ~38% of profit, so cash keeps piling up (~₹${n0(X.grossEnd[2])} cr by Mar-29E) and dilutes ROE. Three uses are possible: more acquisitions (management wants to take AGL global), higher dividends, or buybacks. A private-equity owner usually favours payouts before it sells; we assume the 38% payout and no further deals.` },
    ],
  };
  return { financials, capital, at };
}
module.exports = { RD, SRC, partA };

if (require.main === module) {
  require('./IGIL.val').syncMultiples();
  const pa = partA(), pb = require('./IGIL.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'IGIL.research.js')) ? require('./IGIL.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'IGIL', listing: 'NSE: IGIL · BSE: 544311', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Commercial services (Gem certification)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}

// Lodha Developers report, part B-4: competitive position (moat scorecard) and earnings quality.
const X = require('./LODHA.ctx');
const { C, D, A, F, Q, n0, n1, n2, b, sh } = X;
const f26 = C.fy26, q1 = C.q1fy27, H = C.history6y, S = C.snapshot, cr = v => v * 100, OI = f26.otherIncomeSplit;
const roe = i => A.pat[i] / ((A.netWorth[i] + A.netWorth[i - 1]) / 2) * 100, mk = q1.byMarketPreSalesBn;
const exc = [['FY21', 456], ['FY23', 1058], ['FY24', 90]];

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a trusted name, cheap money and land others cannot buy',
  blocks: [
    { p: 'Building homes is not a business with natural barriers: anyone with land and a loan can try. What separates builders in India is whether buyers trust them to finish, whether lenders trust them with cheap money, and whether landowners bring them projects. Lodha scores well on all three today. Five years ago it did not, which is a reminder that these advantages are earned each cycle.' },
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and buyer trust', `Pre-sales up from ₹${n0(cr(H.preSalesBn[0]))} cr to ₹${n0(cr(H.preSalesBn[5]))} cr in five years; ${n0(f26.handoverUnits)} homes handed over in FY26; branded builders are gaining share in MMR. We have no independent measure of the price premium Lodha gets`, 'GREEN'],
      ['Land', `About ${n0(S.landAcresPalavaUpperThane)} acres at Palava and Upper Thane, already owned; projects with about ₹${n0(cr(S.unsoldGdvBn))} cr of unsold sales value. Landowners signed ${f26.businessDev.projects} new projects with it in FY26`, 'GREEN'],
      ['Cost of money', `Rated ${S.rating.split(';')[0]}; average cost of debt ${q1.avgCostOfDebtPct}%; net debt ${n2(q1.netDebtToEquity)} times equity`, 'GREEN'],
      ['Execution', 'Builds its own projects as general contractor. Construction cost up under 3% a year since April 2022 on its own index', 'GREEN'],
      ['Geographic spread', `MMR was ${n0(mk.MMR / q1.preSalesBn * 100)}% of Q1FY27 pre-sales. Pune and Bengaluru are growing but small; NCR has not started`, 'AMBER'],
      ['Returns on equity', `${n1(roe(b))}% in FY26 (${n1(roe(b - 1))}% in FY25). Management's aim is 20%. A business with a strong moat and little debt should earn more than this; the land held for the long term is part of the reason it does not`, 'AMBER'],
      ['Pricing power', `Prices rose about ${q1.priceGrowthPct}% in Q1FY27; guidance is ${C.guidance.priceGrowth}. Enough to cover cost inflation, no more`, 'AMBER'],
    ], source: 'Annual report FY26; Q1FY27 presentation and call; GAM Research' } },
    { pair: [
      { type: 'column', title: 'Margin, as management measures it, has held in a 31-36% band', unit: 'Adjusted EBITDA margin (%)', x: H.years.slice(1), series: [{ name: 'Adjusted EBITDA margin', values: H.adjEbitdaMarginPct.slice(1), fmt: 'pct' }], labels: 'all', source: 'Annual report FY26. Adds back interest charged to project cost' },
      { type: 'column', title: 'New projects signed each year', unit: 'Sales value of projects added (₹ crore)', x: H.years.slice(1), series: [{ name: 'Sales value added', values: H.businessDevGdvBn.slice(1).map(cr), fmt: 'num' }], labels: 'all', source: 'Annual report FY26; Emkay Global (28-Jul-2026) for older years' },
    ] },
    { p: '**What could erode it.** A failed or badly delayed project would hurt the name quickly; the brand is only as good as the last handover. Other large listed builders compete for the same landowners. And the move into NCR pits Lodha against established local names in a market it does not know.' },
    { callout: '**Verdict: GREEN, with a caveat.** Lodha has the three things that matter for a home builder and has them in the largest housing market in India. The caveat is returns: 16% on equity is good, not exceptional, and the plan to put ₹12,000-13,000 cr into rental assets will hold returns down before it lifts them.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, conservative on interest, but profit runs far ahead of audited cash flow',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'What we found', 'Score'], wide: [1], rows: [
      ['Audit opinion', 'MSKA & Associates LLP; no qualification in the FY26 report', 'GREEN'],
      ['Interest added to project cost', `₹${n0(f26.financeCostToProjects)} cr of ₹${n0(f26.financeCostGross)} cr gross interest in FY26 (${n0(f26.financeCostToProjects / f26.financeCostGross * 100)}%). Most interest goes through profit`, 'GREEN'],
      ['Staff cost added to project cost', `₹${n0(f26.employeeToProjects)} cr of ₹${n0(f26.employeeGross)} cr (${n0(f26.employeeToProjects / f26.employeeGross * 100)}%). Reasonable for a company that builds with its own staff, but it does move cost from this year to later ones`, 'AMBER'],
      ['Profit against cash flow', `Net profit ₹${n0(f26.pat)} cr; audited cash flow from operations ₹${n0(f26.cfo)} cr (FY25: ₹${n0(A.pat[b - 1])} cr and ₹${n0(f26.cfoFy25)} cr). The gap is mostly ₹${n0(cr(f26.mgmtCashFlowBn.growthInvestDevCo))} cr paid for land and approvals on new projects`, 'AMBER'],
      ['Company-defined measures', '"Adjusted EBITDA", "embedded EBITDA margin" and "operating cash flow" are all management definitions and all flatter than the audited lines. From Q1FY27 management asks to be judged on audited profit after tax', 'AMBER'],
      ['Other income', `₹${n0(f26.otherIncome)} cr, ${n0(f26.otherIncome / f26.pbt * 100)}% of profit before tax: interest ₹${n0(OI.interestIncome[0])} cr, fair-value gains ₹${n0(OI.fairValueGains[0])} cr, profit on sale of investments ₹${n0(OI.profitOnSaleOfInvestments[0])} cr`, 'GREEN'],
      ['One-off items', `Exceptional losses of ${exc.map(([y, v]) => `₹${n0(v)} cr in ${y}`).join(', ')} (Screener). None in FY25 or FY26`, 'GREEN'],
      ['Tax', `${n1(f26.tax / f26.pbt * 100)}% of profit before tax in FY26 against a 25.2% statutory rate; some subsidiaries carry past losses. We forecast ${X.AS.taxRate}%`, 'GREEN'],
      ['Inventory moved to rental assets', `₹${n0(f26.transferToInvestmentProperty)} cr transferred from inventories to investment property in FY26: buildings Lodha will now keep and rent`, 'AMBER'],
      ['Contingent liabilities', `₹${n0(f26.contingentLiabilities)} cr of claims not acknowledged as debt (consolidated), under 1% of equity. The note excludes litigation whose outcome cannot be estimated`, 'GREEN'],
    ], source: 'Annual report FY26 (auditor\'s report; notes on finance costs, employee costs, other income, inventories and contingent liabilities); Screener.in' } },
    { pair: [
      { type: 'column', title: 'Profit and audited operating cash flow', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Net profit', values: [A.pat[b - 1], A.pat[b]], fmt: 'num' }, { name: 'Cash flow from operations (audited)', values: [f26.cfoFy25, f26.cfo], fmt: 'num' }], labels: 'all', source: 'Annual report FY26. Cash flow is after land and approval payments for new projects' },
      { type: 'column', title: 'Finished homes waiting for buyers have fallen', unit: 'Finished stock in inventories (₹ crore)', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Finished stock', values: [f26.finishedStockFy25, f26.finishedStock], fmt: 'num' }], labels: 'all', source: 'Annual report FY26, inventories note' },
    ] },
    { p: `**The cash question is about choices, not accounting.** Lodha collected ₹${n0(cr(f26.mgmtCashFlowBn.collections))} cr in FY26 and spent ₹${n0(cr(f26.mgmtCashFlowBn.construction))} cr on construction. What kept audited cash flow low was ₹${n0(cr(f26.mgmtCashFlowBn.growthInvestDevCo))} cr spent on new projects, in a year when it signed 2.4 times the projects it had planned. That spending is a decision, and management says it will now fall. We would treat two more years of profit growing without cash as a warning; one year of heavy buying after four years of debt reduction is not.` },
    { p: `**A point for the reader of book value.** Our target rests on book value, so what goes into it matters. Inventories of ₹${n0(f26.inventories)} cr include ₹${n0(f26.landAndWip)} cr of land and work in progress, carried at cost including the staff cost and interest added above. Finished stock is ₹${n0(f26.finishedStock)} cr, down from ₹${n0(f26.finishedStockFy25)} cr, so there is no sign of unsold completed homes piling up.` },
    { callout: '**Verdict: GREEN.** The audit is clean, little interest is hidden in inventory and one-offs have stopped. The amber items are disclosed and explained. Read profit together with audited cash flow, and read management\'s own measures as its opinion.' },
  ],
};
module.exports = { moat, quality };

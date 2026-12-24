// Authoring source for the United Breweries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file):
// chapters built on reported financials (Screener consolidated; no patch needed: Net Profit = attributable profit) plus the
// main writer. Part B (UBL.research.js + part2-6, shared UBL.ctx.js) adds the research chapters, cover, rating and notes.
// Usage: node tools/authoring/UBL.js
const fs = require('fs');
const path = require('path');
// Guard (as TCS.js): after the initiation as-of, never rewrite the published 30-Sep-2026 text (tools/publish.js runs this file).
if (JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'UBL', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('UBL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./UBL.ctx');
const { C, F, A, n0, n1, pc, SA, SQ, FY26, FY25, Q1, pre, cagr, ix } = X;
const RD = X.RD;
const SRC = { co: 'United Breweries results; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const ns = FY26.netSales, mat = (5004.44 + 304.77 - 132.22) / ns * 100, emp = (558.36 + 198.52) / ns * 100, oth = 2493.51 / ns * 100;
const cost = [['Materials (barley malt, glass, cans, packing)', mat], ['Other expenses (freight, A&P, power, contract brewing)', oth], ['Staff (incl. contract labour)', emp], ['EBITDA (excl. other income)', 100 - mat - oth - emp]];
const yrs = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], y4 = fy => 2000 + +fy.slice(2);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Seven years, no profit growth: net sales from ₹${n0(A.sales[ix('FY19')])} cr (FY19) to ₹${n0(A.sales[ix('FY26')])} cr (FY26), but EBITDA from ₹${n0(A.ebitda[ix('FY19')])} cr to ₹${n0(A.ebitda[ix('FY26')])} cr and EPS before one-offs from ₹${n1(pre[2019])} to ₹${n1(pre[2026])}`,
  blocks: [
    { p: `United Breweries sold ~207 million cases of beer in FY26, about 7% more than in FY24 (193 million), and its net sales (after excise) grew ${n1(cagr(A.sales[ix('FY19')], A.sales[ix('FY26')], 7))}% a year over seven years. Profit did not follow. EBITDA (excluding other income) was ₹${n0(A.ebitda[ix('FY19')])} cr in FY19 at a ${n1(A.ebitdaMargin[ix('FY19')])}% margin; it collapsed in the COVID year (₹${n0(A.ebitda[ix('FY21')])} cr), recovered only to ₹${n0(A.ebitda[ix('FY26')])} cr in FY26 at ${n1(A.ebitdaMargin[ix('FY26')])}%, and has sat between 8% and 9.5% for four years. The reasons are the same each year: glass, barley and can costs rise faster than states approve price increases; more volume comes from contract brewers and low-price states; and the company has spent on brands, coolers and a network rebuild. EPS before exceptional items was ₹${n1(pre[2019])} in FY19 and ₹${n1(pre[2026])} in FY26. Reported FY26 EPS of ₹${FY26.eps} includes a ₹${n1(FY26.excLandGain)} cr gain on selling land, less ₹${n1(-FY26.excLabourCodes)} cr for the new labour codes.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[ix('FY26')])} cr (FY26); ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Net revenue after excise (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 17.6% (FY19) to 8-9% since FY23; we model 8.8% → 11.5%', unit: 'EBITDA margin excl. other income (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 net sales went (standalone)', unit: 'FY26, % of net sales', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => Math.round(c[1] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA (excl. other income)', source: 'FY26 audited results (q4r): cost of materials + traded goods + inventory change; employee + contract staff; other expenses' },
      { type: 'column', title: `EPS before one-offs: ₹${n1(pre[2019])} (FY19), ₹${n1(pre[2021])} (FY21), ₹${n1(pre[2026])} (FY26); reported EPS carries land gains and severance`, unit: 'EPS (₹, on 26.44 cr shares)', x: yrs, series: [{ name: 'Reported', values: yrs.map(y => A.eps[ix(y)]), fmt: 'n1' }, { name: 'Before exceptional items', values: yrs.map(y => Math.round(pre[y4(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (EPS; profit excluding exceptional items); GAM (UBL.mult.js)' },
    ] },
    { exhibit: { type: 'table', title: 'FY25 → FY26 (₹ crore, standalone)', head: ['', 'FY25', 'FY26', 'Change', 'Note'], wide: [4], rows: [
      ['Gross revenue (incl. excise)', n0(FY25.grossRevenue), n0(FY26.grossRevenue), pc((FY26.grossRevenue / FY25.grossRevenue - 1) * 100), 'Excise collected for the states fell from 54% to 47% of gross: state tax and selling-model changes'],
      ['Net sales', n0(FY25.netSales), n0(ns), pc((ns / FY25.netSales - 1) * 100), `Volume ~207 mn cases (+1.4% on quarterly data; the Board's report says +3%); Q2 and Q4 sales −3%`],
      ['EBITDA (company, incl. other income)', n0(FY26.ebitdaCompanyFY25), n0(FY26.ebitdaCompany), pc((FY26.ebitdaCompany / FY26.ebitdaCompanyFY25 - 1) * 100), 'Excl. other income: ₹841 cr → ₹806 cr (Screener, consolidated); margin 9.4% → 8.7%'],
      ['Other income', n1(FY25.otherIncome), n1(FY26.otherIncome), pc((FY26.otherIncome / FY25.otherIncome - 1) * 100), `Bank-deposit interest ₹${n1(FY26.oiDepositInterest)} cr; write-backs ₹${n1(FY26.oiWriteBacks)} cr`],
      ['Finance cost', n1(FY25.finance), n1(FY26.finance), pc((FY26.finance / FY25.finance - 1) * 100), `Short-term loans ₹${n0(FY25.borrowings)} cr → ₹${n0(FY26.borrowings)} cr to fund state receivables`],
      ['Depreciation', n1(FY25.dep), n1(FY26.dep), pc((FY26.dep / FY25.dep - 1) * 100), 'Coolers, can lines, leased Ilios brewery (Andhra Pradesh, from May-2025)'],
      ['Exceptional items', n1(FY25.exceptional), n1(FY26.exceptional), '', `FY25 severance; FY26 land gain ₹${n1(FY26.excLandGain)} cr less labour codes ₹${n1(-FY26.excLabourCodes)} cr`],
      { hl: true, cells: ['**Net profit**', `**${n0(FY25.pat)}**`, `**${n0(FY26.pat)}**`, `**${pc((FY26.pat / FY25.pat - 1) * 100)}**`, `**Before exceptional items: ₹${n0(pre[2025] * 26.441)} cr → ₹${n0(pre[2026] * 26.441)} cr (Screener, consolidated)**`] },
    ], source: 'FY26 audited results (5-May-2026); Board\'s report FY26; Screener.in' } },
    { callout: `**Our view:** volume is growing again, and Q1FY27 showed the category can grow double digits when states cut beer taxes. But UBL has not turned volume into profit for seven years, and FY27 starts with a war-driven cost shock. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}, EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}: FY27E roughly flat on FY26's ₹${n1(pre[2026])} before one-offs, then a recovery that only passes FY19's ₹${n1(pre[2019])} in FY29E.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: gross margin swings 41-45% with glass, cans and barley; a ~300bp war hit in Q1FY27 was half recovered; premium is margin-accretive for the first time',
  blocks: [
    { p: `Beer is a low-margin, capital-heavy product: about 56% of UBL's net sales goes on materials (barley malt, hops, glass bottles, cans, crowns, cartons), ${n1(oth)}% on other expenses (freight, power, advertising and promotion, contract-brewing fees) and ${n1(emp)}% on staff. JPMorgan estimates glass and aluminium at 40-50% of cost of goods. UBL reuses returned bottles, so collection rates and "new bottle infusion" matter. States set excise (about two-thirds of the shelf price) and approve the base price UBL may charge, usually once a year. In Q1FY27 the Middle East war raised the cost of packaging, freight, the rupee and export realisations: about 300bp of gross margin, half of it recovered through price rises in 22 states (2.5-3% from July), trade-spend cuts and productivity. Gross margin was ${Q1.grossMargin}% (−155bp) and EBITDA ${n1(Q1.ebitdaExOi / Q1.netSales * 100)}% excluding other income. Management now puts the FY27 war cost at ₹350-400 cr (from ₹400-500 cr). The good news: premium brands turned margin-accretive for the first time in Q1FY27 after localising production.` },
    { pair: [
      { type: 'line', title: 'Gross margin by quarter: 42-45% in FY25-26, 41.0% in Q1FY27', unit: 'Gross margin (% of net sales, standalone)', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMargin), fmt: 'pct' }], labels: 'all', min: 38, max: 47, source: 'Equirus (company data), Q1FY27 presentation' },
      { type: 'column', title: 'EBITDA margin by quarter: summer quarters ~10-11%, the rest 6-11%', unit: 'EBITDA margin excl. other income (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Motilal Oswal (company data); Q1FY27 presentation' },
    ] },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** FY27E carries a net war cost of ~₹175-200 cr (half of ₹350-400 cr recovered) against operating leverage on +10% sales and weak FY26 Q2/Q4 bases. FY28-29E assume part of that cost reverses, premium keeps growing ~18% a year and price rises stick. That is still well below FY18-20's 14-18% and the company's mid-teens ambition (which includes other income). Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n1(F.sales[1] / 100 * 0.74 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.74 / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC };
if (require.main === module) {
  const P2 = require('./UBL.partA2');
  const B = require('./UBL.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'UBL', listing: 'NSE: UBL · BSE: 532478', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}

// OFSS report, part 2: business, history, industry. The AI/cloud question and tailwind test are in part2a; the Oracle
// channel and the revenue streams in part2b.
const X = require('./OFSS.ctx2');
const { C, D, n0, n1, SA, SQ, A26, Q1, FY26, OO, TX, PG, shortName } = X;
const PEERG = ['OFSS', 'INTELLECT', 'NEWGEN', 'TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const pr = (k, base) => n1(A26[k] / base * 100), P26 = A26.products;

const business = {
  id: 'business', nav: 'What OFSS does', kicker: 'The business', title: 'Banking software sold worldwide, mostly through Oracle: 90% products, 10% services, 91% of revenue abroad',
  blocks: [
    { p: `OFSS writes and sells software that runs banks: **Oracle FLEXCUBE / Oracle Banking** (core banking for retail and corporate banks, digital banking, payments, lending, trade and supply-chain finance, treasury), **Oracle Financial Services Analytical Applications** (risk, finance and regulatory reporting such as Basel, IFRS 9 and IFRS 17) and **Financial Crime & Compliance Management** (anti-money-laundering, sanctions, know-your-customer). It earns money four ways: a licence or cloud subscription fee when a bank buys (₹${n0(A26.licence)} cr in FY26, ${pr('licence', P26)}% of products revenue); annual maintenance on licences already sold (₹${n0(A26.maintenance)} cr, ${pr('maintenance', P26)}%); implementation and change work on its products (₹${n0(A26.prodConsulting)} cr, ${pr('prodConsulting', P26)}%); and a separate services business, Oracle Finergy (consulting and business-process services; ₹${n0(A26.services)} cr). Products earned a ${n1(A26.segProducts / A26.products * 100)}% segment margin in FY26 and services ${n1(A26.segServices / A26.services * 100)}%. Only ${FY26.geographyPct.india}% of revenue comes from India; the US is ${FY26.geographyPct.usa}%, Europe ${FY26.geographyPct.europe}%, Asia-Pacific ${FY26.geographyPct.apac}% and the Middle East & Africa ${FY26.geographyPct.mea}%. It spends ~10% of revenue on R&D and had ${n0(FY26.headcountGroup)} employees at Mar-26.` },
    { pair: [
      { type: 'hbar', title: 'Products revenue: half is implementation work', unit: 'Share of FY26 products revenue (%)', x: ['Licence & cloud fees', 'Maintenance', 'Product consulting'], series: [{ name: 'Share', values: [A26.licence, A26.maintenance, A26.prodConsulting].map(v => Math.round(v / P26 * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26 (revenue disaggregation)' },
      { type: 'hbar', title: 'Revenue by region: the US is the largest single market', unit: 'Share of FY26 revenue (%)', x: ['USA', 'Asia-Pacific', 'Middle East & Africa', 'Europe', 'Rest of Americas', 'India'], series: [{ name: 'Share', values: [FY26.geographyPct.usa, FY26.geographyPct.apac, FY26.geographyPct.mea, FY26.geographyPct.europe, FY26.geographyPct.restAmericas, FY26.geographyPct.india], fmt: 'pct' }], labels: 'all', highlight: 'USA', source: 'AR FY26 note 24 (revenue by customer location)' },
    ] },
    { exhibit: { type: 'table', title: 'Scale, clients and channel', head: ['', 'Detail'], wide: [1], rows: [
      ['Revenue', `₹${n0(FY26.revenueRsM / 10)} cr in FY26 (+12.1%); products ₹${n0(FY26.productsRsM / 10)} cr, services ₹${n0(FY26.servicesRsM / 10)} cr; Q1FY27 ₹${n0(Q1.revenueRsM / 10)} cr incl. the ₹935 cr deal licence`],
      ['Profit', `Operating income ₹${n0(FY26.opIncomeRsM / 10)} cr (${FY26.opMarginPct}%); net profit ₹${n0(FY26.patRsM / 10)} cr; EPS ₹${FY26.epsBasic} (company basis)`],
      ['Clients', `Largest customer (Oracle group entities, which resell to end banks) ${FY26.customers.largestPct}% of revenue; top five ${FY26.customers.top5Pct}%; top ten ${FY26.customers.top10Pct}%`],
      ['Order book', `Remaining performance obligations ₹${n0(FY26.rpoRsCr)} cr at Mar-26 (${FY26.rpoNextYearPct}% due within a year); ₹${n0(Q1.rpoRsCr)} cr at Jun-26 (+${Q1.rpoYoYPct}% YoY)`],
      ['People', `${n0(FY26.headcountGroup)} employees (Mar-26; 9,448 at Sep-25); attrition ~9-10%; employee cost ₹${n0(FY26.employeeCostRsM / 10)} cr (45% of revenue)`],
      ['Cloud', 'Oracle Banking cloud services launched in FY26: retail lending servicing, collections, cash management, supply-chain finance, trade finance; cloud fees reported inside licence & cloud fees (not split out)'],
      ['Owner', `Oracle Global (Mauritius), a subsidiary of Oracle Corporation, holds ${C.shares.promoterPctJun26}% (Jun-2026); four of eight directors are Oracle nominees`],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 press releases; AGM (23-Jul-2026) as reported by Choice' } },
  ],
};

const ooRows = [['FY24', 'Interest on income-tax refunds (other income)', OO.FY24.taxRefundInterest], ['FY25', 'Interest on income-tax refunds (other income)', OO.FY25.taxRefundInterest], ['FY26', 'Interest on income-tax refunds (other income)', OO.FY26.taxRefundInterest], ['FY26', 'New Labour Codes past-service cost (employee cost, Q3)', OO.FY26.labourCode], ['FY27 (Q1)', 'Perpetual licence to a US bank (revenue)', OO.FY27.dealLicence], ['FY27 (Q1)', 'Other income linked to the same agreement', OO.FY27.dealOtherIncome], ['FY27 (Q1)', 'Employee severance (employee cost)', OO.FY27.severance]];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Citicorp\'s software unit to Oracle\'s banking-software arm, and a year of one-offs',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1989', 'Incorporated in Mumbai as Citicorp Information Technology Industries, a Citicorp software unit', 'Banking-software roots; FLEXCUBE core banking followed in the 1990s'],
      ['2000-2002', 'Renamed i-flex solutions; listed in India', 'An independent product company with Citigroup as anchor shareholder'],
      ['2005-2008', 'Oracle buys Citigroup\'s stake and becomes the majority owner; renamed Oracle Financial Services Software (2008)', 'Oracle becomes owner and, through its local subsidiaries, the main sales channel'],
      ['FY22-FY26', 'Revenue +9.0% a year in rupees; no acquisitions; dividends ~100% of profit', 'Cash steady at ₹5,100-6,000 cr'],
      ['Apr-2025', 'Jane Murphy (independent director) becomes chair', 'Board chaired by an independent director'],
      ['Nov-2025', 'India\'s New Labour Codes notified', '₹77 cr one-time charge in Q3FY26 employee cost'],
      ['Oct-2025, Apr-2026', 'Two interim dividends, ₹130 and ₹270 (record dates 3-Nov-2025 and 7-May-2026)', '₹400 for FY26, 132% of EPS'],
      ['26-Mar-2026', 'Agreement with a US-headquartered global bank: perpetual licence (~US$100 m), transition services and personnel transfer, superseding all its existing contracts', '₹935 cr licence revenue, ₹19 cr other income and ₹178 cr severance in Q1FY27'],
      ['22/23-Jul-2026', 'Q1FY27 results; MD & CEO Makarand Padalkar resigns; CFO Vinay Ketkar becomes MD & CEO and Manish Bhandari CFO from 24-Jul', 'Revenue +69%, net profit +121% YoY'],
    ], source: 'Company history; AR FY26; exchange filings as summarised by press (26-Mar-2026, 23-Jul-2026); Q1FY27 press release' } },
    { exhibit: { type: 'table', title: 'One-off items in reported profit (₹ crore; stripped from EPS in our valuation history)', head: ['Year', 'Item', 'Pre-tax', `After tax (at ${OO.taxRate}%)`], wide: [1], rows: ooRows.map(([y, w, v]) => [y, w, n1(v), n1(v * TX)]), source: 'AR FY23 (no refund interest in FY22-23), AR FY25 and AR FY26 (note 18, note 34); Q1FY27 results filing via DSIJ (23-Jul-2026)' } },
    { callout: `**Reading the numbers:** Screener shows no exceptional items for OFSS; the one-offs above sit inside revenue, employee cost and other income. Screener's EPS uses shares in issue (₹303.25 for FY26), the company's weighted shares (₹${FY26.epsBasic}). Our valuation history uses EPS before the items above, and the FY27E forecast includes them (FY27E EPS before one-offs ₹${n1(X.EPS27ADJ)} vs ₹${n1(X.eps[0])} reported).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking software: a slow, sticky market moving to the cloud, with AI lowering the cost of building',
  blocks: [
    { p: `Banks replace core systems rarely (a core-banking change is a multi-year programme), so the market grows slowly and vendors live off maintenance and change work on a large installed base. New spending comes from digital channels, payments modernisation, regulation (risk, anti-money-laundering, accounting standards) and, increasingly, moving to vendor-run cloud services. ${D.industry.competitors} There is no listed Indian peer of comparable size: Intellect Design Arena (₹3,038 cr FY26 revenue) and Newgen Software (₹1,574 cr) are the nearest Indian product companies; Infosys Finacle and TCS BaNCS sit inside much larger services firms.` },
    { exhibit: { type: 'table', title: 'Forces acting on banking software (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for OFSS'], wide: [2], rows: D.industry.themes, source: 'AR FY26; OFSS press releases; GAM Research' } },
    { pair: [
      { type: 'hbar', title: 'FY23-26 revenue growth: OFSS ~10% a year, mid-pack', unit: 'Revenue growth, FY23-26, a year (₹, %)', x: PEERG.map(shortName), series: [{ name: 'CAGR', values: PEERG.map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'OFSS', source: 'Screener.in (consolidated; Coforge and LTM include acquisitions)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: OFSS earns twice the services firms', unit: 'EBITDA margin, FY26 (%)', x: PEERG.map(shortName), series: [{ name: 'Margin', values: PEERG.map(s => X.P[s].ebitdaMargin), fmt: 'pct' }], labels: 'all', highlight: 'OFSS', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

module.exports = { business, history, industry, ...require('./OFSS.part2a'), ...require('./OFSS.part2b') };

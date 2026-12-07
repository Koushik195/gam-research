// Vodafone Idea report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./IDEA.ctx');
const { C, D, QS, Q1, Q1Y, n0, n1, price, cashEb, F } = X;
const BU = C.business;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s third mobile operator: 193 mn customers, strong in the west and south, thin in the east',
  blocks: [
    { p: `Vodafone Idea ("Vi") was formed on 31-Aug-2018 when Vodafone India merged with Idea Cellular. It sells mobile voice and data (prepaid and postpaid, 2G/4G/5G) in all 22 service areas, plus enterprise connectivity, IoT (it leads in connected cars), cloud and security services, and content through the Vi app. It owns ~8,030 MHz of spectrum, 351,000+ km of fibre and ~209,000 unique sites, but not towers: it rents them, mainly from Indus Towers, so tower rentals sit in lease liabilities. At Jun-2026 it had ${n1(Q1.subs)} mn customers, ${n1(Q1.subs4g)} mn on 4G/5G (67%), a customer ARPU of ₹${Q1.arpu} a month and 5G live in 200+ cities across its 17 priority circles.` },
    { pair: [
      { type: 'column', title: 'Revenue share is concentrated: Vi\'s share of industry revenue by circle, Q1FY27', unit: 'Vi share of adjusted gross revenue (%)', x: ['Mumbai', 'Kerala', 'Gujarat', 'Haryana', 'Kolkata', 'Maharashtra', 'Delhi', 'UP West', 'UP East', 'Punjab', 'W Bengal', 'Tamil Nadu', 'MP', 'Rajasthan', 'AP', 'Karnataka', 'Bihar'], series: [{ name: 'Share', values: [33, 32, 27, 25, 22, 21, 21, 21, 16, 16, 15, 14, 14, 11, 10, 9, 6], fmt: 'pct0' }], labels: 'all', source: 'Investor presentation Sep-2026 p.9 (ApGR market share, Q1FY27)' },
      { type: 'column', title: 'Data use per day up 41% in two years', unit: 'Data traffic (PB a day)', x: QS.map(q => q.q), series: [{ name: 'PB/day', values: QS.map(q => q.data), fmt: 'n1' }], labels: 'all', source: 'Investor presentation Sep-2026 p.17' },
    ] },
    { exhibit: { type: 'table', title: 'The 1-2-3 plan (FY27-FY29) and where it stood on 30-Sep-2026', head: ['Target', 'What management promised', 'Where it stood'], wide: [1, 2], rows: [
      ['Sustained subscriber additions', '4G at par with rivals in 17 circles (55,000-57,000 more 4G sites in ~18 months); 86,000-90,000 5G sites', `First positive quarter (Q1FY27: ${n1(Q1.subs)} mn vs ${n1(QS[QS.length - 2].subs)} mn); ~3,500 4G sites a month planned; 16,000+ 5G sites`],
      ['Double-digit revenue growth', '~16.8% CAGR in the plan, incl. price corrections', `Q1FY27 +${C.q1fy27.revenueYoY}% YoY with no tariff increase`],
      ['3x cash EBITDA', 'From ₹9,217 cr (FY26) to ~₹27,600 cr by FY29', `Q1FY27 ₹${n0(Q1.cashEbitda)} cr (+13.5% YoY); we forecast ~₹${n0(Math.round(cashEb[2] / 100) * 100)} cr in FY29E`],
      ['₹45,000 cr of capex', 'Funded by EBITDA, a ₹25,000 cr term loan and ₹10,000 cr of non-fund facilities', '₹9,000-9,100 cr of orders placed; first ₹6,400 cr tranche (incl. warrants); SBI consortium not closed'],
    ], source: 'Q4FY26 call (18-May-2026); Q1FY27 call (11-Aug-2026); Sep-2026 investor presentation; GAM estimates' } },
    { callout: '**So what:** Vi is a large, sub-scale network trying to catch up after five years of under-investment. Each new site lowers churn and lifts ARPU in that area, but the gap with Jio and Airtel is still wide, and the plan is only fully funded if the bank loan closes and tariffs rise.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a merger of equals to a state-backed survivor: ₹53,000 cr of dues became government equity',
  blocks: [
    { exhibit: { type: 'table', title: 'What happened, and what it did to the numbers', head: ['Date', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Aug-2018', 'Vodafone India and Idea Cellular merge', 'Shares rise from ~720 cr to ~2,875 cr; Vodafone and ABG become joint promoters'],
      ['Oct-2019 / Sep-2020', 'Supreme Court upholds DoT\'s wide definition of AGR, then allows 10 years to pay', 'FY20 loss ₹73,878 cr (₹38,070 cr of exceptional charges); AGR moves into borrowings as a deferred payment from FY21'],
      ['Sep-2021', 'Telecom reform package: 4-year moratorium on spectrum and AGR dues, option to convert the interest into equity', 'Cash outflow deferred to FY26; interest keeps accruing into the debt'],
      ['7-Feb-2023', 'Government allotted 1,613.3 cr shares at ₹10 for ₹16,133 cr of interest', 'Government becomes the largest holder (~33%); debt −₹16,133 cr'],
      ['23-Apr-2024', 'FPO of ₹18,000 cr at ₹11 (1,636.4 cr shares); preferential issues to ABG (₹2,075 cr) and to Nokia/Ericsson in 2024', 'Funds the first real capex cycle since the merger; government diluted to ~24%'],
      ['30-Mar-2025', 'DoT converts ₹36,950 cr of spectrum auction dues into 3,695 cr shares at ₹10 (allotted Apr-2025)', 'Government 49%; promoters 25.6%; finance cost falls ~₹3,000 cr a year'],
      ['27-Oct / 3-Nov-2025', 'Supreme Court orders allow the government to reconsider Vi\'s AGR dues (Vi had challenged an additional demand)', 'Opens the door to the reassessment'],
      ['31-Dec-2025', 'Cabinet freezes AGR dues at ₹87,695 cr, payable FY32-FY41, subject to reassessment; Vodafone and Vi amend the CLAM settlement', 'Stock fell ~11% that day, to ₹10.78 (IANS)'],
      ['30-Apr-2026', 'DoT committee finalises AGR dues at ₹64,046 cr (as of 31-Dec-2025): ₹100 cr a year FY32-35, then ₹10,608 cr a year FY36-41', 'Liability of ₹80,502 cr replaced by its present value of ₹24,880 cr: ₹55,622 cr gain in Q4FY26'],
      ['May-Jun 2026', 'K M Birla becomes chairman; ABG takes 430 cr warrants at ₹11 (₹4,730 cr); CRISIL A-, ICRA A-', `Up to 4% dilution; ₹1,183 cr received in June`],
    ], source: 'AR FY26 (4-Aug-2026) note 3 (AGR rulings of 24-Oct-2019, 1-Sep-2020, 27-Oct-2025, 3-Nov-2025) and board report; Q4FY26 call (18-May-2026); IANS and Business Standard (31-Dec-2025); Business Standard (31-Dec-2025, 9-Apr-2025, 22-Apr-2024); Business Today (7-Feb-2023); Screener.in' } },
    { callout: `**What it means for the numbers:** shares outstanding went from 2,874 cr (Mar-2021) to 10,834 cr (Mar-2025), a 3.8x increase, as the state and the FPO recapitalised the company; we add the 430 cr warrants (11,264 cr diluted). Borrowings fell from ₹2.44 lakh cr (Mar-24) to ₹1.93 lakh cr (Mar-26) without any cash repayment of government dues. Every past rescue has been paid for partly by existing shareholders: that is the pattern to expect if cash runs short again in FY29-FY30.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A three-player market where two players set the price and Vi follows',
  blocks: [
    { p: `${D.industry.structure} Jio and Airtel have been adding customers and building 5G for three years; Vi has been losing customers until early 2026 and is only now spending. ${D.industry.pricing} ${D.industry.growth}` },
    { exhibit: { type: 'table', title: 'Telecom peers at the 30-Sep-2026 close (Screener, trailing)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', '5-yr median (x)', 'Move'], rows: X.PEERS.map(p => [p.symbol === 'IDEA' ? '**Vodafone Idea**' : X.shortName(p.symbol) + (X.SET.includes(p.symbol) ? '' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), X.EVMED5[p.symbol] ? n1(X.EVMED5[p.symbol]) : '–', X.evMove[p.symbol] != null ? X.pc1(X.evMove[p.symbol]) : '–']), source: 'Screener.in; trailing EV/EBITDA at the NSE close on 30-Sep-2026; five-year median from 30-Sep-2021 (Bharti Hexacom since its Apr-2024 listing). Reliance Jio is not listed.' } },
    { callout: '**So what:** in this market, price leadership belongs to Jio and Airtel. Vi benefits most from any tariff increase in percentage terms, because its costs are largely fixed, but it cannot start one: it needs the other two to move. In Aug-2026 they moved in opposite directions (Airtel withdrew its cheapest plan; Jio offered to freeze members\' plans for a year).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s telecom tailwinds reach Vi\'s shareholders? Revenue yes; equity value only after the debts are served',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Vi?', 'Evidence'], wide: [2], rows: [
      ['Data use growing ~25-30% a year', 'Yes', `Vi traffic ${n1(Q1Y.data)} → ${n1(Q1.data)} PB/day (Q1FY26 to Q1FY27); usage per 4G/5G customer 21.7 GB a month`],
      ['Smartphone upgrades (2G → 4G/5G)', 'Yes, more than rivals', '34% of Vi customers are still on 2G; an upgrade adds ₹230-240 to ARPU (CEO, 11-Aug-2026)'],
      ['Tariff increases', 'Yes, with the most leverage', 'Costs are largely fixed; Jefferies estimates each 10% tariff increase adds ~34% to equity value (10-Sep-2026). None by 30-Sep-2026'],
      ['Enterprise, IoT and 5G', 'Partly', 'M2M additions doubled in a year; 5G only in 17 circles and still being built'],
      ['Policy support for a third operator', 'Yes, but via dilution', 'Conversions gave the state 49%; the AGR cut helped all shareholders'],
    ], source: 'Q1FY27 call; Sep-2026 presentation; Business Today (10-Sep-2026); GAM Research' } },
    { callout: `**Verdict:** the tailwinds reach Vi's revenue and EBITDA, more in percentage terms than its rivals'. They reach shareholders only after ~₹2 lakh cr of dues and leases are served: our FY27-29E losses are ₹${F.pat.map(v => n0(-v)).join(' / ')} cr, and the instalments rise sharply from FY28. At ₹${n1(price)} the market is already paying for the tailwinds arriving on time.` },
  ],
};

module.exports = { business, history, industry, tailwind };

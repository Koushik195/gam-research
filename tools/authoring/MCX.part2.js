// MCX report, part 2: business, history, industry, what drives volumes. As of 30-Sep-2026.
const X = require('./MCX.ctx');
const { C, n0, n1, SA, SQ, Q1, FY26 } = X;
const P = C.profile;

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: 'India\'s commodity derivatives exchange: >99% of futures turnover in bullion, energy and base metals',
  blocks: [
    { p: `MCX runs India's main commodity derivatives exchange. Traders buy and sell futures and options on gold, silver, crude oil, natural gas, base metals (copper, zinc, aluminium, lead) and, since FY26, electricity; its clearing corporation (MCXCCL, ₹240 cr of capital) guarantees every trade. The exchange earns **transaction fees** on each rupee traded: on futures by notional value, on options by the premium paid. In FY26 transaction fees were ₹${n0(FY26.txnFees)} cr of revenue of ₹${n0(FY26.revenue)} cr; the rest was interest earned by MCXCCL on members' margin money (₹${n1(FY26.marginMoneyIncome)} cr), connectivity, data feeds and warehousing. It has ${P.members} members, ${n0(P.authorisedPersons)} authorised persons and ${P.ucCr} cr client codes; ${P.tradedClientsFy26Lakh} lakh clients traded in FY26 (Q1FY27 deck).` },
    { exhibit: { type: 'table', title: 'MCX in numbers (Q1FY27 unless stated)', head: ['Item', 'Value', 'Source'], wide: [0], rows: [
      ['Average daily turnover (ADT), futures', `₹${n0(Q1.futAdt)} cr (bullion ₹38,350 cr, energy ₹15,175 cr, base metals ₹6,144 cr)`, 'Q1FY27 deck p.9'],
      ['ADT, options: notional / premium', `₹${n0(Q1.optNotionalAdt)} cr / ₹${n0(Q1.optPremiumAdt)} cr (premium: energy ₹6,647 cr, bullion ₹2,371 cr)`, 'Q1FY27 deck p.9'],
      ['Share of futures turnover', 'Over 99% across bullion, base metals and energy; gold + silver 77% of MCX futures turnover', 'Q1FY27 deck p.5 (SEBI, exchange websites)'],
      ['Transaction fees, Q1FY27', `~₹${Q1.futFees} cr futures, ~₹${Q1.optFees} cr options (75:25 options to futures)`, 'HSIE 6-Aug-2026; MOSL 5-Aug-2026'],
      ['Who trades', 'Clients 51% of futures and 39% of options turnover; the rest is members\' own (proprietary) trading', 'Q1FY27 deck p.8'],
      ['Foreign portfolio investors', `~${P.fpiCount} registered, ~${P.fpiShareAdt}% of ADT`, 'Q1FY27 call'],
      ['Core Settlement Guarantee Fund', `₹${n0(P.coreSgfJun26)} cr (Jun-2026)`, 'Q1FY27 deck p.17'],
      ['Employees', `${P.employees} (31-Mar-2026)`, 'AR FY26 p.60'],
    ], source: 'Company filings; broker notes as shown' } },
    { pair: [
      { type: 'column', title: 'Futures ADT: tripled since FY24 with bullion prices', unit: 'Average daily futures turnover (₹ crore)', x: SA.filter(a => a.futAdt).map(a => a.fy).concat('Q1FY27'), series: [{ name: 'Futures ADT', values: SA.filter(a => a.futAdt).map(a => a.futAdt).concat(Q1.futAdt), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.6' },
      { type: 'column', title: 'Options premium ADT: 5x since FY24', unit: 'Average daily options premium turnover (₹ crore)', x: SA.filter(a => a.optPremiumAdt).map(a => a.fy).concat('Q1FY27'), series: [{ name: 'Premium ADT', values: SA.filter(a => a.optPremiumAdt).map(a => a.optPremiumAdt).concat(Q1.optPremiumAdt), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.6' },
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a vendor-founded exchange to an independent, institution-owned one; the FY24 technology transition was the low point',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'Company filings as shown' } },
    { callout: '**Why the history matters for the valuation.** MCX\'s profit was depressed for three years (FY22-24) by the cost of its old software vendor and the delay of the new platform; FY24 EPS was ₹3.26, a third of FY21\'s. Our house rule treats FY24 as a trough year and leaves it out of the multiple history. FY25-26 then brought a different business: options became most of the revenue. That is a regime break, and the valuation chapter shows the post-break windows separately.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A near-monopoly in a market that is still small next to equity derivatives',
  blocks: [
    { p: 'Commodity derivatives in India have been regulated by SEBI since the Forward Markets Commission merged into it in Sep-2015. NSE and BSE also list commodity contracts, but liquidity begets liquidity: MCX has over 99% of futures turnover in bullion, base metals and energy (Q1FY27 deck p.5), and its contracts are the reference prices for the physical trade and for gold and silver ETFs. The market is small next to equity options, and participation is narrow: ~13.7 lakh clients traded in Q1FY27 (deck p.8), and foreign portfolio investors are ~2.5% of turnover because until 2026 they could trade only cash-settled non-agricultural contracts (Q1FY27 call).' },
    { exhibit: { type: 'table', title: 'What drives MCX\'s volumes', head: ['Driver', 'Direction to 30-Sep-2026', 'Evidence'], wide: [2], rows: [
      ['Price of the underlying', 'Up: record gold and silver prices lift notional turnover', 'Bullion futures ADT ₹38,350 cr in Q1FY27, +27% YoY (deck p.9)'],
      ['Volatility', 'High in Q4FY26 (geopolitics), normalising in Q1FY27', 'Futures ADT ₹90,200 cr in Q4FY26, ₹59,674 cr in Q1FY27 (deck p.9); management called Q1 "a normalization"'],
      ['Retail participation in options', 'Up', 'Traded clients 20.9 lakh in FY26 against 9.3 lakh in FY24 (deck p.8)'],
      ['Proprietary trading by members', 'At risk', 'RBI\'s bank-guarantee rules for proprietary traders from July 2026; management expects no "very significant detrimental impact" (Q1FY27 call)'],
      ['New participants and products', 'Up', 'SEBI board approved wider FPI participation on 24-Sep-2026; electricity futures (~₹37 cr ADT); a coal exchange incorporated (Q1FY27 call)'],
    ], source: 'Q1FY27 deck and call (5-Aug-2026); secondary summary of the SEBI board meeting (IndMoney, 25-Sep-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Growth drivers', kicker: 'Outlook', title: 'Growth from here: FPIs, new contracts and deeper retail options, against normalising volatility and tighter rules',
  blocks: [
    { p: `**Tailwinds.** (1) **Foreign investors**: SEBI's consultation of 11-Aug-2026 proposed FPI access to non-agricultural index derivatives and to physically settled non-agricultural contracts; its board "approved wider participation by FPIs in exchange-traded commodity derivatives" on 24-Sep-2026 (as summarised by IndMoney; we did not read SEBI's own release). FPIs are ~${P.fpiShareAdt}% of ADT today. (2) **New products**: electricity futures (~₹37 cr ADT, ~55% share), index options, and a coal exchange in its first steps. (3) **Options depth**: options premium ADT of ₹${n0(Q1.optPremiumAdt)} cr in Q1FY27 was more than twice Q1FY26's ₹${n0(SQ[0].optPremiumAdt)} cr.` },
    { p: '**Headwinds.** (1) **Volatility mean-reverts**: Q4FY26 was exceptional and futures turnover fell 34% in Q1FY27 from Q4. (2) **Regulation**: any SEBI move to curb retail options trading in commodities would hit the largest revenue line (options were ~75% of transaction fees in Q1FY27). RBI\'s bank-guarantee rules for proprietary traders apply from July 2026. (3) **Competition**: NSE and BSE can price aggressively if they choose to push commodity contracts. (4) **Operational risk**: the 28-Oct-2025 outage cost financial disincentives and SEBI warning letters (governance chapter).' },
    { pair: [
      { type: 'column', title: 'Quarterly futures ADT: Q4FY26 was the spike', unit: 'Average daily futures turnover (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Futures ADT', values: SQ.map(q => q.futAdt), fmt: 'num' }], labels: 'all', source: 'Quarterly decks Q2FY26-Q1FY27' },
      { type: 'column', title: 'Quarterly options premium ADT', unit: 'Average daily options premium turnover (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Premium ADT', values: SQ.map(q => q.optPremiumAdt), fmt: 'num' }], labels: 'all', source: 'Quarterly decks Q2FY26-Q1FY27' },
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };

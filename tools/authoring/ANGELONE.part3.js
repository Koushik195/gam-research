// Angel One report, part 3: the three revenue engines (broking, client funding and interest, new businesses). As of 30-Sep-2026.
const X = require('./ANGELONE.ctx');
const { C, n0, n1, SA, SQ, Q1, FY26, RB, YRS, P } = X;
const perOrder = SQ.map(q => Math.round(q.broking / q.orders * 100) / 10);
const fy26Ado = SQ.slice(0, 4).reduce((a, q) => a + q.orders, 0) / FY26.tradingDays;
const impl = v => n1(v * 10 / 21 / 246);

const broking = {
  id: 'broking', nav: 'Broking', kicker: 'Engine 1: broking', title: `Broking: ${n0(Q1.grossBroking / Q1.revenue * 100)}% of revenue, and orders are the variable`,
  blocks: [
    { p: `Gross broking was ₹${n0(FY26.grossBroking)} cr in FY26 (−${n0((1 - SA[4].broking / SA[3].broking) * 100)}% on FY25) and ₹${n0(Q1.grossBroking)} cr in Q1FY27 (+${n0((Q1.grossBroking / SQ[0].broking - 1) * 100)}% YoY). Revenue per order has been steady at ~₹${n0(perOrder[0])}-${n0(Math.max(...perOrder))} because the fee is flat, so the line moves with orders: ${SQ.map(q => q.orders).join(', ')} mn a quarter from Q1FY26 to Q1FY27. After Q1, daily orders fell to ${P.adoAug26Mn} mn in August 2026 (business update, 4-Sep-2026). We assume ~5.5 mn a day in Q2FY27 and ~5.8-6.0 mn in H2, which gives FY27E broking of ₹${n0(RB.broking[0])} cr (+${n0((RB.broking[0] / FY26.grossBroking - 1) * 100)}%), then +12% and +10%.` },
    { pair: [
      { type: 'column', title: 'Gross broking by quarter, F&O and cash', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'F&O', values: SQ.map(q => q.fnoBroking), fmt: 'num' }, { name: 'Cash', values: SQ.map(q => q.cashBroking), fmt: 'num' }], stacked: true, labels: 'all', source: 'Company decks; MOSL 16-Jul-2026' },
      { type: 'column', title: 'Gross broking per order (₹)', unit: 'Gross broking ÷ orders (₹)', x: SQ.map(q => q.q), series: [{ name: '₹ per order', values: perOrder, fmt: 'n1' }], labels: 'all', source: 'GAM calculation from company decks' },
    ] },
    { exhibit: { type: 'table', title: 'Our broking build', head: ['', 'FY26', 'Q1FY27', ...YRS], rows: [
      ['Gross broking (₹ cr)', n0(FY26.grossBroking), n0(Q1.grossBroking), ...RB.broking.map(n0)],
      ['growth', `${n0((FY26.grossBroking / SA[3].broking - 1) * 100)}%`, `+${n0((Q1.grossBroking / SQ[0].broking - 1) * 100)}% YoY`, ...RB.broking.map((v, i) => `+${n0((v / (i ? RB.broking[i - 1] : FY26.grossBroking) - 1) * 100)}%`)],
      ['Orders a day (mn)', n1(fy26Ado), n1(P.adoQ1Mn), ...RB.broking.map(v => `~${impl(v)}`)],
    ], source: 'Company; GAM estimates. FY26 orders a day = quarterly orders over 246 trading days; FY27-29E implied at ₹21 an order and 246 days' } },
    { callout: '**What we are assuming and what would change it.** Every 0.5 mn a day of orders is worth ~₹260 cr of broking a year at ₹21 an order, or ~₹2.1 of EPS after tax. The rating table shows Q1\'s 6.8 mn a day kept for the year (target higher) and F&O broking 20% below our base (target lower).' },
  ],
};

const funding = {
  id: 'funding', nav: 'Client funding', kicker: 'Engine 2: interest', title: 'Client funding: the line that grew through the F&O rules',
  blocks: [
    { p: `Interest income was ₹${n0(SA[0].interest)} cr in FY22 and ₹${n0(FY26.interestIncome)} cr in FY26, ${n0(FY26.interestIncome / FY26.revenue * 100)}% of revenue. Most of it comes from the margin trading facility (MTF): clients borrow to buy shares, which stay pledged as collateral. The average book was ₹${n0(P.fundBookAvgQ1)} cr in Q1FY27 and ₹${n0(P.fundBookAvgAug26)} cr in August (July ₹${n0(P.fundBookAvgJul26)} cr). The rest is interest on fixed deposits placed with exchanges and on late client payments. Angel One funds the book with ₹${n0(P.borrowingsJun26)} cr of borrowings (Jun-2026) and its own equity; finance cost was ₹${n1(Q1.finance)} cr in Q1FY27, so the spread is wide. ${P.bookUnder1Lakh}% of the exposure is below ₹1 lakh a client and ${P.bookUnder30Days}% of the book is less than 30 days old (Q1FY27 deck and call), so the book is granular and short.` },
    { pair: [
      { type: 'column', title: 'Interest income by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Interest income', values: SQ.map(q => q.interest), fmt: 'num' }], labels: 'all', source: 'Company decks' },
      { type: 'column', title: 'Average client funding book', unit: '₹ crore', x: ['Q4FY26', 'Q1FY27', 'Jul-26', 'Aug-26'], series: [{ name: 'Average book', values: [SQ[3].fundBookAvg, P.fundBookAvgQ1, P.fundBookAvgJul26, P.fundBookAvgAug26], fmt: 'num' }], labels: 'all', source: 'Company decks; business updates (Business Today 5-Aug-2026, IIFL 4-Sep-2026)' },
    ] },
    { p: `We forecast interest income of ₹${RB.interest.map(n0).join(' / ')} cr for ${YRS.join(' / ')} (MOSL FY27E ₹2,063 cr) and finance cost of ₹{{F.interest.0|n0}} / ₹{{F.interest.1|n0}} / ₹{{F.interest.2|n0}} cr. The risk is a market fall: margin calls and forced sales shrink the book and can leave losses where collateral falls faster than it can be sold. Impairment has been tiny (₹${n1(Q1.impairment)} cr in Q1FY27).` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'Wealth, AMC, distribution', kicker: 'Engine 3: new businesses', title: 'Distribution, wealth and the AMC: small today, and still loss-making in wealth',
  blocks: [
    { p: `"Other" revenue (depository, distribution, wealth and AMC fees, fair-value gains) was ₹${n0(RB.fy26.other)} cr in FY26 and ₹${n0(RB.q1fy27.other)} cr in Q1FY27; distribution was ₹${n1(Q1.distribution)} cr in Q1. Ionic Wealth manages ₹${n0(P.wealthAumCr)} cr for ~${n0(P.wealthClients)} clients and is in investment mode; management sees "about 3 to 4 years" to visible breakeven. The AMC (₹${n0(P.amcAumCr)} cr, ${P.amcSchemes} passive schemes) has an interim CEO; management expects "far greater visibility" on its strategy "over the next 3 or 4 quarters" (Q1FY27 call). Angel One also distributes loans (₹${n0(P.creditDisbursedQ1Cr)} cr disbursed in Q1FY27) and formed a life-insurance JV with LivWell Holdings in FY26.` },
    { p: `We grow other revenue 3% in FY27E and 15% a year after, to ₹${n0(RB.other[2])} cr in FY29E: about ${n0(RB.other[2] / (RB.broking[2] + RB.interest[2] + RB.other[2]) * 100)}% of revenue. These businesses matter for the multiple more than for near-term EPS: JM's downgrade in April 2026 said the next leg needs them "to mature".` },
  ],
};

module.exports = { broking, funding, newbiz };

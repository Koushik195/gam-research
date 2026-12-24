// New India Assurance report, part B-5: ownership, governance, forecasts, street view.
const X = require('./NIACL.ctx');
const { C, D, AS, F, K, K6, Q1, n0, n1, n2, price, sh, ST, stMed, V, SC, up, chg, SRC } = X;
const O = D.ownership.jun26, MG = C.management, ON = C.ownershipNote;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns New India Assurance (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**President of India (Government of India)**', `**${O.promoters}%**`, 'Unchanged since listing'] },
    ['Domestic institutions', `${O.dii}%`, 'Insurers and mutual funds'], ['Foreign institutions', `${O.fii}%`, ''], ['Public and others', `${O.public}%`, `${n0(O.holders)} shareholders`],
  ], source: D.ownership.src } },
  { callout: `**The overhang: the government must sell at least 10.44% to reach the 25% public float that listed companies need.** ${ON.text.split('. ').slice(1).join('. ')} An offer for sale is usually priced at a discount to the market, and 10% of New India is about ₹${n0(0.1044 * X.mcap)} cr at the 30-Sep-2026 price, against a free float today of about ₹${n0(0.1456 * X.mcap)} cr.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a government company with a qualified audit and a leadership change under way',
  blocks: [
    { p: `${MG.cmd}. ${MG.ed}. CFO ${MG.cfo}; company secretary ${MG.cs}. ${MG.govtNominee}. Board appointments, pay and wage settlements are decided by the Ministry of Finance.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Audit and controls', 'Qualified opinion FY26 (unreconciled inter-office, bank and reinsurance balances; impact "not ascertainable"); emphasis on internal controls and foreign-branch records', 'RED'],
      ['Controlling shareholder', 'Government 85.44%: board, CEO tenure (CMD on additional charge from 1-Aug-2026 for three months) and wages set by the Ministry; policy goals (wider insurance cover) can override returns', 'AMBER'],
      ['Treatment of minorities', 'No related-party abuse found in the annual report; dividends paid every year since FY22; the government has not sold shares below market since listing (no OFS yet)', 'AMBER'],
      ['Disclosure', 'Quarterly presentations with line-level GWP and claims ratios; no Q1FY27 call transcript filed with the deck; some deck labels wrong (FY26 deck net worth/FVCA)', 'AMBER'],
      ['Contingent liabilities', `Statutory demands in dispute not provided for ₹${n0(C.audit.statutoryDemandsInDispute.mar26)} cr (Mar-26), down from ₹${n0(C.audit.statutoryDemandsInDispute.mar25)} cr`, 'AMBER'],
    ], source: `${SRC.ar} (auditors' report pp.108-109; AGM notice; p.129); Reuters item 11-Sep-2026 via zerodha.com` } },
    { callout: '**Verdict: AMBER, leaning RED.** Nothing suggests the government uses the company against minority holders, but the audit qualification on basic reconciliations, a CEO post filled on an additional-charge basis, and wages set outside the company are real costs to minority shareholders.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} in FY27-29E; ROE stays below 6%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key drivers and results (₹ crore unless stated)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['GWP growth (%)', n1((K[1].gwp / K[0].gwp - 1) * 100), n1((K6.gwp / K[1].gwp - 1) * 100), ...F.gwpGrowth.map(n1)],
      ['Gross written premium', n0(K[1].gwp), n0(K6.gwp), ...F.gwp.map(n0)],
      ['Claims ratio (%)', n1(K[1].lossRatio), n1(K6.lossRatio), ...F.lossRatio.map(n1)], ['Expense ratio (%)', n1(K[1].expenseRatio), n1(K6.expenseRatio), ...F.expenseRatio.map(n1)],
      { hl: true, cells: ['**Combined ratio (%)**', n1(K[1].combinedRatio), n1(K6.combinedRatio), ...F.combinedRatio.map(v => `**${n1(v)}**`)] },
      ['Underwriting result', n0(K[1].uwResult), n0(K6.uwResult), ...F.uwResult.map(n0)], ['Investment income', n0(K[1].investmentIncome), n0(K6.investmentIncome), ...F.investmentIncome.map(n0)],
      ['Profit before tax', n0(K[1].pbt), n0(K6.pbt), ...F.pbt.map(n0)], { hl: true, cells: ['**Net profit**', n0(K[1].pat), n0(K6.pat), ...F.pat.map(v => `**${n0(v)}**`)] },
      ['EPS (₹)', n1(K[1].pat / sh), n1(K6.pat / sh), ...F.eps.map(n1)], ['Book value per share (₹)', n1(21884.2 / sh), n1(23619.3 / sh), ...F.bvps.map(n1)], ['ROE (%)', n1(K[1].roe), n1(K6.roe), ...F.roe.map(n1)],
    ], source: 'Company presentations; GAM estimates (assumptions.json gives the reason for each driver)' } },
    { bullets: [
      `**FY27E profit falls to {{F.pat.0|num}} cr** from ₹${n0(K6.pat)} cr: Q1 lost ₹${n0(-Q1.pat)} cr, the claims ratio stays near 100% (${AS.lossRatio[0]}%), and realised gains fall back to Q1's pace. There is no wage-arrear charge this year, which is why the combined ratio (${n1(F.combinedRatio[0])}%) is lower than FY26's reported ${n1(K6.combinedRatio)}% but higher than its 116.7% underlying.`,
      `**FY28-29E:** premium grows 9%, the combined ratio eases by about a point a year as the motor mix is corrected; ROE reaches only ${n1(F.roe[2])}% by FY29E.`,
      '**Not in our numbers:** the NSE stake sale (a one-off gain if completed), any motor TP tariff rise, and any further wage-related charges.',
    ] },
    { callout: `**Against the street:** LSEG's 12-month-forward P/E of 15.1x on 8-Sep-2026 implies forward EPS of about ₹13 at that day's price (₹201.50, Reuters), far above our ₹{{F.eps.1|n1}} for FY28E. We could not see the brokers' models; the gap is mainly the combined ratio (we assume no TP price rise) and realised gains.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: three brokers, mostly hold, median target ₹${stMed}`,
  blocks: [
    { p: `${ST.coverage} ${ST.method}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: [
      ...ST.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.method, 'Press summary (Reuters)']),
      ['LSEG consensus (3 brokers)', '08-09-2026', '2 hold, 1 other', String(ST.consensus.medianTarget), 'n.d.; forward P/E 15.1x on consensus EPS', 'Reuters, citing LSEG'],
    ], source: `Reuters items via zerodha.com (13-May-2026, 08-Sep-2026). Haitong (Underperform, ₹156, Dec-2023) not counted: no later update found` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The multiple.** We pay ${X.mult}x Sep-28E book. New India's own median since 2021 is ${n2(X.MU.HPB.med)}x; we cut it by the ${n1(-X.MU.PB.f)}% that listed insurers have de-rated against their own history. Without that cut the stock is worth about ₹${X.S5[4].tp}, close to the street.`,
      '**The earnings.** Our FY28E EPS (₹{{F.eps.1|n1}}) is well below what a 15x forward P/E at ₹200 implies (about ₹13).',
      '**Unrealised gains.** Adding the fair value change account after tax gives an adjusted book of about ₹215 a share; on the stock\'s own adjusted-book history and the same sector move, the value is similar (₹' + X.S5[6].tp + ').',
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bull:** at ${n2(price / X.adjJun26)}x adjusted book and with an NSE stake the press values at about ₹${n0(X.nseVal[0])}-${n0(X.nseVal[1])} cr (₹${n0(X.nsePs[0])}-${n0(X.nsePs[1])} a share before tax) that is carried at cost, the balance sheet is worth more than the price. A motor TP tariff rise would cut the combined ratio by several points.`,
      '**Bull:** the government needs to sell; a well-priced OFS often comes with better disclosure and a push on profitability.',
      `**Bear:** ROE has stayed below 9% for six years and Q1FY27 was a loss; in the bear case (combined ratio 2 points worse, gains dry up) the value is {{scen.bear.tp|inr}}.`,
      '**Bear:** the 10%+ government sale still to come, and a qualified audit.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

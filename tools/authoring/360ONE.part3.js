// 360 ONE WAM report, part 3: segment chapters (wealth management incl. lending; asset management) and the deck-to-accounts bridge.
const X = require('./360ONE.ctx');
const { C, F, A, b, n0, n1, Q1, FY26, SA, SQ, YRS, bridge, BR, AS } = X;
const P = C.profile;

const wealth = {
  id: 'wealth', nav: 'Wealth management', kicker: 'Segment 1', title: 'Wealth management: three-quarters of revenue; assets growing ~30% a year, the fee rate falling as clients move to advice',
  blocks: [
    { p: `The wealth business made revenue of ₹614 cr in Q1FY27 (+25% YoY), of which ARR ₹406 cr and TBR ₹208 cr, and operating profit before tax of ₹260 cr (+21%; ₹272 cr before acquisition-related employment costs). Its ARR assets were ₹${n0(P.wealthArrAumCr)} cr at Jun-2026 (+${Math.round((P.wealthArrAumCr / 216734 - 1) * 100)}% in the quarter, net flows ₹${n0(Q1.wealthNetFlows)} cr). The products earn very different fees (Q1FY27 deck p.13): **360 ONE Plus** advisory and discretionary accounts ₹99,105 cr at ~0.26%; **distribution assets earning trail** ₹1,29,849 cr at ~0.60% (mutual funds 0.38%, managed accounts 0.82%); and the **lending book** ₹12,942 cr earning ~5.07% net of its funding cost. Wealth ARR retention was ${Q1.wealthRetention}% in Q1FY27 (0.78% a year earlier); management guides 70-75 bps.` },
    { pair: [
      { type: 'column', title: 'Wealth ARR AUM: 3.7x since FY21', unit: 'Closing wealth ARR AUM (₹ \'000 crore)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Wealth ARR AUM', values: [...SA.map(a => Math.round(a.wealthArr / 1000)), Math.round(P.wealthArrAumCr / 1000)], fmt: 'num' }], labels: 'all', source: 'Company decks FY21-Q1FY27' },
      { type: 'line', title: 'Wealth ARR retention by quarter', unit: '% of average wealth ARR AUM (incl. lending spread)', x: SQ.filter(q => q.wealthRet).map(q => q.q), series: [{ name: 'Wealth', values: SQ.filter(q => q.wealthRet).map(q => q.wealthRet), fmt: 'n2' }, { name: 'Asset management', values: SQ.filter(q => q.amcRet).map(q => q.amcRet), fmt: 'n2' }], labels: 'all', min: 0.6, max: 0.9, source: 'Company decks Q1FY26-Q1FY27' },
    ] },
    { exhibit: { type: 'table', title: 'The lending book', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Loan book (₹ cr, deck)', ...SA.slice(2).map(a => n0(a.lending)), n0(P.lendingBookCr)],
      ['Growth', ...SA.slice(2).map((a, i) => `+${Math.round((a.lending / SA[i + 1].lending - 1) * 100)}%`), `+${Math.round((P.lendingBookCr / 7711 - 1) * 100)}% YoY`],
      ['Net retention (spread after funding)', '–', '–', '–', '–', `${Q1.lendingRetention}%`],
    ], source: 'Company decks; Q1FY27 deck p.13. Gross credit cost and NPA data are not disclosed in the deck; impairment in the FY26 P&L was ₹7.6 cr' } },
    { callout: '**What we watch.** The lending book is ~4% of ARR assets but ~₹650 cr a year of ARR revenue at a ~5% spread, and it is what Screener shows as finance cost (₹1,090 cr in FY26). Loans are mostly against clients\' listed securities and fund units, so the risk is a sharp market fall with concentrated collateral. Impairment was small (₹7.6 cr in FY26). The street does not value the lending book separately; neither do we (valuation chapter).' },
  ],
};

const amc = {
  id: 'amc', nav: 'Asset management', kicker: 'Segment 2', title: 'Asset management: alternatives grow, listed-equity PMS shrinks; ₹1.0 lakh crore at a 0.83% fee',
  blocks: [
    { p: `360 ONE Asset managed ₹${n0(P.amcAumCr)} cr at Jun-2026 (+8% YoY): AIFs ₹56,294 cr (+25%: private equity, private credit, real assets, renewables, listed-equity AIFs), discretionary PMS ₹29,835 cr (−14%) and mutual funds ₹14,009 cr (+10%). Alternatives are ₹54,441 cr and public markets ₹45,698 cr. ARR revenue was ₹208 cr in Q1FY27 (+21%) at a retention of ${Q1.amcRetention}% and operating profit ₹116 cr (+22%). Net flows turned negative (−₹${n0(-Q1.amcNetFlows)} cr in Q1FY27, after +₹2,028 cr in Q4FY26) as listed-equity PMS lost money; management says pressure is confined to listed-equity asset management, 8-9% of revenue (Q1FY27 call).` },
    { pair: [
      { type: 'hbar', title: 'Asset-management AUM by vehicle, Jun-2026', unit: '₹ \'000 crore', x: ['AIFs (alternatives and listed-equity AIFs)', 'Discretionary PMS', 'Mutual funds'], series: [{ name: 'AUM', values: [56.3, 29.8, 14.0], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p.16' },
      { type: 'column', title: 'Carry income: lumpy, ~₹100-310 cr a year', unit: 'Carry in ARR revenue (₹ crore); FY27-29E GAM', x: [...SA.slice(1).map(a => a.fy), ...YRS], series: [{ name: 'Carry', values: [...SA.slice(1).map(a => a.carry), ...BR.carry], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates (guidance ~4 bps on ~₹60,000 cr of alternates)' },
    ] },
    { callout: `**Carry is the swing factor.** Carry (the share of fund profits paid to the manager once investors' hurdle returns are met) was ₹${FY26.carry} cr in FY26, ${Math.round(FY26.carry / FY26.pbt * 100)}% of profit before tax, against ₹102-121 cr in FY23-25. Management guides ~4 bps (3-5 bps) on ~₹60,000 cr of alternates, about ₹240 cr a year; we use ₹${BR.carry.join(' / ')} cr. A year with no exits could take ₹150-200 cr off profit before tax.` },
  ],
};

const bridgeCh = {
  id: 'bridge', nav: 'Two sets of numbers', kicker: 'Reconciliation', title: 'How the company\'s net revenue becomes Screener\'s gross revenue, and how we forecast both',
  blocks: [
    { p: 'We forecast on the company\'s basis (ARR assets × fee rate + carry + TBR + other income − costs at a cost-to-income ratio = profit before tax) and convert to the gross basis the model uses: EBITDA = that profit before tax + finance cost + depreciation − Screener\'s other income; revenue = EBITDA + the company\'s costs + fee, commission and impairment charges (which the deck nets against revenue). The model\'s profit before tax is checked against the company-basis build every time the report is built (within ₹2 cr).' },
    { exhibit: { type: 'table', title: 'Company basis to gross basis (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Average ARR AUM', n0(FY26.avgArrAum), ...bridge.avg.map(n0)],
      ['ARR revenue ex-carry (fee rate)', `${n0(FY26.arrExCarry)} (0.68%)`, ...bridge.arrEx.map((v, i) => `${n0(v)} (${BR.retExCarryPct[i]}%)`)],
      ['+ carry + TBR', n0(FY26.carry + FY26.tbr), ...YRS.map((y, i) => n0(BR.carry[i] + BR.tbr[i]))],
      ['= revenue from operations (net, company)', n0(FY26.revOps), ...bridge.rev.map(n0)],
      ['+ other income (company)', n0(FY26.otherIncome), ...BR.otherIncome.map(n0)],
      ['− costs (cost-to-income)', `${n0(FY26.costs)} (${FY26.costIncome}%)`, ...bridge.costs.map((v, i) => `${n0(v)} (${BR.costIncomePct[i]}%)`)],
      { hl: true, cells: ['**= profit before tax**', `**${n0(FY26.pbt)}**`, ...F.pbt.map(v => `**${n0(v)}**`)] },
      ['Finance cost (lending book)', n0(A.interest[b]), ...F.interest.map(n0)],
      ['EBITDA, gross basis (model)', n0(A.ebitda[b]), ...F.ebitda.map(n0)],
      ['Revenue, gross basis (model)', n0(A.sales[b]), ...F.sales.map(n0)],
    ], source: 'Company FY26 deck; AR FY26 P&L (p.294); Screener.in; GAM estimates (assumptions.json bridge)' } },
    { callout: `**Why the gross margin rises.** The gross EBITDA margin ({{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}) is not a forecast of better pricing: it moves with the share of lending interest in gross revenue and with cost-to-income. Read the company-basis cost-to-income (${BR.costIncomePct.join('% / ')}%) as the operating forecast. Finance cost grows ~${Math.round((F.interest[0] / A.interest[b] - 1) * 100)}% in FY27E with the book (Q1FY27 book +${Math.round((P.lendingBookCr / 7711 - 1) * 100)}% YoY, funding at ~9-10%), then ~17-18% a year.` },
  ],
};

module.exports = { wealth, amc, bridge: bridgeCh };

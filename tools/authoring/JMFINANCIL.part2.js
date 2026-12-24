// JM Financial report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JMFINANCIL.ctx');
const { C, n0, n1 } = X;
const S26 = C.segmentsFy26.rows;

const business = {
  id: 'business', nav: 'What JM does', kicker: 'The business', title: 'Four businesses under one listed roof: two earn fees on little capital, two lend the group\'s own money',
  blocks: [
    { p: 'JM Financial Ltd is the listed parent of a financial group founded by Nimesh Kampani (Chairman) and run by his son Vishal Kampani (Vice Chairman and Managing Director). Since April 2025 it reports four businesses plus treasury (Q1FY27 deck p.10):' },
    { bullets: [
      '**Corporate Advisory and Capital Markets (CACM):** investment banking (IPOs, QIPs, block deals, M&A, private equity syndication) and institutional equities and research. Pure fee income. FY26: 41 equity transactions of ~₹95,000 cr; the company says it ranked #1 in IPOs by volume of deals above ₹500 cr.',
      '**Private Markets:** private credit (corporate, bespoke incl. loans against shares, real estate) and distressed credit through JM Financial Asset Reconstruction (ARC, 81.8% owned), plus investments in private-equity funds, REITs and AIFs. This is where the group\'s balance sheet is: ₹4,045 cr of standard loans and ₹8,288 cr of investments incl. security receipts at Jun-2026.',
      '**Wealth and Asset Management:** wealth advice and distribution to HNI and mass-affluent clients, retail broking (~2.6% cash-market share), PMS, AIFs, a margin-trade-funding/loan book of ₹2,417 cr, and a mutual fund (59.5% owned; ₹13,205 cr average AUM).',
      '**Affordable Home Loans:** JM Financial Home Loans (96.5%): ₹3,715 cr AUM, average ticket ~₹10 lakh, 151 branches in nine states.',
      '**Treasury and others:** surplus cash and investments of the parent (₹1,389 cr of capital).',
    ] },
    { exhibit: { type: 'table', title: 'The four businesses in FY26 (company basis)', head: ['Segment', 'Capital (₹ cr)', 'Revenue (₹ cr)', 'PAT after NCI (₹ cr)', 'ROE', 'JM\'s holding'], rows: S26.map(r => [r.seg, n0(r.capital), n0(r.revenue), n0(r.pat), r.roe != null ? `${n1(r.roe)}%` : '–', `${r.holding}%`]), source: 'Q4FY26 deck p.11 (segment capital, revenue and PAT are management estimates, unaudited)' } },
    { callout: '**So what:** the market sees "JM Financial" as one stock, but it is two kinds of business. CACM earned ₹347 cr on ₹829 cr of capital in FY26; Private Markets earned ₹552 cr on ₹6,578 cr. Which pile the next rupee of capital goes to decides the group\'s return on equity.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the 2024 regulatory shock to a simpler group: what changed and what it did to the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events, 2024-2026', head: ['Date', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY24 (Q3)', 'ARC books a ₹846.86 cr fair-value loss and impairment on trusts and one large account "due to change in the resolution strategy/plan" (exceptional item)', 'FY24 attributable PAT ₹410 cr; ₹379 cr of the loss fell on minorities'],
      ['5-Mar-2024', 'RBI orders JM Financial Products to cease and desist from financing against shares and debentures (IPO and NCD funding)', 'IPO-financing book stopped; lifted 18-Oct-2024'],
      ['7-Mar-2024', 'SEBI interim order: no new lead-manager mandates in public debt issues; confirmed 20-Jun-2024 until 31-Mar-2025', 'Small fee loss in debt capital markets'],
      ['6-Jul-2024', 'Restructuring: JMFL buys 42.99% of JM Financial Credit Solutions (~₹1,282 cr); JMFCSL buys 71.79% of the ARC from JMFL (~₹856 cr); net cash out ~₹426 cr', 'No new shares; minority share of profit falls; NCI ₹2,494 cr (Mar-24) to ₹413 cr (Mar-25)'],
      ['25-Mar-2025 / 1-Jul-2025', 'JMFCSL stake to 97.02%, then 100% (last 2.98% from Moraine Master Fund for ₹88.97 cr cash)', 'JMFCSL wholly owned'],
      ['9-Aug-2025', 'Bajaj Life buys ~2.1% of JM Financial Home Loans for ₹65.5 cr ("benchmark valuation of ~₹3,100 crore")', 'Effective holding 96.5%; a market price for the home-loan arm'],
      ['19-Sep-2025', 'SEBI settlement of the NCD matter by JMFL, JM Financial Services and JM Financial Products (~₹3.92 cr, without admitting or denying)', 'Closes the SEBI proceedings'],
      ['FY25-FY26', 'Private Markets standard loans cut from ₹10,215 cr (FY24) to ₹4,010 cr (FY26); borrowings ₹16,228 cr to ₹11,635 cr', 'Interest income ₹2,556 cr (FY24) to ₹1,652 cr (FY26)'],
    ], source: 'RBI press release 5-Mar-2024; SEBI orders as reported (7-Mar-2024, 20-Jun-2024, 19-Sep-2025); JMFL press release 6-Jul-2024; AR FY25-FY26; Q1FY27 deck' } },
    { p: '**Share count.** None of these steps issued shares: the JMFCSL buy-outs were paid in cash, and only employee options were allotted (95.58 cr shares at Mar-25, 95.64 cr at Mar-26, 95.65 cr after an April-2026 allotment; AR FY26 p.29). The last equity raise was a QIP in June 2020, before our valuation window. So per-share history needs no adjustment. What the restructuring did change is **minority interest**: before it, outside holders owned ~53% of JMFCSL (the wholesale lender and, later, the ARC\'s parent), so a large slice of Private Markets profit and loss went to them. In FY24 minorities absorbed ₹379 cr of the ARC loss; in FY25 ₹48 cr of losses; in FY26 almost nothing. From FY27 the main minority is the ARC\'s 18.2% (₹77 cr of Q1FY27\'s ₹369 cr).' },
    { callout: '**So what:** shareholders of JM Financial now carry all of Private Markets\' gains and losses (bar the ARC\'s 18.2% minority). That raises the stakes of the legacy real-estate and ARC book: a write-down like FY24\'s would now fall mostly on them.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian capital markets: FY26 equity raising fell 22%, but IPOs held up',
  blocks: [
    { p: 'In FY26 Indian companies raised ₹2,94,455 cr of equity through IPOs, QIPs, rights, OFS, REITs and InvITs, 22% less than FY25\'s ₹3,76,521 cr; IPOs rose 10% to ₹1,78,969 cr (112 issues) while QIPs halved to ₹74,921 cr (Prime Database, quoted in AR FY26 p.42). Fees follow issuance: CACM revenue rose to ₹946 cr in FY26 but fell 36% YoY in Q1FY27 as foreign selling and the West Asia conflict stalled issuance (Q4FY26 call, 1-Jun-2026).' },
    { exhibit: { type: 'table', title: 'Equity raised in India, FY25 vs FY26', head: ['Instrument', 'FY26 deals', 'FY26 ₹ cr', 'FY25 deals', 'FY25 ₹ cr', 'Change'], rows: [
      ['IPOs', '112', '1,78,969', '78', '1,62,387', '+10%'], ['QIPs', '34', '74,921', '89', '1,42,206', '−47%'], ['Offers for sale', '42', '25,745', '25', '30,763', '−16%'], ['Rights issues', '8', '2,320', '18', '15,512', '−85%'], ['InvITs / REITs', '4', '12,500', '3', '7,653', '–'], ['Follow-on offers (FPOs)', '–', '–', '1', '18,000', '–'], ['**Total**', '**200**', '**2,94,455**', '**214**', '**3,76,521**', '**−22%**'],
    ], source: 'Prime Database as on 31-Mar-2026, quoted in JM Financial AR FY26 p.42' } },
    { p: 'The other markets JM works in: wealth management (competitors 360 ONE, Nuvama, Anand Rathi, bank private-banking arms), retail broking (discount brokers dominate; JM\'s cash share ~2.6%), mutual funds (JM is sub-scale at ₹13,205 cr AUM), distressed debt (ARCs compete with funds and IBC resolutions) and affordable housing finance (Aavas, Home First, Aptus and others, mostly at 14-20% ROE).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the capital-markets boom reach JM? Yes in fees, no in returns on the group\'s capital',
  blocks: [
    { verdicts: [
      ['Primary-market boom (IPOs)', 'Reaches JM', 'CACM revenue ₹592 cr (FY24) to ₹946 cr (FY26); 60 filed IPOs worth ~₹1.5 lakh crore at Jun-2026.', 'But only ~8% of group capital sits in CACM, so the group ROE moves less than the fee line.'],
      ['Financialisation of savings (wealth, MFs)', 'Partly', 'Recurring wealth AUM +7% YoY to ₹33,394 cr; MF non-liquid AUM down YoY (₹10,521 cr vs ₹11,219 cr).', 'JM is a challenger; growth costs money (RM hiring) before it pays.'],
      ['Private credit growth', 'Partly', 'Bespoke book to grow 15-20%; syndication model.', 'JM is shrinking its own balance-sheet credit; fees from syndication are small so far.'],
      ['Bad-loan resolution cycle', 'Lumpy', 'Q1FY27 resolutions over ₹2,000 cr; group share of cash flows over ₹1,200 cr.', 'Counter-cyclical, but timing is unpredictable.'],
      ['Affordable housing', 'Reaches JM', 'AUM +28%, disbursements +87% YoY in Q1FY27.', 'Small: 8% of capital.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 deck and press release; AR FY26; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };

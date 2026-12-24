// Aavas Financiers report, part 2: what the company does, history and the CVC deal (incl. open-offer status at 30-Sep-2026),
// industry and the tailwind test.
const X = require('./AAVAS.ctx');
const { C, SG, n0, n1, n2, pc, Q1, CVC, P, HFC, shortName, ASOF_TXT, offer, offerDisc, price } = X;
const PF = C.profile, F26 = C.fy26;

const business = {
  id: 'business', nav: 'What Aavas does', kicker: 'Company', title: 'A rural home-loan lender for families without salary slips: small tickets, hand underwriting, tiny losses',
  blocks: [
    { p: `Aavas Financiers is a housing-finance company (HFC) registered with the National Housing Bank (NHB) and regulated by the RBI. It lends to low- and middle-income families buying, building or extending their first home in small towns and villages: ${PF.selfEmployedShare}% of its AUM is to self-employed borrowers (shopkeepers, dairy farmers, contractors) whose income is in cash and who often have no credit history; ${PF.ticketUnder15L}% of loans are below ₹15 lakh and the average loan is ~₹${PF.atsOnAumLakh} lakh. Home loans are ${PF.hlShare}% of AUM; the rest is small-ticket loans against property and MSME loans (yielding 150-200bp more). It has ${PF.branches} branches in ${PF.states} states, 80%+ of them in Tier 3 and smaller towns, and ${n0(PF.employees)} employees.` },
    { p: `The economics are simple. In FY26 Aavas earned ₹${n0(F26.interestIncome)} cr of interest (loan yield ${F26.yield}%), paid ₹${n0(F26.interestExpense)} cr on borrowings (cost ${F26.costOfBorrowing}%), and added ₹${n0(F26.fees + F26.derecognitionGain)} cr of fees and gains on loans sold. Operating costs took ₹${n0(F26.opex)} cr (45% of income: hand underwriting in villages is expensive) and loan losses only ₹${n0(F26.creditCost)} cr. Net profit was ₹${n0(F26.pat)} cr: an ROA of 3.3% on total assets, among the highest of any Indian lender, and an ROE of 13.9% because equity funds over a fifth of the book.` },
    { pair: [
      { type: 'hbar', title: 'Rajasthan is a quarter of the book; the top six states ~80%', unit: 'Share of AUM by state, Jun-2026 (%)', x: ['Rajasthan', 'Gujarat', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra', 'Karnataka', 'Haryana', 'Tamil Nadu', 'Others'], series: [{ name: 'Share', values: [25, 13, 12, 12, 11, 9, 4, 4, 10], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p8' },
      { type: 'stacked', title: 'Mix: home loans fell from 68% to 64% of AUM as LAP grew', unit: 'AUM by product (₹ \'000 crore)', x: [...SG.annual.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Home loans', values: [...SG.annual, ...SG.quarterly].map(a => Math.round(a.hl / 100) / 10), fmt: 'n1' }, { name: 'Non-home loans (LAP + MSME)', values: [...SG.annual, ...SG.quarterly].map(a => Math.round(a.nhl / 100) / 10), fmt: 'n1' }], minLabel: 3, source: 'Q4FY26 presentation p20, Q1FY27 presentation p3 (shares × AUM)' },
    ] },
    { callout: `**Why this matters:** Aavas earns its high ROA by doing what banks will not: assessing cash incomes in person, one ₹10 lakh loan at a time. That costs money (opex ~3.3% of assets vs <1% at a prime mortgage lender) but keeps losses near zero. The whole investment debate is whether it can cut that cost and grow faster without loosening the underwriting.` },
  ],
};

const history = {
  id: 'history', nav: 'History & the CVC deal', kicker: 'History', title: 'From AU\'s housing arm to private-equity-owned lender: Kedaara and Partners Group (2016), CVC (2025)',
  blocks: [
    { p: 'Aavas was set up in 2011 as the housing arm of AU Financiers (now AU Small Finance Bank), started lending in March 2012 and was sold to Kedaara Capital and Partners Group in June 2016, when AU became a bank. It listed in October 2018. In August 2024 CVC Capital Partners agreed to buy Kedaara\'s and Partners Group\'s 26.47% for ₹1,635 a share. That change of control triggered a mandatory open offer for another 26% of the company.' },
    { exhibit: { type: 'table', title: 'The CVC deal and the open offer', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Announced', `Public announcement ${X.shortDate(CVC.announced)} (Aquilo House Pte. Ltd., with CVC funds acting in concert)`],
      ['Shares bought from the sellers', `${n0(CVC.spaShares / 1e5)} lakh (${CVC.spaPct}%) at ₹${n2(CVC.spaPrice)}: ${CVC.sellers.replace(/; all at ₹1,635.00/, '')}`],
      ['Open offer', `Up to ${n0(CVC.openOfferShares / 1e5)} lakh shares (${CVC.openOfferPct}% of the expanded share capital) at ₹${n2(CVC.openOfferPrice)}, set by the 60-day volume-weighted price, above the negotiated ₹1,635; ₹${n2(CVC.openOfferInterest)} a share interest was added for the delay (₹${n2(CVC.openOfferPaid)} paid)`],
      ['Tendering', CVC.tenderingPeriod],
      ['Outcome', 'Completed in Mar-2025. CVC became the promoter with 48.96% (Jun-2025); Kedaara and Partners Group ceased to be promoters. About 22.4% of the company (~86% of the offer size) was tendered and accepted (our inference from the shareholding change)'],
      [`Status on ${ASOF_TXT}`, `No offer pending. CVC holds 48.88% (Jun-2026). The stock (₹${n0(price)}) is ${pc(offerDisc)} below the ₹${n2(offer)} offer price.`],
    ], source: 'SEBI open-offer detailed public statement (Aug-2024); CVC press release (10-Aug-2024); DSIJ (12-Feb-2025); BSE shareholding patterns via Screener.in; Q1FY27 presentation p14' } },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY21', 'Covid: lockdowns and moratorium', 'Credit cost 0.45% of assets (the worst year); ROE 12.9%'],
      ['FY22-FY23', 'Post-Covid growth; peak margins', 'AUM +20% / +25%; NIM 8.2-8.3% of assets; ROE 14.2% (FY23 peak)'],
      ['FY24-FY25', 'Funding costs rise; IT transformation spend', 'NIM 7.9% → 7.6%; AUM growth 22% → 18%'],
      ['Aug-2024 to Mar-2025', 'CVC buys control; open offer at ₹1,766.69', 'No effect on the company\'s accounts; new ESOP/PSOP plans lift opex (ESOP cost ₹13 cr FY25 → ₹34 cr FY26)'],
      ['FY26', 'Growth plan missed; 38 branches added incl. Tamil Nadu; repo cuts', 'AUM +15%; cost-to-income up; spread +31bp to 5.2% as funding cost fell 62bp'],
      ['Apr-Jul 2026', 'MD & CEO, CBO, CFO and CRO leave; ICRA and CARE rating watch; NHB refinance audit', 'Stock falls from ₹1,526 (10-Jul) to ₹1,212 (30-Sep)'],
      ['Q1FY27', 'New CEO\'s first full quarter', 'Disbursement +41%, PAT +23%, cost-to-income 43.7%'],
    ], source: 'Company presentations and calls; CareEdge (Jul and Sep 2026); Screener.in prices' } },
  ],
};

const HF = [...HFC, 'AAVAS'].map(s => P[s]);
const industry = {
  id: 'industry', nav: 'Industry: affordable housing', kicker: 'Industry', title: 'Affordable housing finance: a long runway, ~5% spreads, and more competition for every file',
  blocks: [
    { p: `India's affordable housing finance serves families earning a few lakh rupees a year, often informally, who need ₹5-25 lakh to buy or build a home. Specialist HFCs (Aavas, Aptus, Home First, Aadhar, India Shelter and others) lend at 11-14% against funding at 7.5-8.5%, a spread of ~5%; loan-to-value is low (Aavas ~55%), so losses are small even when borrowers miss payments. The runway is long: most such families still have no formal credit. The pressure is competition: banks and small finance banks have moved down the ticket size, and all affordable HFCs are expanding into each other's states. Aavas: "we are witnessing healthy competition across geographies. Yes, there is pressure on spreads" (CEO, Q1FY27 call).` },
    { exhibit: { type: 'table', title: `Listed housing-finance companies at the ${ASOF_TXT} close`, head: ['Company', 'Total assets FY26 (₹ cr)', 'Market value (₹ cr)', 'P/B (x)', 'P/E (x)', 'ROE FY26', 'ROA FY26'], rows: [...HF].sort((a, c) => c.assetsCr - a.assetsCr).map(p => [p.symbol === 'AAVAS' ? '**Aavas Financiers**' : shortName(p.symbol), n0(p.assetsCr), n0(p.mcapCr), n2(p.pb), n1(p.pe), `${n1(p.roe)}%`, `${n1(p.roa)}%`]), source: `Screener.in (standalone for Aavas, Can Fin, Home First, Bajaj Housing; consolidated for the rest); trailing multiples scaled to the NSE close on ${ASOF_TXT}; ROE and ROA on average FY25-26 balances` } },
    { pair: [
      { type: 'hbar', title: 'ROA, FY26: Aavas and Aptus earn the most on their assets', unit: 'Net profit ÷ average total assets, FY26 (%)', x: [...HF].sort((a, c) => c.roa - a.roa).map(p => shortName(p.symbol)), series: [{ name: 'ROA', values: [...HF].sort((a, c) => c.roa - a.roa).map(p => Math.round(p.roa * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aavas Financiers', source: 'Screener.in, GAM Research' },
      { type: 'hbar', title: '...but low leverage keeps Aavas\'s ROE mid-table', unit: 'Net profit ÷ average net worth, FY26 (%)', x: [...HF].sort((a, c) => c.roe - a.roe).map(p => shortName(p.symbol)), series: [{ name: 'ROE', values: [...HF].sort((a, c) => c.roe - a.roe).map(p => Math.round(p.roe * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aavas Financiers', source: 'Screener.in, GAM Research' },
    ] },
    { callout: '**Our view:** demand is not the constraint; execution and pricing are. Every affordable HFC can grow 20%+ if it adds branches and staff; the question is at what cost and with what losses. Aavas has the best loss record and the highest cost base of the group, so its edge is quality and its weakness is productivity.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Aavas?', title: 'Tailwind test: housing demand and lower rates help; competition and a regulator\'s glare do not',
  blocks: [
    { p: 'An industry trend only matters to a shareholder if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['Rural and small-town housing demand', 'Yes', 'Disbursement +41% in Q1FY27 (home loans +38%); monthly AUM addition up ~50% YoY; tractor sales recovering (CEO).', 'Volume is there for a lender that executes.'],
      ['Lower interest rates (125bp of repo cuts)', 'Partly', 'Cost of borrowing fell 62bp in FY26; spread rose 31bp to 5.2%. Aavas then cut its lending rate 25bp (Mar and Jun-2026); spread 5.06% in Q1 and guided "a tad below 5%".', 'A one-year margin gift, now being passed on.'],
      ['Government push for affordable housing', 'Partly', 'Aavas lends mostly to EWS/LIG families (54% of AUM); policy support keeps demand and NHB refinance available.', 'Supportive but not a margin driver.'],
      ['Digitisation and AI', 'Partly', 'Login-to-decision time cut from 13 days to 6; AI voice bot in collections; ~70% of disbursements paid out in real time.', 'Should lower opex over time; not yet visible beyond Q1.'],
      ['Competition from banks, SFBs and other HFCs', 'No', 'Pressure on spreads (CEO); balance-transfer and prepayments rose in Apr-May 2026; Aavas shifting back to lower-yield home loans to regain share.', 'Caps yields; we model a falling spread.'],
      ['Tighter regulatory scrutiny of HFCs', 'No', 'NHB thematic refinance audit, ₹1.09 cr penalty (Sep-2026); RBI rules on repossessed assets under evaluation (Q1 call).', 'Costs management time and rating headroom.'],
    ], head: ['Trend', 'Helps?', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q1FY27 and Q4FY26 presentations and calls; CareEdge (Sep-2026); GAM Research' },
    { callout: '**Our view:** demand is a real tailwind and Q1FY27 suggests Aavas can still capture it. Rates helped FY26 margins but that is being given back. We therefore model growth recovering to 17-19% with a slowly falling yield, which leaves ROE flat at ~14%.' },
  ],
};

module.exports = { business, history, industry, tailwind };

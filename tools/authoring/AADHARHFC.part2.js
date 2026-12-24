// Aadhar Housing Finance report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AADHARHFC.ctx');
const { C, SG, n0, n1, pc, Q1, P, BASE, shortName } = X;
const QN = SG.quarterly.at(-1), QO = SG.quarterly.find(q => q.q === 'Q1FY26');

const business = {
  id: 'business', nav: 'What Aadhar does', kicker: 'Company', title: 'A small-ticket mortgage lender for families the banks find hard to underwrite',
  blocks: [
    { p: `Aadhar Housing Finance is a housing-finance company (HFC) registered with the National Housing Bank. It lends to low-income households buying, building or extending their first home, mostly in tier 2-5 towns: loans of under ₹15 lakh, average ~₹11 lakh, at ~60% of the property's value. In Jun-2026 it had AUM of ₹${n0(Q1.aum)} cr across ~3.4 lakh live accounts, 628 branches in 555 districts of 22 states and union territories, and ${n0(Q1.employees)} employees. It is the largest listed affordable-housing lender by AUM. About 63% of the book is to economically weaker (EWS) and low-income (LIG) households; 55% of borrowers are salaried (often without a formal payslip) and 45% self-employed.` },
    { p: `The economics are those of a high-spread, high-touch lender. Its own loans yield 13.5% and its borrowings cost 7.7%, a spread of 5.8 percentage points, about three times a prime home lender's. Operating costs are high too (~2.9% of AUM, 36% of income) because every loan needs a field visit to assess cash income. Loan losses have stayed low (~0.25% of AUM a year), which is what turns the spread into a 4%+ return on assets.` },
    { exhibit: { type: 'table', title: 'Two products, one collateral: a family\'s own home (Jun-2026)', head: ['Product', 'AUM (₹ cr)', 'YoY growth', 'Share of AUM', 'What it is'], wide: [4], rows: [
      ['Home loans', n0(QN.hl), pc((QN.hl / QO.hl - 1) * 100), `${n1(QN.hl / QN.total * 100)}%`, 'Purchase, self-construction or extension of a first, self-occupied home; eligible for the PMAY interest subsidy'],
      ['Other mortgage loans (mainly LAP)', n0(QN.lap), pc((QN.lap / QO.lap - 1) * 100), `${n1(QN.lap / QN.total * 100)}%`, 'Loans against an owned home, mostly to the self-employed for business needs; higher yield'],
      { hl: true, cells: ['**Total**', `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', `Loan assets on balance sheet ₹${n0(Q1.loanAssets)} cr; the rest assigned to banks`] },
    ], source: 'Q1FY27 presentation p6, p8, p13 (31-Jul-2026)' } },
    { pair: [
      { type: 'stacked', title: 'Home loans grew ~18% a year; LAP faster, from a smaller base', unit: 'AUM by product (₹ \'000 crore), March; Q1FY27 = Jun-2026', x: [...SG.annual.map(a => a.fy), 'Q1FY27'], series: SG.lines.map(l => ({ name: l.name, values: [...SG.annual.map(a => a[l.key] / 1000), QN[l.key] / 1000], fmt: 'n1' })), minLabel: 2, source: 'Q1FY27 presentation p8' },
      { type: 'column', title: 'Disbursements ₹5,900 cr (FY23) to ₹9,556 cr (FY26)', unit: 'Disbursements (₹ crore)', x: SG.annual.map(a => a.fy), series: [{ name: 'Disbursements', values: SG.annual.map(a => a.dTotal), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p8' },
    ] },
    { p: 'Branches come in three sizes: main branches in larger towns, small branches in semi-urban markets and "micro" and "deep impact" outlets in tier 4-5 towns, opened cheaply and expected to break even in 9-15 months. Sourcing is in-house plus "Aadhar Mitras", local agents such as cement dealers and shopkeepers paid per lead. Underwriting is centralised for salaried borrowers and decentralised (field investigation) for the rest; a risk-containment unit samples files and re-values properties after disbursement.' },
    { callout: '**Why this matters:** Aadhar sells a commodity product (a home loan) to customers whom banks\' scorecards reject. Its edge is the process, not the product: underwriting cash incomes house by house. That process is expensive, which keeps big banks out, but it is not unique: Aavas, Home First, Aptus, India Shelter and small finance banks run versions of it. Growth and margin therefore depend on execution in new branches, not on a structural barrier.' },
  ],
};

const CA = C.corporateActions;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From DHFL\'s affordable arm to a Blackstone company, listed in 2024 and passed to a younger Blackstone fund in 2026',
  blocks: [
    { p: 'Aadhar\'s roots are DHFL Vysya Housing Finance (the Bengaluru company, incorporated 1990) and the original Aadhar Housing Finance, set up in 2010 with the International Finance Corporation as an investor to lend to low-income families. The two merged in 2017 under the Wadhawan family\'s DHFL group. When DHFL collapsed in 2019, Blackstone\'s funds bought the Wadhawans\', DHFL\'s and IFC\'s entire holding. Aadhar itself was never in default: its loan book stayed healthy through the DHFL failure. It listed in May-2024.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Nov-2017', 'DHFL Vysya merges with Aadhar', 'Created today\'s company; the DHFL link later weighed on funding'],
      ['Jun-2019', CA[1].event, 'Funding normalised; leverage cut; professional management and Blackstone nominees on the board'],
      ['May-2024', CA[2].event, '₹1,000 cr of fresh equity: net worth +43% in FY25, equity ÷ AUM ~21% → ~25%; ROE 18.4% (FY24) → 16.9% (FY25)'],
      ['Jul-2025', 'Blackstone inter-fund sale agreed at up to ₹425 and a mandatory open offer at ₹469.97 for 25.82%', 'No change to the company\'s accounts; the old fund (BCP VII, term expiring 2027) passes control to a younger one (BCP IX / Asia II)'],
      ['Feb-2026', 'Open offer: 0.17% tendered (the stock traded above the offer price). Transfers completed: 64.3% to BCP Asia II Holdco VII, 10.2% to AXDI LDII SPV 1 (Abu Dhabi)', 'Promoter holding 75.2% → 64.9%; public float 25% → 35%'],
      ['Jan-2026', 'Fresh ESOP grant', '~₹14-15 cr a quarter of staff cost from Q4FY26 (~4% of quarterly PBT)'],
      ['Feb-2026', 'Prime lending rate cut 15bp', 'Yield pressure on the floating book; spread held at 5.8%'],
      ['Q1FY27', 'Disbursements counted on cheque realisation instead of cheque handover', 'Reported Q1 disbursements ₹2,036 cr vs ₹2,359 cr on the old basis; small effect on interest income'],
    ], source: 'Annual Report FY2025-26 note 1; SEBI open-offer public announcement (25-Jul-2025) and post-offer advertisement (Feb-2026); company presentations' } },
    { callout: `**So what:** the 2026 transaction was a change of Blackstone fund, not an exit. The seller's funds were near the end of their terms; the buyer's are newer, which resets the clock on the eventual sale. The ₹425 price paid by both buyers (the Blackstone fund and AXDI) is ${pc((425 / X.price - 1) * 100)} vs the 30-Sep close: both are roughly at cost today.` },
  ],
};

const affPeers = ['AAVAS', 'HOMEFIRST', 'APTUS'].map(s => P[s]);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Affordable housing finance: a large, under-served market with more lenders chasing it',
  blocks: [
    { p: 'India\'s mortgage-to-GDP ratio is low (about 12% in Mar-2024, per the company\'s presentation citing industry data), and the housing shortage is concentrated in low-income groups. The government\'s PMAY 2.0 (Pradhan Mantri Awas Yojana) targets 30 million homes by 2029 (10 million urban, 20 million rural) and pays an interest subsidy of up to ₹1.5 lakh on small loans. The borrowers are often self-employed with cash incomes, so banks have left much of the market to specialist HFCs. That is changing: small finance banks, banks\' own affordable units, near-prime units of prime lenders (Bajaj Housing\'s "Sambhav") and new HFCs have all entered.' },
    { exhibit: { type: 'table', title: 'Listed housing-finance companies at the 30-Sep-2026 close', head: ['Company', 'Segment', 'FY26 ROE', 'FY26 revenue growth', 'P/B (x)', 'Market cap (₹ cr)'], rows: [...BASE, 'BAJAJHFL', 'AADHARHFC'].map(s => P[s]).map(p => [p.symbol === 'AADHARHFC' ? '**Aadhar Housing Finance**' : shortName(p.symbol), ['AAVAS', 'HOMEFIRST', 'APTUS', 'AADHARHFC'].includes(p.symbol) ? 'Affordable' : p.symbol === 'CANFINHOME' ? 'Prime/affordable salaried' : 'Prime', `${n1(p.roe)}%`, pc(p.revG), n1(p.pb), n0(p.mcapCr)]), source: 'Screener.in (FY26; ROE on average net worth; P/B on last published book at the NSE close), GAM Research' } },
    { p: `Among the listed affordable lenders Aadhar is the largest by AUM, with an average ticket of ~₹11 lakh and 63% of AUM with EWS/LIG households. Its FY26 ROE (${n1(P.AADHARHFC.roe)}%) sits between Aavas (${n1(P.AAVAS.roe)}%) and Aptus (${n1(P.APTUS.roe)}%). Systematix, initiating on the sector on 31-Aug-2026, wrote that competition concerns had moderated and that most affordable HFCs trade at or below their historical −1 standard-deviation valuations.` },
    { callout: '**So what:** the market is big enough for everyone to grow ~20%, but not without effort: incremental urban yields are 11.5-12% against 14-14.8% in emerging markets (CFO, Jul-2026), which is why Aadhar keeps pushing into smaller towns. Pricing power belongs to nobody in this segment; discipline on spread is a choice each lender makes.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the affordable-housing tailwind reach Aadhar? Yes, in volume; not in margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Aadhar?', 'Evidence'], wide: [2], rows: [
      ['Low mortgage penetration, housing shortage', 'Yes', 'AUM +20-23% a year FY24-26; disbursements +17% in FY26'],
      ['PMAY 2.0 subsidy and government push', 'Partly', '63% of AUM to EWS/LIG households; subsidy helps demand but is not a lender margin'],
      ['Rate cuts (2025-26)', 'Mixed', 'Cost of borrowing eased; PLR cut 15bp in Feb-26 passed savings on; spread flat at 5.8%'],
      ['Formalisation and digital data (GST, UPI)', 'Partly', 'Helps underwrite cash incomes; also helps competitors and banks move down-market'],
      ['Sector consolidation after DHFL/IL&FS', 'Yes', 'Funding from 43 lenders, AA+ rating (CARE upgrade), cost of borrowing ~7.7%'],
    ], source: 'Company presentations and calls (May-Jul 2026); GAM Research' } },
    { p: `Compared with its listed affordable peers, Aadhar grew revenue ${pc(P.AADHARHFC.revG)} in FY26 vs Aavas ${pc(affPeers[0].revG)}, Home First ${pc(affPeers[1].revG)} and Aptus ${pc(affPeers[2].revG)}: the tailwind is real for the whole group, and Aadhar is not outgrowing it.` },
    { callout: '**Verdict:** the tailwind reaches Aadhar in volume (20% growth is credible for several years) but not in margin: spreads are held, not widened, and the cost of finding and checking each borrower does not fall much with scale.' },
  ],
};

module.exports = { business, history, industry, tailwind };

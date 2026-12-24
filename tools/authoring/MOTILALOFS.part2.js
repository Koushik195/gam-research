// MOFSL report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./MOTILALOFS.ctx');
const { C, SA, Q1, n0, A, b } = X;
const fy26 = SA.at(-1);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A founder-run capital-markets group: four businesses that earn fees and interest, plus a ₹10,500 cr book of its own money',
  blocks: [
    { p: `Motilal Oswal Financial Services (MOFSL) started as a stockbroker in 1987 and now has five parts. **Asset and Private Wealth Management** (Q1FY27 operating PAT ₹335 cr, 55% of the total): mutual funds, PMS and AIFs (AMC AUM ₹1.90 lakh crore), MO Alternates (private equity, real estate, private credit; AUM +99% YoY) and private wealth for rich families (AUM ₹2.4 lakh crore, ${Q1.pwmRms} relationship managers). **Wealth Management** (₹161 cr): retail broking (7.6% share of average daily turnover incl. commodities), distribution of funds and insurance (₹${n0(Q1.distributionAum)} cr of distribution AUM) and margin funding / loans against shares (₹${n0(Q1.wmLoanBook)} cr). **Capital Markets** (₹76 cr): institutional equities (366 companies covered, FY26 deck) and investment banking (#2 in QIPs and IPOs in Q1FY27). **Housing Finance** (₹32 cr): Motilal Oswal Home Finance, affordable home loans of ₹${n0(Q1.hfcAum)} cr. **Treasury**: ₹${n0(Q1.treasuryBook)} cr of the group's own money, mostly in its own funds; its gains are reported separately (Q1FY27 ₹904 cr incl. OCI).` },
    { pair: [
      { type: 'hbar', title: 'Where Q1FY27 operating PAT came from', unit: '₹ crore, company basis', x: ['Asset & private wealth', 'Wealth management', 'Capital markets', 'Housing finance'], series: [{ name: 'PAT', values: [335, 161, 76, 32], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.17' },
      { type: 'hbar', title: 'Net worth the company allocates to each part, Jun-2026', unit: '₹ crore', x: ['Asset & private wealth', 'Wealth management', 'Capital markets', 'Housing finance', 'Treasury (after capital lent to the businesses)'], series: [{ name: 'Net worth', values: [Q1.segNw.apwm, Q1.segNw.wm, Q1.segNw.cm, Q1.segNw.hfc, Q1.segNw.treasury], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.19 (post-minority)' },
    ] },
    { callout: `**Recurring revenue now two-thirds.** Annual recurring revenue (management and advisory fees, distribution trail, net interest income) was ${Q1.arrShare}% of net revenue in Q1FY27, against 55% in FY22 and 60% in FY26; broking fell from 37% of net revenue in FY21 to 22% (Q1FY27 deck p.15). Fee income alone is ~${Q1.feeShare}%. The rest is broking and lumpy distribution, deal and placement fees.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Four decades, one listing, three buybacks and a 3:1 bonus; no equity raised since the IPO',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.year, h.event]), source: 'Q1FY27 deck pp.3, 6; Q4FY24 deck p.9; Q4FY26 deck p.16' } },
    { p: `**Effect on the numbers.** The 2024 bonus (3 new shares for each held) took the share count from ~15 cr to ~60 cr; every per-share figure in this report is bonus-adjusted (Screener). Our share count is ${X.sh.toFixed(2)} cr (FY26 profit for EPS ÷ EPS). There are no warrants or convertibles outstanding in the documents we read; ESOP allotments are small. FY26 EPS ₹${A.eps[b].toFixed(2)}, dividend ~₹6 a share (Screener payout 19%).` },
    { callout: '**The segment format changed in FY25.** Until FY24 the deck reported Capital Markets (incl. retail broking) and Asset & Wealth Management; since FY25 it reports Asset & Private Wealth Management, Wealth Management (retail broking, distribution, lending), Capital Markets (institutional) and Housing Finance. Group totals are comparable; segment lines are not, so our history charts use totals before FY25.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Savings moving into markets: funds and wealth grow ~18-20% a year; broking is crowded and regulated hard',
  blocks: [
    { p: 'Indian household assets were about USD 14.5 trillion in FY25, and the share held in shares and funds keeps rising (Q4FY26 deck). UBS (Jun-2026) expects mutual-fund industry AUM to grow ~18% a year to FY30E and HNI wealth and alternatives 20%+. MOFSL takes more than its share of new money: its net mutual-fund flows were 4.2% of the industry\'s in Q1FY27 and its SIP inflows 4.3%, against a 2.9% share of AUM (Q1FY27 deck p.2). Broking is the opposite: discount brokers took most new clients, and SEBI\'s index-derivative rules (from 20-Nov-2024) and later steps cut F&O volumes across the industry.' },
    { exhibit: { type: 'table', title: 'Who MOFSL competes with', head: ['Business', 'Rivals', 'How they compete'], wide: [2], rows: [
      ['Mutual funds, PMS, AIFs', 'HDFC AMC, Nippon, ICICI Pru, SBI; boutique PMS houses', 'Scale and distribution; MOFSL\'s funds are young (many lack a three-year record) and concentrated in growth styles'],
      ['Alternatives', '360 ONE, Kotak Alternates, Nuvama, global PE firms', 'Fund-raising track record; MO Alternates\' private credit fund raised ₹2,435 cr in Q1FY27'],
      ['Private wealth', '360 ONE, Nuvama, Anand Rathi Wealth, private banks', 'Relationship managers move with their books'],
      ['Retail broking', 'Zerodha, Groww, Angel One, banks\' brokers', 'Price; MOFSL is a full-service, advice-led broker; F&O premium share 7.6% in Q1FY27'],
      ['Institutional equities, IB', 'Kotak, ICICI Securities, Axis, JM, global banks', 'Research coverage and deal league tables'],
      ['Affordable housing finance', 'Aavas, Aptus, Home First, banks', 'Cost of funds; MOHFL earns an 8% ROE'],
    ], source: 'Q1FY27 deck and call; UBS (12-Jun-2026, Business Today); GAM Research' } },
    { callout: '**Regulation is the swing factor.** SEBI sets mutual-fund expense caps and distributor commissions, F&O rules and broker charges; the RBI regulates the housing-finance arm. MOFSL has paid small SEBI penalties and one settlement in 2025 (governance chapter). Management says the 2026 STT increase has not materially hit F&O volumes (IndiaInfoline, 24-Jul-2026).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the move to markets reach MOFSL? Yes in asset management and private wealth; not in retail broking',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what MOFSL captured', head: ['Measure', 'Industry', 'MOFSL', 'Verdict'], rows: [
      ['Mutual-fund flows', 'AUM ~18% a year to FY30E (UBS)', `Net flow share ${Q1.flowShare}% vs AUM share ${Q1.aumShare}%; SIP share ${Q1.sipShare}%`, 'Ahead'],
      ['Wealth and alternatives', '20%+ a year (UBS)', 'PWM AUM +37% YoY, MO Alternates AUM +99% (Q1FY27)', 'Ahead'],
      ['Retail broking', 'Volumes capped by F&O rules', `ADTO share ${Q1.adtoShare}% (Q1FY27); Wealth Management PAT −7% YoY`, 'Behind'],
      ['Capital-market deals', 'Strong IPO/QIP pipeline in 2026', '#2 on QIP and IPO league tables in Q1FY27; segment PAT −25% YoY', 'Mixed (lumpy)'],
      ['Housing finance', 'Affordable housing credit growing', `AUM +23% YoY to ₹${n0(Q1.hfcAum)} cr; ROE ${Q1.hfcRoe}%`, 'In line, low returns'],
    ], source: 'Q1FY27 deck pp.2, 17, 39-43; UBS (12-Jun-2026); GAM Research' } },
    { callout: `**Verdict: the tailwind reaches MOFSL where the money is going (funds, wealth, alternatives)**, which is now over half of operating PAT (${Math.round(335 / 609 * 100)}% in Q1FY27, 42% in FY25). It does not reach retail broking, the business MOFSL was built on: our forecasts grow Wealth Management only ~11% a year from a lower FY27E. Operating PAT ${n0(fy26.opPat)} cr in FY26 rises to ₹${n0(X.BU.opPat[2])} cr in FY29E on our numbers.` },
  ],
};

module.exports = { business, history, industry, tailwind };

// 360 ONE WAM report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./360ONE.ctx');
const { C, A, b, n0, n1, Q1, FY26, SA } = X;
const P = C.profile;
const lakh = v => (v / 100000).toFixed(2);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A wealth manager for India\'s richest families, with an asset manager and a loan book attached',
  blocks: [
    { p: `360 ONE (formerly IIFL Wealth) advises and manages money for about ${n0(P.families)} wealthy families, ${n0(P.clients10crPlus)}+ of them with ₹10 cr or more, and 600+ corporate treasuries. It earns money in two ways. **Recurring revenue (ARR)** is a fee on assets it manages or advises on, charged every year: advisory accounts (360 ONE Plus, ~0.26%), trail fees on mutual funds and managed accounts it distributes (~0.60%), its own funds (asset management, ~0.83%, incl. private-credit and real-estate AIFs) and the spread on loans to clients (~5% net of funding). ARR revenue was ₹${n0(Q1.arr)} cr in Q1FY27 on ₹${lakh(P.arrAumCr)} lakh crore of ARR assets, a retention of ${Q1.arrRetention}%. **Transactional and brokerage revenue (TBR)** comes from placing new products, broking (incl. B&K Securities, bought in 2025) and structuring: ₹${n0(Q1.tbr)} cr in Q1FY27. Another ₹${lakh(P.totalAumCr - P.arrAumCr)} lakh crore of client assets (custody, direct stocks, one-time placements) earns no recurring fee.` },
    { pair: [
      { type: 'hbar', title: 'ARR assets by type, Jun-2026', unit: '₹ \'000 crore', x: ['360 ONE Plus (advisory)', 'Distribution assets earning trail', 'Asset management (own funds)', 'Lending book'], series: [{ name: 'AUM', values: [Math.round(P.plusAumCr / 1000), Math.round(P.distributionAumCr / 1000), Math.round(P.amcAumCr / 1000), Math.round(P.lendingBookCr / 1000)], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.11, 13, 16' },
      { type: 'hbar', title: 'Where Q1FY27 revenue came from', unit: '₹ crore, company (net) basis', x: ['Wealth ARR (incl. lending spread)', 'Asset-management ARR', 'Carry (in ARR)', 'Transactional and broking (TBR)'], series: [{ name: 'Revenue', values: [406, Q1.arr - 406 - Q1.carry, Q1.carry, Q1.tbr], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.7, 12-13 (wealth ARR ₹406 cr; asset management = total ARR less wealth less carry; GAM arithmetic)' },
    ] },
    { callout: `**Why the very rich matter.** About ${P.shareOfWealthAum10crPlus}% of wealth AUM comes from families with ₹10 cr+ (deck). Such clients bring large mandates, use advice, credit and private-market funds, and are served by senior relationship managers; the company plans to add 30-40 a year (Q1FY27 deck). The newer HNI business (₹${n0(P.hniAumCr)} cr) and ET Money (mass affluent) are still loss-making or near break-even; the UBS India book (acquired 2025) adds offshore-linked clients.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From IIFL\'s wealth arm to a Bain-backed independent, with three acquisitions and two warrant issues since 2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; company filings; press reports as noted' } },
    { exhibit: { type: 'table', title: 'Shares issued since 2024 and outstanding warrants', head: ['When', 'What', 'Source'], wide: [1], rows: [
      ...C.shareIssues.map(s => [s.when.length > 4 ? X.shortDate(s.when) : s.when, s.what, s.src]),
      ...C.warrants.map(w => [X.shortDate(w.allotted), `Warrants to ${w.holder.split(' (')[0]}: ${(w.number / 1e5).toFixed(1)} lakh at ₹${w.price}; ₹${n0(w.paidCr)} cr paid, ₹${n0(w.balanceCr)} cr due on conversion (within 18 months of allotment)`, w.src]),
    ], source: 'AR FY26' } },
    { p: `**Effect on the numbers.** Shares rose from ${n1(A.shares[b - 3])} cr (Mar-2023) to ${n1(A.shares[b])} cr (Mar-2026), +${Math.round((A.shares[b] / A.shares[b - 3] - 1) * 100)}%, through the QIP, the two acquisitions and ESOP allotments. Every per-share figure here is on the post-split, post-bonus basis. We do not include the ~2.38 cr warrant shares in our base count (they are not yet issued); the valuation chapter shows the fully diluted target. FY26 EPS ₹${n1(A.eps[b])} (Screener; basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted} in the AR), dividend ₹${FY26.dps}.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A fast-growing pool of very rich Indians, still mostly self-managed; banks, brokers and new firms all want it',
  blocks: [
    { p: 'India\'s population with more than USD 30 mn (ultra-high net worth) was ~19,900 in 2026 and is expected to exceed 25,000 by 2031; billionaires are expected to rise from 207 to 313 (MOSL, 18-Sep-2026, citing industry wealth reports). Only ~15% of Indian wealth is professionally managed, against ~75% in mature markets, and the top ten wealth managers together manage more than ₹25 lakh crore (same source). 360 ONE puts its addressable market at 40,000-45,000 UHNI households (Q1FY27 call). Money is moving from direct holdings of shares and property into managed portfolios, advisory accounts and private-market funds (private credit, real estate, private equity), which earn higher fees than mutual funds.' },
    { exhibit: { type: 'table', title: 'Who competes for the same clients', head: ['Type', 'Examples', 'How they compete'], wide: [2], rows: [
      ['Independent wealth managers (listed)', 'Nuvama Wealth, Anand Rathi Wealth, IIFL Capital (broking)', 'Nuvama is the closest rival in UHNI and private markets; Anand Rathi serves HNIs with structured products'],
      ['Banks\' private banking units', 'Kotak, HDFC Bank, ICICI, Axis (Burgundy)', 'Balance-sheet relationships; cheaper credit; distribution of in-house products'],
      ['Foreign banks', 'Citi, Standard Chartered, HSBC (UBS sold its onshore book to 360 ONE)', 'Offshore and global access; several have scaled back onshore wealth in India'],
      ['New entrants', 'Family offices, Godrej-backed and venture-funded wealth firms', 'Hire relationship managers with their books; lift pay (Q1FY27 call: a "24-30 month" cycle to rebuild books)'],
    ], source: 'MOSL (18-Sep-2026); Q1FY27 call; GAM Research' } },
    { callout: '**Regulation.** Advisory accounts sit under SEBI\'s investment-adviser rules, funds under the AMC, PMS and AIF regulations, and the lending arm under the RBI\'s NBFC rules. Distribution fees on mutual funds depend on SEBI\'s expense-ratio caps (cut again in 2026 for mutual funds), which is one reason the company is moving clients to advisory and its own funds. We found no regulatory action against the company in the documents we read (governance chapter).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the rise of Indian wealth reach 360 ONE? Yes in assets and clients, less so in fee rate',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what 360 ONE captured', head: ['Measure', 'Industry', '360 ONE', 'Verdict'], rows: [
      ['UHNI population (USD 30 mn+)', '~5% a year to 2031 (19,900 to 25,000+)', `Clients with ₹10 cr+: ${SA[0].clients10cr.toLocaleString('en-IN')} (FY21) to ${SA.at(-1).clients10cr.toLocaleString('en-IN')} (FY26), ~16% a year`, 'Ahead'],
      ['Wealth AUM', 'Top ten managers > ₹25 lakh crore', `Wealth ARR AUM ₹${n0(SA[0].wealthArr)} cr to ₹${n0(SA.at(-1).wealthArr)} cr (FY21-26), ~${Math.round((Math.pow(SA.at(-1).wealthArr / SA[0].wealthArr, 1 / 5) - 1) * 100)}% a year`, 'Ahead (incl. UBS India)'],
      ['Net flows', '–', `ARR net flows ₹${n0(FY26.arrNetFlows)} cr in FY26 incl. acquired books; ₹35,199 cr organic, ${Math.round(35199 / SA.at(-2).closeArr * 100)}% of opening ARR AUM`, 'Organic flows inside the 12-15% guidance'],
      ['Fee rate', 'Mutual-fund trail fees capped and cut by SEBI', `ARR retention ex-carry ${SA[0].retExCarryPct}% to ${SA.at(-1).retExCarryPct}%`, 'Behind: the mix moves to advisory'],
      ['Asset management', '–', `AMC AUM ₹${n0(SA[0].amcAum)} cr to ₹${n0(SA.at(-1).amcAum)} cr; net outflows of ₹${n0(-Q1.amcNetFlows)} cr in Q1FY27`, 'Mixed'],
    ], source: 'Company decks FY21-Q1FY27; MOSL 18-Sep-2026; GAM arithmetic' } },
    { callout: '**Verdict: the tailwind reaches 360 ONE in clients and assets**, faster than the industry, helped by acquisitions (UBS India, B&K). It reaches revenue more slowly because new money goes into lower-fee advisory and the listed-equity funds are losing money. Our forecasts grow average ARR assets ~19-22% a year and cut the fee rate ~1 bp a year (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };

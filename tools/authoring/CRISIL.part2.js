// CRISIL report, part 2: what the company does, history, the two markets it sells into and the shifts behind them.
const X = require('./CRISIL.ctx');
const { C, SA, n0, n1 } = X;
const P = C.profile, G = C.geography, c25 = SA.find(a => a.fy === 'CY25'), c24 = SA.find(a => a.fy === 'CY24');
const geoTot = o => Object.values(o).reduce((s, v) => s + v, 0);
const geoPct = (o, k) => Math.round(o[k] / geoTot(o) * 100);

const business = {
  id: 'business', nav: 'What Crisil does', kicker: 'The business', title: 'Two businesses under one name: India\'s largest rating agency and a global research shop for banks',
  blocks: [
    { p: `Crisil was India's first rating agency (1987) and has been controlled by S&P Global since 2005. Since a January-2025 rebrand it presents four businesses, reported as two segments:` },
    { bullets: [
      `**Crisil Ratings** (inside the Ratings segment): ratings of Indian bonds, commercial paper and bank loans, paid by the borrower at the start and every year after ("surveillance"). ${P.ratingsOutstanding} ratings outstanding; ${P.newBlrsCy25} new bank-loan ratings in CY25. Also an ESG rating arm (SEBI Category 1).`,
      `**Global Analytical Centre (GAC)** (also in Ratings): ${P.gacTeam}. Paid by S&P at cost plus a fixed margin. S&P Global Ratings entities paid Crisil ₹${n0(C.relatedParty.spRatingsCy25)} cr in CY25, about 35% of segment revenue.`,
      `**Crisil Coalition Greenwich** (RAS): benchmarking and market-share data for investment banks, commercial banks and asset managers. ${P.coalitionGreenwich}. PriceMetrix (wealth-management benchmarking) joined in Nov-2025.`,
      `**Crisil Integral IQ** (RAS; was Global Research & Risk Solutions): outsourced research, risk modelling, lending operations and analytics for global banks and buy-side firms. ${P.integralIq}.`,
      `**Crisil Intelligence** (RAS; was Market Intelligence & Analytics): Indian industry research, consulting (incl. infrastructure and energy), risk software for Indian lenders, fixed-income indices, and the valuation of debt for mutual funds. ${P.intelligence}.`,
    ] },
    { pair: [
      { type: 'hbar', title: 'Revenue by segment, CY25', unit: '₹ crore', x: ['Research, Analytics & Solutions', 'Ratings (incl. S&P work)'], series: [{ name: 'Revenue', values: [c25.rasRev, c25.ratRev], fmt: 'num' }], labels: 'all', source: 'AR 2025 MD&A and note 39' },
      { type: 'hbar', title: 'Segment profit, CY25: Ratings earns almost as much on 30% of revenue', unit: '₹ crore', x: ['Research, Analytics & Solutions', 'Ratings (incl. S&P work)'], series: [{ name: 'Segment profit', values: [c25.rasProfit, c25.ratProfit], fmt: 'num' }], labels: 'all', source: 'AR 2025 MD&A and note 39' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Revenue by customer location, CY25: 69% outside India', unit: '% of revenue', x: ['North America', 'India', 'Europe', 'Rest of world'], series: [{ name: 'Share', values: ['NorthAmerica', 'India', 'Europe', 'RoW'].map(k => geoPct(G.cy25, k)), fmt: 'pct' }], labels: 'all', source: 'AR 2025 note 39' },
      { type: 'column', title: 'Revenue by location: India and overseas', unit: '₹ crore', x: ['CY24', 'CY25'], series: [{ name: 'India', values: [G.cy24.India, G.cy25.India], fmt: 'num' }, { name: 'Overseas', values: [geoTot(G.cy24) - G.cy24.India, geoTot(G.cy25) - G.cy25.India], fmt: 'num' }], labels: 'all', source: 'AR 2025 note 39' },
    ] },
    { callout: `**Read it as two stocks.** Ratings is an Indian regulated franchise growing with the bond and loan market, at a ${n1(c25.ratProfit / c25.ratRev * 100)}% segment margin. RAS is a global, dollar-billed research and data business sold to large banks, at ${n1(c25.rasProfit / c25.rasRev * 100)}%, with India as the delivery centre. In CY25 Ratings made ${Math.round(c25.ratProfit / (c25.ratProfit + c25.rasProfit) * 100)}% of segment profit on ${Math.round(c25.ratRev / (c25.ratRev + c25.rasRev) * 100)}% of revenue. Sub-business revenue (Coalition Greenwich vs Integral IQ vs Intelligence; domestic ratings vs GAC) is not disclosed; management says Coalition Greenwich and Integral IQ are the two largest parts of RAS.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From an ICICI-UTI rating agency to an S&P subsidiary that earns most of its money abroad',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'Crisil history page; press release 9-Jan-2025; AR 2025' } },
    { p: 'Two features of the history matter for the stock. First, **almost all of RAS was bought**: Irevna (2005), Pipal (2010), Coalition (2012), Greenwich Associates (2019-20) and PriceMetrix (2025). Organic growth in RAS has been slower than the headline, and each deal arrives with intangibles to amortise. Second, **the S&P link runs both ways**: S&P is the controlling shareholder and also Crisil\'s single largest customer (13% of CY25 revenue), and the GAC exists because S&P chose to put its analytical back office in Crisil rather than in its own captive.' },
  ],
};

const industry = {
  id: 'industry', nav: 'The markets it sells into', kicker: 'Industry', title: 'Indian credit keeps growing; bond issuance fell in 2026, and global banks keep moving analytical work to India',
  blocks: [
    { p: `**Ratings: the Indian debt market.** Every listed bond, commercial paper and most bank loans above a threshold need a rating, and the borrower pays. Fees come from new ratings (linked to issuance) and annual surveillance (linked to the stock of rated debt), so revenue lags issuance by a year or more. Corporate bond issuance was flat at ~₹11.2 trillion in CY24 and CY25, then fell 18% in H1 CY26 (−26% in Q2) as yields rose and banks lent more cheaply than the bond market (Prime Database, company decks). Bank credit grew 14.5% (Feb-2026); Crisil expects ~13% in FY27. Crisil Ratings still grew revenue 21% in H1 CY26: surveillance fees on the 2024-25 wins and bank-loan ratings carried it. SEBI's Jan-2026 amendment lets rating agencies rate instruments under other financial regulators, and its FY26 annual report counts Crisil with ${P.freshRatingsFy26.crisil} of ${P.freshRatingsFy26.industry} fresh ratings.` },
    { p: '**RAS: global banks\' spending on data, research and outsourced analytics.** Coalition Greenwich sells benchmarks that banks contribute to and buy back; Integral IQ competes with KPOs, consultancies and the banks\' own global capability centres (GCCs) in India for research, risk and lending work. Two shifts pull in opposite directions. Banks keep moving analytical work to lower-cost centres (Crisil\'s pitch: it is already there, with domain depth). But the banks\' own India centres take more of that work in-house, and GenAI can automate parts of research, data extraction and model documentation. Management calls GenAI an opportunity and has launched AI products (GenEye Credit, DeepMine, Myron AI), but no revenue figures.' },
    { exhibit: { type: 'table', title: 'What drives each business', head: ['Business', 'Main driver', 'Recent evidence', 'Direction for CY27-28E'], wide: [2], rows: [
      ['Crisil Ratings', 'Stock and issuance of rated debt; bank-loan ratings; pricing', 'Revenue +15.7% in CY25 and +18.9% in Q1 CY26 against flat-to-falling issuance', 'Mid-teens, slower than H1 CY26 as weak 2026 issuance feeds through'],
      ['GAC (S&P work)', 'How much analytical work S&P delegates', 'S&P Ratings paid ₹382 cr in CY25 (+21%)', 'Low-to-mid teens (Kotak: ~13%); depends on S&P alone'],
      ['Coalition Greenwich', 'Bank and asset-manager budgets for benchmarks', 'Q1 CY26 helped by US$4.5 mn of early renewals; PriceMetrix added', 'High single digit in dollars'],
      ['Integral IQ', 'Outsourcing of research, risk and lending work by global banks', 'Part of RAS +32% in H1 CY26 (incl. currency)', 'Mid-to-high single digit; GenAI and GCCs the swing'],
      ['Crisil Intelligence', 'Indian corporate, bank and infrastructure activity; MF debt valuations', 'Not disclosed separately', 'Low double digit (our view)'],
    ], source: 'Company decks and 20-Apr-2026 call; AR 2025; Kotak (5-Jan-2026 summary); GAM Research' } },
    { pair: [
      { type: 'column', title: 'Corporate bond issuance: flat for two years, down in 2026', unit: '₹ billion (Prime Database)', x: ['CY24', 'CY25', 'H1 CY25', 'H1 CY26'], series: [{ name: 'Issuance', values: [11245, 11195, 6672, 5456], fmt: 'num' }], labels: 'all', source: 'Prime Database via Crisil decks (Apr-2026, Jul-2026)' },
      { type: 'column', title: 'Ratings revenue kept growing anyway', unit: 'Ratings segment revenue (₹ crore)', x: ['CY22', 'CY23', 'CY24', 'CY25', 'H1 CY25', 'H1 CY26'], series: [{ name: 'Ratings', values: [...SA.map(a => a.ratRev), X.H.H1CY25.ratRev, X.H.H1CY26.ratRev], fmt: 'num' }], labels: 'all', source: 'Company decks; AR 2025' },
    ] },
  ],
};

module.exports = { business, history, industry };

// Grasim report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GRASIM.ctx');
const { C, D, SA, n0, n1, LISTED, listedMv, mcap, price } = X;
const A26 = SA[SA.length - 1], CS = C.segmentsFY26;

const business = {
  id: 'business', nav: 'What Grasim does', kicker: 'The business', title: 'Two companies in one: an operator of fibre, chemicals and two start-ups, and the holder of UltraTech and ABCL',
  blocks: [
    { p: `Grasim is the Aditya Birla Group's flagship. **As an operator** (the standalone company) it makes cellulosic staple fibre and yarn (VSF/CFY: ₹${n0(A26.vsfRev)} cr revenue, ₹${n0(A26.vsfEbitda)} cr EBITDA in FY26), chlor-alkali and chlorine-based chemicals (₹${n0(A26.chemRev)} cr / ₹${n0(A26.chemEbitda)} cr), linen textiles and insulators (₹${n0(A26.othRev)} cr / ₹${n0(A26.othEbitda)} cr), and runs two businesses started in 2023-24: **Birla Opus** decorative paints (~₹4,800 cr revenue in FY26 on our split) and **Birla Pivot**, a B2B e-commerce platform for building materials, metals and chemicals (~₹8,000 cr). Together the two lost ~₹1,500 cr of EBITDA in FY26. **As a holding company** it owns 56.11% of UltraTech Cement, ~52.3% of Aditya Birla Capital (lending, insurance, asset management), 70.57% of Aditya Birla Renewables, and minority stakes in Hindalco (3.92%), Vodafone Idea (3.06%), ABFRL and ABLBL (8% each).` },
    { p: `The listed stakes were worth ₹${n0(listedMv)} cr at the ${X.ASOF_TXT} close, ${n1(listedMv / mcap * 100)}% of Grasim's own market value (₹${n0(mcap)} cr at ₹${n0(price)}). Consolidated accounts add UltraTech and ABCL line by line (FY26 revenue ₹${n0(C.business.consolidatedFY26.revenue)} cr, profit to owners ₹${n0(C.business.consolidatedFY26.patOwners)} cr), which hides the operating businesses; we model the standalone company and value the stakes at market.` },
    { exhibit: { type: 'table', title: 'The parts of Grasim (FY26 unless stated)', head: ['Part', 'What it is', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'How we value it'], wide: [1, 4], rows: [
      ['Cellulosic fibres', 'VSF (~880K TPA in India) and CFY; specialty fibres 27% of Q1FY27 volume; Lyocell expansion', n0(A26.vsfRev), n0(A26.vsfEbitda), `${X.MULT.base}x Sep-28E EBITDA`],
      ['Chemicals', 'Caustic soda 1.5 MTPA (India #1), chlorine derivatives, epoxy (specialty 30% of revenue)', n0(A26.chemRev), n0(A26.chemEbitda), `${X.MULT.base}x Sep-28E EBITDA`],
      ['Textiles + insulators', 'Linen (Jaya Shree, Linen Club) and porcelain/polymer insulators', n0(A26.othRev), n0(A26.othEbitda), `${X.MULT.base}x Sep-28E EBITDA`],
      ['Birla Opus (paints)', '#3 decorative paints brand; six plants, 1,332 MLPA', '~4,790', 'loss', `${X.VAL.OPUS_X.base}x Sep-28E sales less losses`],
      ['Birla Pivot (B2B)', 'Digital procurement of steel, cement, bitumen, metals, chemicals', '~7,980', 'loss', `${X.VAL.PIVOT_X.base}x Sep-28E sales less losses`],
      ...LISTED.map(s => [s.name, `Listed stake (${s.pct})`, '–', '–', `₹${n0(s.mv)} cr at market (holdco discount on the total)`]),
      ['Aditya Birla Renewables', '70.57%; ~2 GWp operating; buying Shell\'s Solenergi (₹17,200 cr EV)', '924', '734', 'At cost (₹1,253 cr), inside net debt'],
    ], source: 'AR FY26 segment note and MD&A; Q1FY27 deck; NSE closes 30-Sep-2026; GAM split of paints and B2B' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Seventy-nine years of reshaping: cement spun into UltraTech, finance into ABCL, and now paints',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'AR FY26, company filings' } },
    { p: 'Two corporate actions matter for the model. First, the **Jan-2024 rights issue** (₹4,000 cr at ₹1,812, partly paid): the first call (₹453) and the second and final call (₹906) were made in Jul-2024 and Jan-2025, so at Mar-2026 only 56,260 of 68.06 cr shares were still partly paid; we use 68.06 cr shares and no dilution remains. Second, the **Jun-2026 ABCL preferential issue**: Grasim paid ₹2,880 cr at ₹356 a share (~8.09 cr shares) to keep its stake at 52.30% fully diluted. This cash left after our Mar-26 base year, so our SOTP deducts it with the ABCL stake.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Fibre and caustic are priced off China; paints is a crowded growth market; B2B is a land-grab',
  blocks: [
    { p: D.industry.vsf }, { p: D.industry.chemicals }, { p: D.industry.paints }, { p: D.industry.b2b },
    { exhibit: { type: 'table', title: 'Who Grasim competes with', head: ['Business', 'Rivals'], wide: [1], rows: D.competition, source: 'Company filings; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Grasim? Housing yes (via UltraTech and paints); fibre and chemicals only through the cycle',
  blocks: [
    { verdicts: [
      ['Housing and infrastructure', 'Yes, mostly through UltraTech', 'UltraTech volumes +12% in Q1FY27; Opus and Pivot sell into the same demand.', 'The biggest part of the value rides it, at market price.'],
      ['Textile demand / fibre substitution', 'Partly', 'India cellulosic fibre demand +9.4% a year (CY15-25); but Q1FY27 CFY volume −7% on weak textile demand.', 'Volume grows; price is set in China.'],
      ['Chemicals (alumina, pharma, water, PVC)', 'Partly', 'Chlorine integration rising to ~68%; CPVC and ECH replace imports.', 'Mix improves; caustic remains a commodity.'],
      ['Decorative paints growth', 'Yes, but contested', 'Opus gained ~30 bps share QoQ; industry cut prices then raised them on costs.', 'Share comes at a cost; profit is the test.'],
      ['Financialisation', 'Yes, via ABCL', 'ABCL lending book +32% YoY to ₹2.19 lakh cr (Jun-26).', 'Priced at market.'],
    ], head: ['Tailwind', 'Reaches Grasim?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 deck and call' },
  ],
};

module.exports = { business, history, industry, tailwind };

// Clean Science report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CLEAN.ctx');
const { C, D, SA, n0, n1, A, b, FY26, Q1 } = X;
const B = C.business, rup = s => String(s).replace(/Rs ?/g, '₹'), PS = C.promoterSales;
const f26 = SA[SA.length - 1], s26 = B.segmentsFy26Standalone;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A maker of a dozen niche molecules by its own green routes, now adding plastics additives',
  blocks: [
    { p: `Clean Science and Technology, founded in Pune in 2003 by three chemical engineers and a pharmacist from the Boob and Sikchi families, makes specialty chemicals by catalytic processes it developed itself. Its routes use fewer steps, less solvent, less effluent and less energy than the textbook batch processes, so it can sell the same molecule cheaper and still earn a high margin. It is the world's largest maker (by its own account) of MEHQ, a chemical that stops acrylic acid from polymerising in tanks and pipes, of BHA, an antioxidant in animal feed and food, of anisole and of 4-MAP, a sunscreen ingredient. FY26 consolidated revenue was ₹${n0(A.sales[b])} cr, ${B.exports.consolidatedPct}% from exports to 500+ customers in 35+ countries. It has four plants and four R&D labs, all at Kurkumbh near Pune, ${B.employees} permanent employees in the parent and no debt.` },
    { exhibit: { type: 'table', title: 'What it sells', head: ['Product', 'Family', 'Use and position'], wide: [2], rows: B.products.map(p => [p[0], p[1], rup(p[2])]), source: 'AR FY26 MD&A (product segment review); Q1FY27 deck; Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'donut', title: 'Standalone FY26: performance chemicals are 72%', unit: '% of standalone revenue', x: ['Performance chemicals', 'Pharma & agro intermediates', 'FMCG chemicals'], series: [{ name: 'Share', values: [s26.performance.pct, s26.pharmaAgro.pct, s26.fmcg.pct], fmt: 'pct0' }], source: 'AR FY26 MD&A (standalone)' },
      { type: 'column', title: 'Consolidated revenue: legacy flat, Clean Fino-Chem rising', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Legacy (standalone)', values: SA.map(a => a.legRev), fmt: 'num' }, { name: 'Clean Fino-Chem (outside sales)', values: SA.map(a => a.cfclRev), fmt: 'num', color: '#8a8f98' }], labels: 'none', source: 'Q1FY27 deck; Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'The engine room', head: ['', 'What Clean Science has'], wide: [1], rows: [
      ['Plants', 'Units 1-3 (standalone; 7, 4 and 5 dedicated plants) and Unit 4 (Clean Fino-Chem, 34 acres, commissioned March 2024), all at Kurkumbh MIDC; zero liquid discharge; ~20 MW of solar'],
      ['Exports', `${B.exports.standaloneFy26Pct}% of standalone revenue in FY26 (₹${n0(B.exports.standaloneFy26Rs)} cr; ₹${n0(B.exports.standaloneFy25Rs)} cr in FY25); 72% in FY23; HALS ~${B.exports.halsExportShareQ1fy27}% exported in Q1FY27`],
      ['Customers', `500+; over ${B.repeatRevenuePct}% of revenue from repeat customers; five-year contract with Kemin (US) for BHA, BHT, TBHQ and AP`],
      ['Concentration', `Top four legacy products ~${B.mixQ1fy27Consolidated.top4LegacyShareQ4fy23}% of sales in Q4FY23, ~${B.mixQ1fy27Consolidated.top4LegacyShare}% in Q1FY27`],
      ['Subsidiaries', 'Clean Fino-Chem Ltd (100%; ~₹850 cr invested by Jun-2026); a European subsidiary (Netherlands) operating from mid-Sep-2026'],
      ['Credit rating', 'CRISIL AA-/Stable, A1+'],
    ], source: 'AR FY26; AR FY23; Q1FY27 deck and call' } },
    { callout: '**How it makes money:** Clean Science buys phenol, acetone, methanol and other bulk inputs, turns them through its own catalytic steps into small-volume, high-value molecules, and sells them to large chemical, food, feed, cosmetic and drug makers worldwide on six- to twelve-month contracts. The margin comes from the cost gap between its route and the conventional one. When that gap narrows (a Chinese rival with cheap hydroquinone, an Indian rival with a similar route) the price falls and Clean Science chooses volume over price.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 2021 IPO that paid the founders, not the company, and a 24% promoter sale in 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2003-2021', 'Founded in Pune; catalytic routes for MEHQ and guaiacol (2009), BHA (2011), anisole (2014), 4-MAP (2018), DCC (2020)', 'Revenue ₹19 cr (2011) to ₹512 cr (FY21) at 44-51% EBITDA margins'],
      ['Jul-2021', `IPO at ₹${PS.ipo.price}: ₹${n0(PS.ipo.sizeCr)} cr, a pure offer for sale; 93x subscribed; listed 19-Jul-2021 at ₹1,755 (+95%)`, 'No new money and no new shares: the share count stayed ~10.6 cr. The stock ran to ₹2,593 (weekly close, Jan-2022), 90x+ trailing earnings'],
      ['2022-2024', 'Clean Fino-Chem set up (34-acre site, ground broken Sep-2022); HALS first made in Unit III (Nov-2022), then at CFCL from 1-Mar-2024 (~10,500 tpa)', 'Capex of ₹140-230 cr a year; depreciation ₹25 cr (FY22) to ₹78 cr (FY26); CFCL losses in FY24-FY25'],
      ['May-Jun 2023', `Promoter group sells ~${PS.fy24.pct}% (~₹${PS.fy24.valueCr} cr) to meet the minimum-public-float rule`, 'Promoters 78.5% to ~75%'],
      ['21-Aug-2025', `Promoter group sells ${PS.fy26.pct}% in block deals at ₹${PS.fy26.price} (~₹${n0(PS.fy26.valueCr)} cr), with a ${PS.fy26.lockUpYears}-year lock-up; SBI MF, Nippon India MF, Norges Bank and Bajaj Allianz Life among buyers`, 'Promoters 74.9% to 51.0%; free float doubled. The stock, ₹1,149 that day, was ₹794 on 30-Sep-2026'],
      ['Sep-2025', 'DGTR starts an anti-dumping investigation into HALS UV-770 imports from the EU and China on Clean Science\'s application', 'A duty would help CFCL\'s Indian pricing; the outcome was not confirmed in our sources by 30-Sep-2026'],
      ['FY26', 'A Chinese cosmetics customer starts making 4-MAP itself; MEHQ prices cut against Chinese HQ-route rivals; HQ/catechol plant commissioned (Dec-2025); executive directors forgo most of the FY26 bonus', `Standalone revenue −12% to ₹${n0(f26.legRev)} cr; ~₹${FY26.bonusReversal} cr bonus write-back in Q4FY26`],
      ['Nov-2025 / Jun-2026', 'Gifts of shares within the promoter group, then 18.9% moved into family business trusts; Siddhartha Sikchi MD and Ashok Boob Executive Vice Chairman from 1-Apr-2026', 'Promoter-group holding unchanged at ~51%'],
      ['Jul-Aug 2026', 'Kemin five-year supply contract; Geneus Chem NOR-HALS collaboration; European subsidiary', 'Kemin offtake +20-40%; Geneus ₹300-350 cr of revenue over 3-4 years'],
    ], source: 'Business Today (19-Jul-2021, 21-Aug-2025); EquityPandit (29-May-2023); Indian Chemical News; NSE filings; AR FY26; Q4FY26 and Q1FY27 calls (full list with dates in the research file)' } },
    { callout: '**So what for the numbers:** none of the corporate actions changed the share count (10.6 cr shares since listing) or brought in cash: the IPO and both promoter sales were secondary. They changed who owns the stock. The August 2025 sale doubled the free float and handed the stock to Indian and foreign funds at ~₹1,080; the three-year lock-up removes the risk of another promoter sale until August 2028.' },
  ],
};

const I = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Niche molecules in global markets: high margins attract Chinese and Indian rivals',
  blocks: [
    { p: `${rup(I.size)} Demand comes from ${I.drivers.charAt(0).toLowerCase()}${I.drivers.slice(1)}` },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What we know'], wide: [1], rows: [
      ['Input costs', rup(I.cyclicality)],
      ['Competition', rup(I.competition)],
      ['Policy and trade', rup(I.policy)],
      ['Scale of the niches', 'Each molecule is a small global market; a new plant from one rival can move the price. Management sees an Indian-China price arbitrage in commodity inputs that "spoils the party" when China\'s crude position is better (Q4FY26 call)'],
    ], source: 'Q4FY26 and Q1FY27 calls; AR FY26' } },
    { callout: '**So what:** Indian specialty chemicals de-rated sharply from their 2021-22 highs as Chinese overcapacity pushed prices down; at 30-Sep-2026 the six usable peers traded about 30% below their own medians since 2022. Clean Science\'s molecules are niche enough to have avoided the worst, but FY26 showed that its two largest molecules, MEHQ and BHA, are no longer immune.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Clean Science?', title: 'Tailwind test: China+1 reaches HALS; the legacy molecules face China rather than escape it',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach Clean Science?', head: ['Tailwind', 'Does it reach Clean Science?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['China+1 sourcing', 'Partly', 'HALS exports ~50% of HALS sales within a year of approvals (Europe, Middle East, US); but in MEHQ Chinese producers are taking price share, not losing it', 'Mixed'],
      ['Import substitution in India', 'Yes, in HALS', 'No. 1 HALS maker in India; anti-dumping case on UV-770 imports filed by the company', 'Positive'],
      ['Green chemistry / ESG buying', 'Some', 'REACH registration; EcoVadis; low-effluent routes; 65% renewable power (company). Customers still buy on price', 'Weak'],
      ['Polymer, feed and personal-care growth', 'Yes', 'MEHQ (acrylics, diapers), BHA/BHT/TBHQ (feed), 4-MAP (sunscreens), HALS (plastics, agri-films) all grow with their end markets', 'Positive, slow'],
      ['Input-price inflation (West Asia, 2026)', 'Mixed', 'Helps MEHQ against HQ-based rivals when HQ prices rise, but Indian inputs rose more than China\'s and long-term contracts delayed pass-through (Q1FY27)', 'Neutral'],
      ['US tariffs', 'Small', 'Exports to the US "very steady" (Q1FY27); a customer\'s avobenzone exports faced a 55% US tariff (IDBI, Feb-2026)', 'Small negative'],
    ], source: 'Q4FY26 and Q1FY27 calls; AR FY26; IDBI Capital (1-Feb-2026); GAM Research' } },
    { callout: '**Verdict:** the sector\'s biggest tailwind story (China+1) reaches Clean Science through HALS, where it is the challenger. In its legacy molecules China is the challenger. That is why the group can grow while the old business shrinks.' },
  ],
};

module.exports = { business, history, industry, tailwind };

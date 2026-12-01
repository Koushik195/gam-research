// United Breweries report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./UBL.ctx');
const { C, D, F, A, n0, n1, pc, SA, SQ, FY26, Q1, LINES, prem0, YRS } = X;
const vol = [...SA.map(r => r.volume), ...F.volume.map(v => Math.round(v / 1e5) / 10)], rpu = [...SA.map(r => r.realisation), ...F.revPerUnit.map(v => Math.round(v))];

const business = {
  id: 'business', nav: 'What UBL does', kicker: 'The business', title: `What UBL does: India's largest brewer (~207 mn cases, around half the market), Kingfisher in every tier, Heineken at the top; it brews in its own plants and through contract brewers, and sells mostly to state-run buyers`,
  blocks: [
    { p: `United Breweries (UBL) makes and sells beer, plus a little non-alcoholic beer. In FY26 it sold ~207 million cases (a case is 12 bottles of 650 ml, 7.8 litres) across 13 brands and 28 products, and exported to 50+ countries (AR FY26). Net sales were ₹${n0(FY26.netSales)} cr after ₹${n0(FY26.excise)} cr of excise it collected for the states (gross revenue ₹${n0(FY26.grossRevenue)} cr). **Kingfisher** is the brand in almost every tier: Kingfisher (lager) and Kingfisher Strong in the mainstream, the new Kingfisher Smooth (a smoother strong beer), and **Kingfisher Ultra / Ultra Max** in domestic premium. **Heineken, Heineken Silver and Amstel** sit in international premium. Regional brands (UB Export, London Pilsner, Bullet, Kalyani Black Label) cover the economy end. Premium is ~10-11% of revenue; the company wants ~20%. UBL brews in its own breweries and, increasingly, through contract brewing units (CBUs) in Madhya Pradesh, Jharkhand, Odisha, Puducherry and, from Q1FY27, Punjab (with ABB after closing its own plant). It closed Mangaluru (Jun-2025), leased the Ilios brewery in Andhra Pradesh (May-2025) and is building a greenfield brewery in Uttar Pradesh (start FY27). In many states the buyer is a state corporation that sets terms and pays late; elsewhere it sells to licensed distributors and retailers. It has 1,521 employees on its rolls.` },
    { exhibit: { type: 'table', title: 'The portfolio by tier', head: ['Tier', 'Brands', 'Share of revenue', 'Recent trend'], wide: [3], rows: [
      ['International premium', 'Heineken, Heineken Silver, Amstel', 'Within premium', 'Heineken Silver +28% in Q1FY27; launched in Kerala, Haryana, MP, Odisha'],
      ['Domestic premium', 'Kingfisher Ultra, Ultra Max', 'Within premium', 'Ultra +27-30% in FY26; premium share +2-2.4pp'],
      { hl: true, cells: ['**Premium total**', '', `**~10-11% (₹~${n0(prem0)} cr in FY26)**`, `**Volume +16% (Q4FY26), +7% (Q1FY27; +17% excluding deliberate cuts); margin-accretive from Q1FY27**`] },
      ['Mainstream lager and strong', 'Kingfisher, Kingfisher Strong, Kingfisher Smooth', '~85%', 'Kingfisher mainstream share +1.5-1.7pp in FY26; Smooth gaining share each month'],
      ['Economy / regional', 'UB Export, London Pilsner, Bullet, Kalyani Black Label', 'Small', 'Strong demand for affordable beer in Maharashtra (Q1FY27 call)'],
    ], source: 'AR FY26 (Board\'s report highlights, via IIFL); Q1FY27 call and presentation; Q4FY26 coverage (Equirus)' } },
    { pair: [
      { type: 'column', title: `Volume: 193 mn cases (FY24) to 207 mn (FY26); ${n0(F.volume[2] / 1e6)} mn in FY29E`, unit: 'Million cases (sell-in); FY27-29E = GAM', x: [...SA.map(r => r.fy), ...YRS], series: [{ name: 'Volume', values: vol, fmt: 'n1' }], labels: 'all', source: 'Equirus (company data), AR FY26; GAM estimates' },
      { type: 'line', title: `Net revenue per case: ₹420 (FY24) to ₹446 (FY26); only +1% in FY27E as contract-brewed volume grows`, unit: '₹ per case (net sales ÷ volume)', x: [...SA.map(r => r.fy), ...YRS], series: [{ name: 'Revenue per case', values: rpu, fmt: 'num' }], labels: 'all', source: 'Company data; GAM estimates' },
    ] },
    { callout: `**How UBL makes money:** volume × price, less the cost of malt, glass, cans and freight. UBL cannot set its own price in most states: it applies for base-price increases, often once a year, and the state sets excise on top. So profit depends on three things it does not control (weather, state tax and price approvals, commodity costs) and three it does (brands, premium mix, network cost). The model's revenue per case also falls when more beer comes from contract brewers, because UBL books that supply net in one line (Q1FY27: ~4% drag).` },
  ],
};

const EV = [
  ['1999', 'United Breweries Ltd incorporated (CIN L36999KA1999PLC025195) as the UB group\'s beer company', 'The listed vehicle'],
  ['2008', 'Heineken becomes a co-promoter after buying Scottish & Newcastle (which held a stake in UBL)', 'Brands (Heineken, Amstel), brewing know-how'],
  ['2016-17', 'Bihar bans alcohol sale (Apr-2016) and manufacture (Jan-2017); UBL\'s Bihar brewery idle, closed May-2022', `PP&E ₹${n1(FY26.ppeBihar)} cr still on the books; BIADA lease dispute`],
  ['Jun-2021', 'Heineken buys the ~15% Mallya-linked stake sold through the debt-recovery tribunal: 61.5%, UBL becomes a Heineken subsidiary', 'Control passes to Heineken; Mallya keeps 8.08% (pledged)'],
  ['Sep-2021', 'CCI fines UBL ₹751.83 cr for a 2009-2018 cartel with Carlsberg and AB InBev (AB InBev 100% leniency, UBL 40% reduction)', 'Not provided for; ₹179 cr deposited; Supreme Court stay since Feb-2023'],
  ['FY21-FY23', 'COVID (FY21 EPS ₹4.3) and the post-Ukraine glass and barley spike (FY23 margin 8.2%)', 'Margins have not recovered to pre-COVID levels'],
  ['Sep-2023', 'Vivek Gupta (ex-P&G, Udaan) MD & CEO; Jorn Kersten CFO from Aug-2024', 'Network rebuild, premium localisation, cost programme'],
  ['Jan-2025', 'Supply to Telangana suspended: base price unrevised since 2019-20, large overdue dues', 'Shows the state-pricing risk'],
  ['FY26', 'Mangaluru brewery closed; Ilios (AP) leased; land sold (₹74 cr gain); labour codes (₹19 cr charge); capex ₹511 cr', 'Exceptional items +₹55 cr; borrowings ₹1,175 cr'],
  ['May-2026', 'Karnataka moves beer to alcohol-in-beverage tax: MRPs −20-25%, sales +55% in a month', 'The template UBL wants other states to copy'],
  ['Q1FY27', 'Punjab brewery closed (ABB partnership); Telangana can line commissioned; war cost shock', 'Q1 margin −170bp despite +9% volume'],
  ['Sep-2026', 'Capital Markets Day: double-digit sales growth, mid-teens EBITDA margin, premium to ~20% of revenue', 'Medium-term targets we model only partly'],
];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from Mallya\'s UB group to a Heineken subsidiary (2021); a decade of state-policy shocks, one cartel penalty and a pandemic',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: EV, source: 'Company filings (FY26 results notes 3-8, AR FY26); CCI press release (24-Sep-2021); Business Standard (23-Jun-2021, 7-Sep-2023, 8-Jan-2025); Karnataka excise coverage (Jun-2026); Q1FY27 call; CMD coverage (Sep-2026)' } },
    { callout: '**What history tells us:** UBL has a strong market position but has never controlled its own price. Each good run (FY18-19, 17-18% margins) was followed by a shock (Bihar, COVID, glass, Telangana, war costs). Heineken\'s control since 2021 has brought investment (network, premium, coolers) and a cleaner organisation, but not yet a margin recovery.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a ~430-450 mn-case, three-player market taxed and policed state by state; per-capita consumption a tenth of the world\'s; summer drives the year',
  blocks: [
    { p: `India drinks roughly 430-450 million cases of beer a year (2.5 litres a head against ~25 globally, company data). Three companies sell ~80-85% of it: UBL (~202 mn cases in FY25, around half), Carlsberg India (Tuborg, Carlsberg; ~93 mn) and AB InBev (Budweiser, Hoegaarden, Knock Out; ~69 mn): these are secondary estimates; none of the rivals is listed. Craft brands are small. **Every state is a separate market:** excise is about two-thirds of the shelf price, many states sell through a government corporation that approves the base price and pays when it can, and outlets are licensed (only ~100,000 sell beer). Advertising beer is banned, so brands work through surrogates, sport, coolers and trade terms. **Weather matters:** Q1 (April-June) is >35% of annual EBITDA; a wet Q2 can cut volume (Q2FY26 −3%). The category has grown ~6% a year in summer quarters over seven years (an analyst's figure on the Q1FY27 call), but it grew 13% in Q1FY27 as states cut beer taxes relative to spirits: Karnataka (AIB tax from 11-May-2026, beer sales +55% in the first month), Maharashtra (+20% after its 2025 changes left beer untouched), Jharkhand (retail privatised), UP (beer shops from 6,000 to 11,000).` },
    { pair: [
      { type: 'column', title: 'Seasonality: Q1 (summer) volume is 25-40% above the other quarters', unit: 'UBL volume by quarter (million cases)', x: SQ.map(q => q.q), series: [{ name: 'Volume', values: SQ.map(q => q.volume), fmt: 'n1' }], labels: 'all', source: 'Equirus (company data); Q1FY27 derived from +9%' },
      { type: 'hbar', title: 'Estimated FY25 volume: UBL is about as big as the next two combined', unit: 'Million cases (secondary estimates, not company-verified)', x: ['United Breweries', 'Carlsberg India', 'AB InBev India'], series: [{ name: 'Volume', values: [202, 93, 69], fmt: 'num' }], labels: 'all', highlight: 'United Breweries', source: 'AlphaStreet industry note (2026), compiling company and industry data' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: state reforms and premiumisation reach UBL\'s volumes; they have not yet reached its price or margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach UBL?', head: ['Tailwind', 'Evidence', 'Reaches UBL?'], wide: [1], rows: [
      ['State tax reform favouring beer (Karnataka, Maharashtra, Jharkhand, UP)', 'Category +13% in Q1FY27; Karnataka beer +55% in a month; several states studying the Karnataka model', 'Yes, in volume: sell-out +13%, in line with the industry'],
      ['Premiumisation', 'Premium +16% (Q4FY26), +7% (Q1FY27); target 20-25% a year', 'Partly: growth has slowed; the company is cutting spend in loss-making premium markets'],
      ['Low per-capita consumption', '2.5 litres a head vs ~25 globally', 'Slowly: limited outlets (~100,000) and high taxes cap growth'],
      ['Pricing', '2.5-3% in 22 states from July 2026', 'Barely: reported price/mix −2% in Q1FY27 after the CBU and export drag'],
      ['Margins', 'Premium now accretive; productivity programme', 'Not yet: EBITDA margin 8-9.5% for four years; −170bp in Q1FY27'],
    ], source: 'Q1FY27 call and presentation; CMD coverage; Karnataka excise coverage; GAM Research' } },
    { callout: `**Verdict:** the tailwind is real in volume and UBL, as the leader, gets its share (we model volume +9% in FY27E). But UBL has been here before: volume grew 7% from FY24 to FY26 while EBITDA fell. The test is whether the price increases and premium mix turn volume into margin. Our forecasts give it some credit (margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}), not the company's mid-teens.` },
  ],
};

module.exports = { business, history, industry, tailwind };

// KPIL report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./KPIL.ctx');
const { C, D, A, ROOT, n0, n1, pc, rup, b, A26, A25, Q1, FY26, BL, LINES } = X;
const P = C.profile;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['KPIL', 'KEC', 'LT', 'NCC', 'CGPOWER', 'THERMAX', 'CUMMINSIND', 'TRITURBINE'];
const NAME = { td: 'Power T&D', bf: 'Buildings & factories', og: 'Oil & gas', water: 'Water', rail: 'Railways', urban: 'Urban infrastructure', others: 'Others' };
const KEY = { td: 'tdRev', bf: 'bfRev', og: 'ogRev', water: 'waterRev', rail: 'railRev', urban: 'urbanRev', others: 'othersRev' };
const WHAT = {
  td: 'Transmission lines, towers and substations in India and 30+ countries; includes Linjemontage (Sweden, about ₹3,000 cr) and, until FY26, Fasttel (Brazil)',
  bf: 'Residential towers, offices, factories, data centres, airports and institutional buildings: the former JMC Projects',
  og: 'Cross-country oil and gas pipelines and station works in India and the Middle East',
  water: 'Water supply and irrigation projects, mostly under the Jal Jeevan Mission',
  rail: 'Track, electrification and signalling for Indian Railways and overseas',
  urban: 'Metro viaducts and stations, tunnels, elevated roads and flyovers',
  others: 'Shree Shubham Logistics (agri-warehousing), road concession companies, Indore property (closed)',
};

const business = {
  id: 'business', nav: 'What Kalpataru does', kicker: 'The business', title: 'A contractor in six businesses: transmission lines and buildings are 72% of revenue',
  blocks: [
    { p: `Kalpataru Projects International was ${rup(P.founded.charAt(0).toLowerCase() + P.founded.slice(1))}. It is an engineering, procurement and construction (EPC) contractor: a client (a power utility, a property developer, a state water agency, an oil company, Indian Railways, a metro corporation) awards a contract at a price largely fixed at the bid; Kalpataru designs the project, buys the steel, cement, cable and equipment, and builds it over two to four years. It makes its own transmission towers (${rup(P.plants.charAt(0).toLowerCase() + P.plants.slice(1))}). ${rup(P.employees)}; ${P.countries}. Of FY26 revenue of ₹${n0(A26.rev)} cr, ₹${n0(FY26.indiaRevenue)} cr came from India and ₹${n0(FY26.intlRevenue)} cr (${Math.round(FY26.intlRevenue / FY26.revenue * 100)}%) from abroad; ₹${n0(FY26.psuRevenue)} cr (${Math.round(FY26.psuRevenue / FY26.revenue * 100)}%) came from government-owned clients.` },
    { exhibit: { type: 'table', title: 'Seven lines of revenue, FY26 (₹ crore)', head: ['Business', 'FY26 revenue', 'Share', 'Growth', 'What it does'], wide: [4], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), `${Math.round(BL.FY26[k] / A26.rev * 100)}%`, pc((BL.FY26[k] / A25[KEY[k]] - 1) * 100), WHAT[k]]),
      { hl: true, cells: ['**Total**', `**${n0(A26.rev)}**`, '**100%**', `**${pc((A26.rev / A25.rev - 1) * 100)}**`, `The statutory EPC segment is ₹${n0(FY26.segment.epcRevenue)} cr (98%); margins by business are not disclosed`] },
    ], source: 'KPIL investor presentation Q4FY26 (management classification); AR FY26 segment note' } },
    { exhibit: { type: 'table', title: 'How an EPC contractor makes (or loses) money', head: ['Step', 'What happens', 'Where Kalpataru stands'], wide: [1, 2], rows: [
      ['Win the order', 'Lowest qualified bidder wins; about half the order book is at fixed prices', `Order intake ₹${n0(FY26.orderIntake)} cr in FY26; book ₹${n0(Q1.orderBook)} cr at June 2026, plus ₹${n0(Q1.l1)} cr where it is lowest bidder`],
      ['Buy and build', 'Steel, aluminium, cement, diesel and labour are bought after the bid', `EBITDA margin ${n1(A.ebitdaMargin[b - 4])}-${n1(A.ebitdaMargin[b])}% in FY22-26; it was 11-12% before the FY22 commodity spike`],
      ['Get paid', 'Clients pay on milestones and hold back retention money until completion', `Net working capital ${Q1.nwcDays} days at June 2026 (${Q1.nwcDaysPrev} days a year earlier); Jal Jeevan Mission dues of about ₹${n0(Q1.waterDues)} cr are slow`],
      ['Fund the gap', 'Bank loans and guarantees bridge the gap, at a cost', `Finance costs ₹${n0(FY26.financeCosts)} cr plus bank commission and charges ₹${n0(FY26.bankCharges)} cr in FY26, against net profit of ₹${n0(FY26.patOwners)} cr`],
    ], source: 'AR FY26; Q1FY27 presentation and call (11-Aug-2026); GAM Research' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['People and footprint', `${rup(P.employees)}; ${P.countries}; ${P.ongoingProjects} ongoing projects`], ['Plants', rup(P.plants)],
      ['Subsidiaries', rup(P.subsidiaries)], ['Group and shares', `${rup(P.group)}; ${rup(P.shares)}`],
    ], source: 'AR FY26; Q1FY27 presentation and call (11-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From tower maker to six-business contractor: the JMC merger, two overseas purchases, one of which failed',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event and impact'], wide: [1], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['FY22', `Commodity and freight spike under fixed-price contracts: EBITDA margin ${n1(A.ebitdaMargin[b - 5])}% (FY21) to ${n1(A.ebitdaMargin[b - 4])}% (FY22); it has stayed near 8% since`],
      ['FY24-26', `T&D and buildings orders: revenue ₹${n0(A.sales[b - 3])} cr (FY23) to ₹${n0(A.sales[b])} cr (FY26); order book ₹45,918 cr to ₹65,457 cr`],
    ], source: 'AR FY26 and earlier annual reports; KPIL presentations FY23-Q1FY27; Screener.in' } },
    { callout: '**Corporate actions and per-share data.** Two events change the share count inside our valuation window. The JMC merger (effective 4-Jan-2023, appointed date 1-Apr-2022) raised it from 14.89 cr to 16.24 cr; JMC was already a 67-68% subsidiary, so consolidated revenue and EBITDA were unaffected and only the minority share of profit moved to shareholders. The December 2024 QIP added 83.26 lakh shares at ₹1,201 (+5.1%), taking the count to 17.08 cr. Screener\'s EPS series reflects both as reported; the company\'s own five-year table restates FY23 EPS to ₹29.1 against Screener\'s ₹27.13, and we use Screener\'s for the multiple history. No bonus, split or buyback since FY15. A possible fund-raising at Linjemontage (advisers appointed; no update at the August 2026 call) is not in our numbers.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Grids and buildings are in a long build-out; contractors still win work on price',
  blocks: [
    { p: 'Kalpataru sells into several construction markets at once. **Power transmission** is the largest and the strongest: India is adding renewable capacity far from where power is used, which needs long 765 kV and HVDC lines, and grids in the Nordics, the Gulf, Africa and Latin America are being extended or replaced. **Buildings and factories** follow India\'s property and private-capex cycle. **Water** depends on state governments paying under the Jal Jeevan Mission, and has stalled. **Oil and gas** depends on a few very large Middle East tenders. **Railways** is shrinking by choice and **urban infrastructure** (metros, tunnels) is growing from a small base. All of this work is tendered, and the price is set by the most optimistic qualified bidder: KEC International, L&T, Tata Projects and Chinese and Gulf contractors in transmission; L&T, Shapoorji Pallonji, Ahluwalia and many regional firms in buildings.' },
    { exhibit: { type: 'table', title: 'Forces acting on Kalpataru\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Kalpataru'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: Kalpataru and peers', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: X.shortName('KPIL'), source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: contractors earn 8-13%, equipment makers more', unit: 'EBITDA margin, FY26 (%); all on Screener\'s basis, which counts bank charges as interest (Kalpataru 8.3% on its own basis)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: X.shortName('KPIL'), source: 'Screener.in (consolidated, FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Kalpataru is getting the volume in transmission and buildings; water and oil & gas are not helping',
  blocks: [
    { verdicts: [
      ['India transmission build-out', 'Yes', `T&D revenue ₹${n0(X.SA[1].tdRev)} cr (FY23) to ₹${n0(A26.tdRev)} cr (FY26); T&D order book ₹${n0(Q1.bookByBusiness.td)} cr`, 'The largest and best-visibility business; margin by business is not disclosed'],
      ['Overseas grids', 'Yes, with one failure', `About 65% of FY26 T&D order intake came from outside India; Linjemontage revenue about ₹3,000 cr (+64%)`, 'Sweden works; Brazil (Fasttel) ended in a ₹515 cr provision'],
      ['Buildings, factories, data centres', 'Yes', `B&F revenue ₹${n0(A26.bfRev)} cr (+${Math.round((A26.bfRev / A25.bfRev - 1) * 100)}% in FY26); intake ₹${n0(FY26.bfIntake)} cr; book ₹${n0(Q1.bookByBusiness.bf)} cr`, 'Second engine; follows the property cycle and private developers\' cash'],
      ['Rural water (Jal Jeevan Mission)', 'No longer', `Water revenue ₹${n0(X.SA[2].waterRev)} cr (FY24) to ₹${n0(A26.waterRev)} cr (FY26); about ₹${n0(Q1.waterDues)} cr outstanding`, 'A receivable to collect, not a growth business; Kalpataru has stopped bidding in India'],
      ['Middle East oil & gas capex', 'Not yet', `Oil & gas book down to ₹${n0(Q1.bookByBusiness.oilGas)} cr; large bids pending`, 'Revenue will fall in FY28E on our numbers unless awards arrive in FY27'],
      ['Metro and tunnel building', 'Yes, small', `Urban infrastructure revenue ₹${n0(A26.urbanRev)} cr (+${Math.round((A26.urbanRev / A25.urbanRev - 1) * 100)}%); book ₹${n0(Q1.bookByBusiness.urban)} cr`, '4% of revenue; equipment-heavy'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'KPIL presentations and Q1FY27 call (11-Aug-2026); AR FY26; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind, NAME, KEY };

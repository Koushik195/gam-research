// KEC report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./KEC.ctx');
const { C, D, A, ROOT, n0, n1, rup, SA, b, A26, A25, Q1, FY26, BL, LINES } = X;
const P = C.profile;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['KEC', 'KPIL', 'LT', 'CGPOWER', 'THERMAX', 'CUMMINSIND', 'TRITURBINE'];
const NAME = { td: 'T&D (KEC)', sae: 'SAE Towers', civil: 'Civil', transport: 'Transportation', cables: 'Cables & conductors', renew: 'Renewables', oilGas: 'Oil & gas pipelines', inter: 'Inter-business eliminations' };
const KEY = { td: 'tdRev', sae: 'saeRev', civil: 'civilRev', transport: 'transportRev', cables: 'cablesRev', renew: 'renewRev', oilGas: 'oilGasRev', inter: 'interSbu' };
const WHAT = {
  td: 'Transmission lines, towers, substations, HVDC and underground cabling in India, the Middle East, Africa, SAARC and CIS',
  sae: 'Tower and pole maker with plants in Brazil and Mexico, selling into the US, Mexico and Brazil; some EPC',
  civil: 'Factories, residential and commercial buildings, data centres, metros (civil works), water supply, thermal-plant civil work',
  transport: 'Railway track, electrification, signalling (Kavach, automatic block signalling), metro systems, tunnel ventilation',
  cables: 'Power and speciality cables and aluminium conductors made at Vadodara (KEC Asian Cables Ltd)',
  renew: 'Solar and wind EPC', oilGas: 'Cross-country pipelines and station works (KEC Spur Infrastructure)', inter: 'Towers and cables supplied to KEC\'s own projects',
};

const business = {
  id: 'business', nav: 'What KEC does', kicker: 'The business', title: 'A contractor, not a product company: transmission lines first, six other businesses around them',
  blocks: [
    { p: `KEC International, ${rup(P.founded.charAt(0).toLowerCase() + P.founded.slice(1))}, is an engineering, procurement and construction (EPC) contractor. A client (a state or central power utility, a Gulf grid company, a private developer, Indian Railways, a factory owner) awards a contract at a price fixed at the bid; KEC designs the project, buys the steel, aluminium, cable and equipment, and builds it over two to four years, mostly with sub-contractors (${n0(P.contractWorkers)} contract workers against ${n0(P.employees)} employees). Its edge in its home trade, power transmission, is that it makes its own towers (capacity 483,800 tonnes a year across India, Dubai, Brazil and Mexico) and has built lines in more than 100 countries. Transmission and distribution (T&D), including SAE Towers in the Americas, was ${Math.round(A26.tdTotalRev / A26.rev * 100)}% of FY26 revenue; in FY23 it was half.` },
    { exhibit: { type: 'table', title: 'Seven businesses, FY26 (₹ crore)', head: ['Business', 'FY26 revenue', 'Share', 'Growth', 'What it does'], wide: [4], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), k === 'inter' ? '' : `${Math.round(BL.FY26[k] / A26.rev * 100)}%`, k === 'inter' ? '' : X.pc((BL.FY26[k] / A25[KEY[k]] - 1) * 100), WHAT[k]]),
      { hl: true, cells: ['**Total**', `**${n0(A26.rev)}**`, '**100%**', `**${X.pc((A26.rev / A25.rev - 1) * 100)}**`, 'Statutory segments are only two: EPC and Cables; margins by business are not disclosed'] },
    ], source: 'KEC investor presentation Q4FY26 (management classification); shares are of net revenue' } },
    { exhibit: { type: 'table', title: 'How an EPC contractor makes (or loses) money', head: ['Step', 'What happens', 'Where KEC stands'], wide: [1, 2], rows: [
      ['Win the order', 'Lowest qualified bidder wins; price is fixed (some contracts pass through metal prices)', `Order intake ₹${n0(FY26.orderIntake)} cr in FY26; book ₹${n0(Q1.orderBook)} cr (Aug-2026)`],
      ['Buy and build', 'Steel, aluminium, zinc, cable, freight and labour are bought later than the bid', 'Costs rose after bids in FY22-23 (margin 4.6%) and again with the West Asia conflict in 2026'],
      ['Get paid', 'Clients pay on milestones and hold back 10-35% as retention until completion', `Net working capital ${Q1.nwcDays} days; contract assets ₹${n0(FY26.balance.contractAssets)} cr`],
      ['Fund the gap', 'Bank loans, acceptances and guarantees bridge the gap, at a cost', `Finance costs ₹${n0(FY26.financeCosts)} cr plus bank charges ₹${n0(FY26.bankCharges)} cr in FY26: more than net profit (₹${n0(FY26.pat)} cr)`],
    ], source: 'AR FY26; Q1FY27 call (retention: 10% UAE, 20% Saudi Arabia, 30-35% Kuwait); GAM Research' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['People', `${n0(P.employees)} employees and ${n0(P.contractWorkers)} temporary or contract workers (AR FY26)`], ['Plants', rup(P.plants)], ['Footprint', `${P.countries}; ${P.ongoingProjects} ongoing projects`],
      ['Subsidiaries', rup(P.subsidiaries)], ['Group and shares', `${rup(P.group)}; ${rup(P.shares)}`],
    ], source: 'AR FY26; Q1FY27 presentation (10-Aug-2026) and call (11-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Eighty years of towers; a decade of diversification that cost margin; a QIP at ₹955',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['FY22-23', 'Commodity and freight spike under fixed-price contracts; overruns on old railway and SAE (Brazil) jobs', 'EBITDA margin 9.0% (FY21, incl. bank charges in costs: 8.7%) to 4.6% in FY23; EPS ₹21.5 to ₹6.85'],
      ['FY24-26', 'T&D ordering boom in India and the Gulf; KEC shrinks railways', 'T&D revenue ₹8,654 cr (FY23) to ₹15,882 cr (FY26); transportation ₹3,768 cr to ₹1,555 cr; margin back to 7.1%'],
      ['Mar-Sep 2026', 'West Asia conflict: shipments from Dubai stall, freight and insurance surcharges', 'Q4FY26 revenue −7%; Q1FY27 flat, margin 5.8%; stock ₹846 (Sep-2025) to ₹377'],
    ], source: 'AR FY26 (milestones, notes); KEC presentations FY23-Q1FY27; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** the only equity issue in the valuation window is the Sep-2024 QIP (9.11 million shares at ₹955, +3.5% to the share count), so EPS and P/E history need no adjustment beyond Screener\'s. The QIP was priced at 2.5 times today\'s share price: institutions that bought it have lost 60%. No bonus, split or buyback since FY15.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Power grids are in a long build-out in India, the Gulf and the US; contractors still compete on price',
  blocks: [
    { p: 'Three grid programmes drive KEC\'s core market. **India** is adding renewable capacity far from where power is used (about 44.6 GW of solar and 6 GW of wind in FY26; non-fossil target raised to ~900 GW), which needs long 765 kV and HVDC lines: the national plan counts about 1.91 lakh circuit km of new lines, and bids are now won by private developers as well as Power Grid. **The Gulf** (Saudi Arabia, UAE) is expanding and interconnecting its grids. **The US** is replacing old lines and connecting data centres. All three are multi-year. But the work is tendered, and a line contractor\'s price is set by the most optimistic bidder: Kalpataru Projects, L&T, Tata Projects, Sterlite/Resonia-type developers\' own contractors, and Chinese and regional players abroad. The civil, railway and water markets KEC entered are larger still and even more crowded.' },
    { exhibit: { type: 'table', title: 'Forces acting on KEC\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for KEC'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: KEC flat while peers grew', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'KEC International', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: KEC at the bottom of the group', unit: 'EBITDA margin, FY26 (%); KEC and peers on Screener\'s basis, which counts bank charges as interest (KEC 7.1% on its own basis)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'KEC International', source: 'Screener.in (consolidated, FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: KEC gets the volume from the grid boom, not yet the profit',
  blocks: [
    { verdicts: [
      ['India transmission build-out', 'Yes, in volume', `T&D (KEC) revenue ₹7,330 cr (FY23) to ₹14,082 cr (FY26); T&D order book plus L1 over ₹25,000 cr; HVDC and first data-centre evacuation orders`, 'Revenue visibility is good; margin on it is undisclosed and company margin is only 7%'],
      ['Gulf grid expansion', 'Yes, but disrupted', '~25% of order book plus L1 in Saudi Arabia and the UAE; largest-ever EPC order (₹3,000 cr+) won there; Dubai tower plant', 'The 2026 conflict turned the best market into the source of the Q4FY26-Q1FY27 misses'],
      ['US grid replacement', 'Yes, small', `SAE Towers revenue ₹${n0(A26.saeRev)} cr (+36% in FY26); orders ₹1,650 cr in Q1FY27; book plus L1 ₹3,800 cr`, 'Best-margin business (double-digit, per PL) but 8% of revenue'],
      ['Railway and metro capex', 'No, by choice', `Transportation revenue ₹3,768 cr (FY23) to ₹${n0(A26.transportRev)} cr (FY26); −45% in Q1FY27`, 'KEC is leaving low-margin work; closure costs and claims still hurt'],
      ['Buildings, factories, data centres', 'Partly', `Civil revenue ₹${n0(A26.civilRev)} cr, −15% in FY26 on labour shortages and slow water jobs; book plus L1 over ₹10,000 cr`, 'Orders are there; execution and payment are the issue'],
      ['Electrification demand for cables', 'Yes', `Cables & conductors ₹${n0(A26.cablesRev)} cr (+23%), +57% in Q1FY27; margin ~5%, about 2pp below the market (PL)`, 'Growing, sub-scale and low-margin against Polycab or KEI'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'KEC presentations and Q1FY27 call; PL (12-Aug-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };

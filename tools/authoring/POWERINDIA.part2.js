// Hitachi Energy India report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./POWERINDIA.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, ix, Q1, FY26 } = X;
const P = C.profile, RS = FY26.revenueSplit;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['POWERINDIA', 'CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE', 'BHEL'];
const pctOf = v => `${Math.round(v / FY26.revenue * 100)}%`;

const business = {
  id: 'business', nav: 'What Hitachi Energy India does', kicker: 'The business', title: 'The grid\'s plumbing: HVDC links, transformers, switchgear and controls, on the parent\'s technology',
  blocks: [
    { p: `Hitachi Energy India (formerly ABB Power Products and Systems India) is the Indian arm of Hitachi Energy, the Zurich-based power-grid business that Hitachi bought from ABB. It sells equipment and systems that move electricity from power plants to users: **HVDC** (high-voltage direct current) links that carry bulk power over 1,000 km or more, power and traction **transformers**, gas- and air-insulated **switchgear** (GIS/AIS) and breakers, **grid automation** (substation control, protection, SCADA software), power-quality and now battery-storage (**BESS**) systems, and **service** on a large installed base. It runs five business units (Grid Integration, Transformers, High Voltage Products, Grid Automation, Service) but reports one segment. Customers are transmission utilities (Power Grid, state utilities, Adani Energy Solutions), renewable developers, industry, railways and metros, data centres, and, for ~25% of revenue, export customers and other Hitachi Energy companies. ${rup(P.facts)}.` },
    { exhibit: { type: 'table', title: 'What it sold in FY26 (₹ crore)', head: ['Revenue line', 'FY26', 'Share', 'What it is'], wide: [3], rows: [
      ['Sale of products', n0(RS.products), pctOf(RS.products), 'Transformers, switchgear, breakers, relays, power-quality equipment, components for group factories'],
      ['Projects and services contracts', n0(RS.projectsAndServices), pctOf(RS.projectsAndServices), 'HVDC and substation systems recognised over time (HVDC ~₹1,100 cr in FY26)'],
      ['Sale of services', n0(RS.services), pctOf(RS.services), 'Field service, upgrades and life-cycle contracts'],
      ['Other operating revenue', n0(RS.otherOperating), pctOf(RS.otherOperating), 'Development and engineering services (largely to group companies), commission, scrap'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY26.revenue)}**`, '**100%**', `Exports ~25%; one reportable segment`] },
    ], source: 'AR FY26 note 22; Q4FY26 call (HVDC revenue); Q1FY27 call (exports)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Parent', rup(P.parent)],
      ['Factories', rup(P.factories)],
      ['People', `${n0(P.employees)} employees (AR FY26); employee cost ₹642.8 cr in FY26 (7.9% of revenue)`],
      ['Technology', 'Licensed from the parent for a royalty (₹241.85 cr in FY26); no R&D spending of its own ("all managed centrally", CFO)'],
      ['Order backlog (30-Jun-2026)', `₹${n0(Q1.orderBook)} cr, ~4x FY26 revenue; exports ~25% of the backlog`],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From ABB\'s grid division to a listed Hitachi subsidiary, with one change of year-end and one share issue',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['27-Nov-2019', 'NCLT sanctions the demerger of ABB India\'s Power Grids business into ABB Power Products and Systems India (1 share for every 5 ABB India shares)', '4,23,81,675 shares; the promoter (now Hitachi Energy Ltd) holds 75%'],
      ['Mar-2020', 'Listed on NSE and BSE', `First weekly close ₹790; calendar-2019 revenue ₹${n0(A.sales[0])} cr`],
      ['Jan-2021 to Mar-2022', 'Year-end moved from December to March: one 15-month financial period', `FY22 shows ₹${n0(A.sales[ix('FY22')])} cr revenue and EPS ₹${n1(A.eps[ix('FY22')])} for 15 months (12-month comparative: ₹3,927 cr, ~₹38.7)`],
      ['12-Nov-2021', 'Renamed Hitachi Energy India', ''],
      ['FY23', 'Old fixed-price orders, commodity inflation and supply-chain costs', `EBITDA margin ${n1(A.ebitdaMargin[ix('FY23')])}%; EPS ₹${n1(A.eps[ix('FY23')])}`],
      ['25-Nov-2024', 'Khavda-Nagpur ±800 kV, 6 GW HVDC link (Power Grid, with BHEL)', 'Q3FY25 orders ₹11,594 cr; backlog ₹18,994 cr'],
      ['13-Mar-2025', 'QIP: 21,90,688 shares at ₹11,507 (₹2,520.82 cr)', 'Shares 4.24 cr → 4.46 cr; parent 75% → 71.31%; ~₹3,800 cr of cash at Mar-2025'],
      ['Q1FY26', 'Bhadla-Fatehpur ±800 kV, 6 GW HVDC link (Adani Energy Solutions, with BHEL)', 'Q1FY26 orders ₹11,339 cr; backlog ₹29,135 cr'],
      ['FY26', 'Mumbai city in-feed (1 GW VSC HVDC) commissioned; ₹2,000 cr Karjan factory announced (May-2026)', `Revenue +28%, EPS ₹${n1(A.eps[b])}; capex plan ₹4,000 cr`],
    ], source: 'AR FY26; AR 2021-22; company presentations and calls; Business Standard (25-Nov-2024)' } },
    { callout: '**Corporate actions and per-share data:** one share issue (the Mar-2025 QIP, ~5.2% dilution) since listing; no splits, bonuses or buybacks. Screener divides each year\'s profit by year-end shares, so FY25 EPS is ₹86.15 against the annual report\'s weighted ₹90.36. Because FY22 is 15 months and Screener also shows an overlapping calendar-2021 column, we drop that column and label FY22 as 15 months throughout (our patch file; values unchanged).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India\'s grid build-out: transmission, HVDC, storage and data centres all pull at once; supply is the constraint',
  blocks: [
    { p: 'India plans 500 GW of non-fossil generation by 2030 and, in the CEA\'s roadmap, ₹7.9 lakh crore of transmission investment to connect 900+ GW of non-fossil capacity by FY35. Much of that renewable power is generated far from where it is used (Rajasthan, Gujarat\'s Khavda), so bulk links (765 kV AC and ±800 kV HVDC) are needed, alongside battery storage (now mandated with new renewables) and grid connections for data centres (5-8 GW of capacity expected by 2030). Global demand is equally strong, which keeps transformer and switchgear supply tight and lets suppliers pick orders and reprice. The risks are timing (transmission awards slipped in Q1FY27) and new supply: the government let four Chinese GIS/transformer makers in with 60-65% local content, and Siemens Energy, GE Vernova T&D, CG Power and BHEL are adding capacity.' },
    { exhibit: { type: 'table', title: 'Forces acting on Hitachi Energy India\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Hitachi Energy India'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: Hitachi +69%, the fastest in the group', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Hitachi Energy India', source: 'Screener.in quarterly results' },
      { type: 'hbar', title: 'Last full-year EBITDA margin: mid-pack', unit: 'EBITDA margin, last full year (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Hitachi Energy India', source: 'Screener.in (last full year published by 30-Sep-2026)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Hitachi captures HVDC and grid equipment fully; storage and data centres are early',
  blocks: [
    { verdicts: [
      ['HVDC build-out', 'Yes', 'Two of the 6 GW links awarded in FY25-26 (with BHEL); 9 of India\'s 18 HVDC links; LCC and VSC capability; Chennai HVDC/controls factory.', 'The biggest single driver of FY27-29E revenue; one more award a year is what the street pays for.'],
      ['Transmission substations and transformers', 'Yes', '765 kV ICTs, GIS/AIS bays, CRP-SAS; capacity doubling (Karjan, ~30 GVA).', 'Volume growth limited by capacity until late 2028.'],
      ['Data centres', 'Yes, early', 'Multiple hyperscaler orders in Q1FY27 (560 MVA power transformers, 800 MVA dry transformers, GIS); "grid to rack" offering.', 'Fast-growing but still a small part of revenue.'],
      ['Battery storage (BESS)', 'Early', 'First 165 MW/330 MWh project (Q1FY27), everything except the cells; PCS not yet localised.', 'Margins below the portfolio average at first (management).'],
      ['Rail and metro', 'Partly', '1 in 3 locomotives; ~80% of metros; orders slipped in Q1FY27.', 'Steady, not a growth engine.'],
      ['Global grid boom (exports)', 'Partly, parent-dependent', '~25% of revenue: allocated markets, feeder factories, ₹1,700 cr European HVDC work.', 'Upside, but the parent decides who supplies what.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };

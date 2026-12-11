// BEML report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./BEML.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, SA } = X;
const PR = C.profile, OB = C.orderBook.history, FY = C.fy26, G = C.guidance;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['BEML', 'TITAGARH', 'JWL', 'ACE', 'HAL', 'BEL', 'BDL', 'SOLARINDS'];
const fy26 = SA.find(a => a.fy === 'FY26');
const sh = k => Math.round(fy26[k] / fy26.rev * 100);

const business = {
  id: 'business', nav: 'What BEML does', kicker: 'The business', title: 'Three businesses under one roof: mining equipment (41%), defence vehicles (35%) and rail & metro (24%)',
  blocks: [
    { p: `BEML (formerly Bharat Earth Movers) was set up by the government in 1964 to make earth-moving equipment in India and is a Schedule 'A' company under the Ministry of Defence. ${rup(PR.description)} In FY26 **Mining & Construction** earned ₹${n0(fy26.mc)} cr (${sh('mc')}% of revenue), **Defence & Aerospace** ₹${n0(fy26.def)} cr (${sh('def')}%) and **Rail & Metro** ₹${n0(fy26.rm)} cr (${sh('rm')}%). BEML is exempt from segment reporting as a defence producer, so it discloses no profit by business; management says spares and after-sales support ("sustenance") earn the most, then exports, then high-end mining machines and commuter rail.` },
    { exhibit: { type: 'table', title: 'The three business groups', head: ['Group', 'FY26 revenue (₹ cr)', 'Main products', 'Main customers', 'Rivals'], wide: [2, 3, 4], rows: [
      ['Mining & Construction', n0(fy26.mc), 'Dump trucks (to 205 t), dozers, excavators, 21 m3 electric rope shovel, motor graders, engines', 'Coal India and subsidiaries (~80%), Singareni, NMDC, exports (West Asia, CIS, Africa)', 'Caterpillar, Komatsu, Hitachi, Liebherr; Tata Hitachi, JCB in construction'],
      ['Defence & Aerospace', n0(fy26.def), 'High-mobility vehicles 6x6-12x12 for missile/rocket systems, ARVs, tank transporters, bridges, mine ploughs, ground-support equipment, motor casings, LCH fuselage', 'Army, DRDO programmes, HAL, BrahMos', 'Tata Advanced Systems, Ashok Leyland, L&T'],
      ['Rail & Metro', n0(fy26.rm), 'Metro cars (incl. driverless), Vande Bharat sleeper, LHB coaches, EMU/MEMU, track machines, 280 km/h trainsets', 'Metro corporations (Bengaluru, Delhi, Mumbai), Indian Railways, NHSRCL; first export order (Africa)', 'Alstom, Titagarh, Siemens, Hyundai Rotem, Railways\' own factories'],
    ], source: 'Investor presentation (10-Jun-2026); AR FY26; Q1FY27 call (13-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Plants', rup(PR.plants)], ['People', rup(PR.employees)], ['Exports', rup(PR.exports)], ['Credit rating', rup(PR.rating)],
    ], source: 'AR FY26; investor presentation (10-Jun-2026); Q1FY27 call' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From earth movers (1964) to high-speed trains (2026): the events that shape the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.corporateActions.map(([w, e]) => [w, rup(e)]), source: rup(C.corporateActionsSrc) } },
    { callout: '**Corporate actions and per-share data:** one share split since listing that matters for our numbers (1:2 on 3-Nov-2025: each ₹10 share became two ₹5 shares; 8.33 cr shares now). Screener restates per-share history for it, so every EPS, price and P/E figure in this report is on today\'s share count. The 2022 demerger moved surplus land to BEML Land Assets Ltd (shares went to BEML\'s shareholders); that land is no longer in BEML\'s value, and BEML now leases some of it back for production. The government has held 54.03% throughout; no OFS since at least 2017.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Three state-driven markets: coal capex, Army mobility and city metros',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: rup(D.industry.economics) },
    { p: rup(D.industry.policy) },
    { exhibit: { type: 'table', title: 'The pipeline BEML is chasing (as stated by management, Jun-Aug 2026)', head: ['Area', 'What management said'], wide: [1], rows: [['Order inflow', rup(G.orders)], ['Revenue mix', rup(G.mix)]], source: 'Investor meet (10-Jun-2026); Q1FY27 call (13-Aug-2026)' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: BEML +29%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'BEML', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: BEML the lowest of the group', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'BEML', source: 'Screener.in (at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: rail and defence reach BEML as orders; mining is stalling; none has yet reached the margin',
  blocks: [
    { verdicts: [
      ['Metro and rail rolling stock', 'Yes', `Rail & Metro book ₹11,320 cr (Mar-2026); Vande Bharat sleeper, 600 LHB coaches, Bengaluru driverless sets, 280 km/h trainsets; Q1FY27 revenue +178%.`, 'Revenue grows fastest here; the FY26 losses also came from here.'],
      ['High-speed rail', 'Option', 'Two prototype trainsets in build (first out ~early 2027), bid for 16 more; CMD sees a ~600-trainset market over 10-15 years.', 'Large if testing succeeds; no revenue in our numbers beyond the prototypes.'],
      ['Defence indigenisation', 'Yes, slowly', 'Defence revenue +40% in FY26; HMV 6x6/8x8 order ₹557 cr; ₹4,000-5,000 cr pipeline; AMCA prototype bid.', 'Long gestation (3-4 years from design to clearance, CMD).'],
      ['Coal and mining capex', 'Weak now', 'Mining revenue −18% in FY26 and −14% in Q1FY27; mining only ~4% of the order book; ~₹900 cr L1 pending.', 'The shortest-cycle, best-cash business is the weakest.'],
      ['Exports', 'Small', `Exports ₹${n1(176.5)} cr (4% of turnover) in FY26; export book ~US$115 mn; first metro export (Africa).`, 'Margin-accretive but tiny.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings, presentations and calls to 30-Sep-2026; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };

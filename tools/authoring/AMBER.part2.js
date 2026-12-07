// Amber Enterprises report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AMBER.ctx');
const { C, D, SA, n0, n1 } = X;
const ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A contract maker of air-conditioners that is turning itself into an electronics group',
  blocks: [
    { p: `Amber builds products that carry other companies' brands; it does not sell to consumers. Its core is room air-conditioners (RACs): complete indoor and outdoor units and, just as important, the parts inside them (heat exchangers, motors, sheet metal, plastic mouldings, copper tubing, PCB controllers). It can make ~70% of an RAC's bill of materials itself and supplies most Indian and global AC brands under in-house, OEM (brand's design) and ODM (Amber's design) models, so it does not depend on which brand wins. Around this core it has built an **Electronics** division (PCB assembly at IL JIN and Ever, bare PCBs at Ascent Circuits and Shogini, industrial automation at Unitronics, power electronics at Power-One) and a **Railway Sub-systems & Defence** division (Sidwal: train and metro air-conditioning, doors, gangways, pantries). From FY28 it will also assemble phones for Oppo, OnePlus and Realme.` },
    { exhibit: { type: 'table', title: 'What it makes (FY26, company divisional basis)', head: ['Division', 'Revenue (₹ cr)', 'Share', 'Operating EBITDA margin', 'Products and customers'], wide: [4], rows: [
      ['Consumer Durables', n0(f26.cdRev), `${n1(f26.cdRev / f26.rev * 100)}%`, `${n1(f26.cdMargin)}%`, 'Split, window and inverter RACs; light commercial ACs (cassette, tower, ductable); RAC components; non-AC components for fridges, washing machines, microwaves, water purifiers, cars and energy meters'],
      ['Electronics', n0(f26.elRev), `${n1(f26.elRev / f26.rev * 100)}%`, `${n1(f26.elMargin)}%`, 'PCB assemblies for appliances, wearables (9-10 mn smartwatches a year), telecom, autos and defence; bare PCBs (Ascent, Shogini); PLCs and HMIs (Unitronics, Israel); solar inverters, UPS, EV chargers, batteries (Power-One)'],
      ['Railway Sub-systems & Defence', n0(f26.rlRev), `${n1(f26.rlRev / f26.rev * 100)}%`, `${n1(f26.rlMargin)}%`, 'Train and metro HVAC, doors, gangways, pantry; defence, bus and data-centre HVAC; brakes, couplers, pantographs through the Yujin JV and technology tie-ups'],
    ], source: 'Q4FY26 presentation (18-May-2026); Q1FY27 call (14-Aug-2026). Divisional figures are the company\'s and are "not comparable with published segment results".' } },
    { pair: [
      { type: 'donut', title: 'ACs and components are still two-thirds of revenue', unit: '% of FY26 revenue', x: ['Consumer Durables', 'Electronics', 'Railway & Defence'], series: [{ name: 'Share', values: [f26.cdRev, f26.elRev, f26.rlRev].map(v => Math.round(v / f26.rev * 1000) / 10), fmt: 'pct' }], source: 'Q4FY26 presentation' },
      { type: 'column', title: 'Electronics went from ₹631 cr (FY22) to ₹3,268 cr (FY26)', unit: 'Divisional revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Consumer Durables', values: SA.map(a => a.cdRev), fmt: 'num' }, { name: 'Electronics', values: SA.map(a => a.elRev), fmt: 'num' }, { name: 'Railway & Defence', values: SA.map(a => a.rlRev), fmt: 'num' }], labels: 'none', source: 'Q4FY25 and Q4FY26 presentations; FY22 from Motilal Oswal (company data)' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure: where profit is shared', head: ['Entity', 'Amber\'s share', 'Source'], wide: [1], rows: ST.map(s => [rup(s.entity), rup(s.stake), s.published]), source: 'AR FY26 (Director\'s report, notes 22, 63, 69); Q4FY26 and Q1FY27 presentations and calls' } },
    { callout: '**How it makes money:** a contract maker earns a conversion margin on a bill of materials it largely passes on to the brand, with a quarter\'s lag for commodity and currency moves (two quarters in bare PCBs). Profit per AC depends on how many of the parts Amber makes itself, how full its plants are in a seasonal year, and the product mix (premium and light commercial ACs earn more). Electronics and railways earn higher margins but need more capital, and in electronics much of the profit is shared with minority partners.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From an AC component maker to a three-division group, mostly through acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1990', 'Incorporated in Punjab (CIN L28910PB1990PLC010265); the Singh family business', 'RAC components, then complete RACs for brands'],
      ['21-Dec-2017', 'IL JIN Electronics becomes a subsidiary', 'PCB assembly; electronics margin 2.8% when acquired (management)'],
      ['Early 2018', 'Listed on NSE and BSE (price history from 2-Feb-2018)', 'Revenue ₹2,118 cr in FY18'],
      ['2-May-2019', 'Sidwal Refrigeration becomes a subsidiary (wholly owned from 18-Sep-2020)', 'Railway and metro HVAC; division revenue ₹422-535 cr in FY23-26 at 17-24% margins'],
      ['13-Feb-2024', 'Sidwal joins Titagarh in Shivaliks Mercantile (49%), which holds 34.6% of Titagarh Firema (Italy)', 'Share of losses ₹2 cr (FY24), ₹26 cr (FY25), ₹82 cr plus a ₹30 cr loan write-off (FY26); stake sold for ₹1.10 lakh on 30-Mar-2026'],
      ['2-Feb-2024', 'IL JIN buys control of Ascent Circuits (bare PCBs, Hosur); 97.5% by Jun-2026, 98.5% in Jul-2026', 'Settling the put on the last 37.5% cost a ₹123 cr exceptional loss in Q1FY27'],
      ['Aug-Dec 2025', 'Power-One (60%, 5-Aug-2025), Unitronics (40.2% on 9-Oct-2025, 50.4% by May-2026), Shogini (80%, 1-Dec-2025)', 'Electronics +49% in FY26; goodwill ₹361 cr to ₹1,678 cr; PPA inventory charge ₹15 cr in Q1FY27'],
      ['22-Sep-2025', 'QIP: 12,57,861 shares at ₹7,950 (~₹1,000 cr)', 'Shares 3.38 cr to 3.52 cr (+4%); promoters 39.65% to 38.22%'],
      ['Sep-2025', 'IL JIN raises ₹1,750 cr from private-equity investors (CCPS and equity at ₹6,508 a share)', 'Minorities in IL JIN ~39-40% (diluted); non-controlling interests ₹25 cr to ₹1,430 cr'],
      ['FY26', 'ECMS approvals: Ascent-K (HDI PCBs with Korea Circuit, ₹3,200 cr), Ascent (₹991 cr), Shogini (₹500 cr); 100 acres at YEIDA, Jewar', 'FY27 capex guided at ₹1,800-2,000 cr'],
      ['20-Jun-2026', 'Manufacturing collaboration with Oppo Mobiles India (Oppo, OnePlus, Realme)', '~8 mn phones in year one from Q1FY28; 1.5-2% EBITDA'],
      ['Jul-Aug 2026', 'Board enables IL JIN to raise up to ₹5,000 cr; fire at an IL JIN plant (insured)', 'Not in our numbers (size and timing unknown)'],
    ], source: 'AR FY26 (Director\'s report, notes 20, 22, 63, 69); presentations and calls Q4FY26-Q1FY27; business-update call 20-Jun-2026; Screener.in' } },
    { callout: '**What the history says:** Amber buys its way into adjacent businesses and pays partly with equity and minority stakes. Some deals worked (IL JIN, Sidwal, Ascent); one did not (Titagarh Firema cost ~₹140 cr). The share count rose only ~4% in FY26, but owners\' share of the electronics profit fell to ~60%.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Room ACs: low penetration, weather-driven years; electronics: a large import-substitution market',
  blocks: [
    { p: rup(D.industry.rac) + ' ' + rup(C.industry.bee) + '.' },
    { p: rup(D.industry.ems) },
    { p: rup(D.industry.rail) },
    { exhibit: { type: 'table', title: 'Contract manufacturers and how they compare (FY26)', head: ['Company', 'What overlaps with Amber', 'Note'], wide: [1, 2], rows: [
      ['PG Electroplast', 'RAC contract manufacturing, washing machines, plastics', 'Closest listed peer; our only EMS peer with a five-year P/E history'],
      ['EPACK Durable', 'RAC contract manufacturing, components', 'No screener file in our library; too short a listed history for a five-year median'],
      ['Dixon Technologies', 'EMS, phones (Motorola, Xiaomi, Transsion, Vivo JV), TVs, fridges, washing machines', 'Benchmark for phone-assembly economics (3-4% margins with PLI)'],
      ['Kaynes, Syrma SGS', 'Higher-value PCB assembly (industrial, auto, aerospace)', 'Listed 2022'],
      ['AC brands (Voltas, Blue Star, LG, Daikin)', 'Customers that also make in-house', 'In-sourcing is the long-term risk'],
    ], source: 'Company filings; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Amber?', title: 'Tailwind test: AC demand and import substitution reach Amber; the profit reaches owners only in part',
  blocks: [
    { verdicts: [
      ['Room-AC penetration (~12%)', 'Yes, with a lag', 'Amber grows with the industry (FY27 guide 13-15%); brands keep most volume in-house', 'Volume reaches Amber; pricing power stays with brands.'],
      ['GST cut to 18% (Sep-2025)', 'Partly', 'Helps consumer demand; Amber is paid per unit by brands', 'Neutral to margin.'],
      ['ECMS / PCB import substitution', 'Yes', 'Three approved PCB projects (₹4,691 cr); 48% + 42% capex support at Ascent-K', 'The real long-term tailwind; capital-heavy and years away from full profit.'],
      ['Phone assembly (Oppo)', 'Revenue yes, profit little', '1.5-2% EBITDA on a sale basis; asset-light', 'Big revenue, small EPS.'],
      ['Railways and metros', 'Yes', '₹2,750 cr order book; +30-35% FY27 guide', 'Fixed-price tenders squeeze margins when copper rises.'],
      ['Minorities', 'Leak', 'IL JIN ~40%, Unitronics ~50%, Power-One 40% owned by others', 'A rising share of electronics profit is not Amber\'s.'],
    ], head: ['Tailwind', 'Reaches Amber?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company presentations and calls; AR FY26' },
  ],
};

module.exports = { business, history, industry, tailwind };

// Polycab India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./POLYCAB.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const fy26 = SA.at(-1), PR = C.profile, EXR = PR.exportsByRegionFy26;
const m = (r, v) => n1(r / v * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A cable company first; fans, lights and projects on the side',
  blocks: [
    { p: `Polycab turns copper and aluminium into insulated wires and cables and sells them mostly through distributors and dealers to electricians, contractors and builders (~90% channel, 10-14% institutional tenders). In FY26 (consolidated) Wires & Cables (W&C) was ₹${n0(fy26.wcRev)} cr of segment revenue (87%), FMEG ₹${n0(fy26.fmRev)} cr (7%) and EPC (turnkey power-distribution and BharatNet fibre projects) ₹${n0(fy26.epcRev)} cr (6%). Exports were ₹1,570 cr (5.4%), sold in 94 countries (North America ${EXR['North America']}%, South America ${EXR['South America']}%, Europe and the Middle East ${EXR.Europe}% each). It has ${PR.plants} plants (W&C capacity 6 mn km at Halol and Daman), ${PR.warehouses} warehouses, ${PR.dealersDistributors} dealers and distributors and ~10,000 products. Metal is most of the cost and is passed on: revenue and inventory move with copper prices, while profit depends on volume, mix and the spread over metal. The Jaisinghani family owns 61.5%.` },
    { pair: [
      { type: 'hbar', title: 'W&C is 87% of revenue', unit: 'FY26 segment revenue (₹ crore)', x: ['Wires & Cables', 'FMEG', 'EPC'], series: [{ name: 'Revenue', values: [fy26.wcRev, fy26.fmRev, fy26.epcRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 41' },
      { type: 'hbar', title: 'Exports: the Americas are 60%', unit: 'FY26 international revenue by region (%)', x: Object.keys(EXR), series: [{ name: 'Share', values: Object.values(EXR), fmt: 'pct0' }], labels: 'all', source: 'AR FY26 p.8' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26, consolidated)', head: ['Segment', 'Products', 'Revenue (₹ cr)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Wires & Cables', 'House wires, flexible, power (LT/HT, soon EHV), control, instrumentation, solar, fibre cables', n0(fy26.wcRev), m(fy26.wcRes, fy26.wcRev), 'Construction, power T&D and renewables, industry, exports; copper and aluminium prices (passed on)'],
      ['FMEG', 'Fans, LED lights and luminaires, switches, switchgear, conduits and pipes, solar inverters, pumps', n0(fy26.fmRev), m(fy26.fmRes, fy26.fmRev), 'Housing, summer, rooftop-solar subsidy, brand spend'],
      ['EPC', 'Turnkey RDSS power-distribution and BharatNet fibre projects', n0(fy26.epcRev), m(fy26.epcRes, fy26.epcRev), 'Government project milestones; order book ~₹10,900 cr'],
    ], source: 'AR FY26 note 41 and pp.7-8; Q1FY27 call' } },
    { callout: '**So what:** this is a cable company. W&C earned ₹3,430 cr of the ₹3,651 cr segment profit in FY26 (94%). FMEG and EPC matter for the story, not yet for the numbers. And a cable company\'s revenue is part volume, part copper price: Polycab\'s 29% revenue growth in FY26 was 18% volume.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a family wire business to a ₹1.2 lakh crore company; the scars are the 2023 tax search and 2025\'s new rivals',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'AR FY26; company presentations; press as cited in the research file' } },
    { callout: '**Corporate actions:** no bonus, split or buyback since listing; the share count (15.06 cr, face value ₹10) moves only through small employee-option allotments (15.02 cr in FY24). Dividends: ₹30 (FY24), ₹35 (FY25), ₹47 (FY26) a share. The promoter family has sold down from 68.6% (Mar-2020) to 61.5% (Jun-2026).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong power and building demand; two deep-pocketed entrants',
  blocks: [
    { p: D.industry.demand },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue: W&C dominates every quarter', unit: 'Segment revenue (₹ crore)', x: QL, series: [{ name: 'Wires & Cables', values: SQ.map(q => Math.round(q.wcRev)), fmt: 'num' }, { name: 'FMEG', values: SQ.map(q => Math.round(q.fmRev)), fmt: 'num' }, { name: 'EPC', values: SQ.map(q => Math.round(q.epcRev)), fmt: 'num' }], minLabel: 700, source: 'Company presentations' },
      { type: 'column', title: 'Exports fell to ₹267 cr (3.3% of revenue) in Q1FY27', unit: 'Exports revenue (₹ crore)', x: SQ.filter(q => q.exports).map(q => q.q), series: [{ name: 'Exports', values: SQ.filter(q => q.exports).map(q => Math.round(q.exports)), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q2FY26 derived from the FY26 total)' },
    ] },
    { exhibit: { type: 'table', title: 'New competition', head: ['Who', 'What and when'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'Business Standard (27-Feb-2025, 20-Mar-2025); Angel One and IIFL (Sep-2026)' } },
    { p: 'Why it matters: house wires are the most profitable, most branded part of the market and the easiest for a newcomer with a distribution network to enter. UltraTech already sells cement through a large building-materials dealer network; Ultravolt\'s first product range is house wires and light-duty cables, exactly Polycab\'s channel business. Power and EHV cables, where Polycab is adding capacity, need approvals and track record that newcomers lack. The listed cable stocks fell on each announcement (Polycab -19% in the week of the UltraTech news, ~-9% on Adani\'s and -9% in the week Ultravolt started).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Polycab? Yes, in revenue and profit; the question is how much is price',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Power generation and transmission build-out', 'Yes', 'Yes', 'Cables outgrew wires in Q1FY26 and Q4FY26 (institutional cables strongest); CEA plans ~20,000 circuit km a year to FY30; EHV plant due end-2026'],
      ['Housing and real estate', 'Yes', 'Yes', 'Wires (highest-margin W&C product) grew high single digit in volume in Q1FY27, faster than cables'],
      ['Copper and aluminium inflation', 'Yes', 'Partly', 'Revenue +39% vs volume low-mid single digit in Q1FY27; price rises 18-19% in Jan-Mar 2026; inventory gains then cuts (-3-4% in July)'],
      ['Rooftop solar (PM Surya Ghar)', 'Yes', 'Yes, now', 'Solar inverters are FMEG\'s largest category, >2x YoY; FMEG EBIT margin 8.0% in Q1FY27'],
      ['Data centres', 'A little', 'Too early', '~₹3.5 cr of cable per MW; ~₹20,000-25,000 cr opportunity over 6-8 years (management)'],
      ['Exports (US, Europe)', 'Not now', 'No', 'Exports 6.0% of revenue in FY25, 3.3% in Q1FY27 (West Asia disruption); target >10% by FY30'],
    ], source: 'Company presentations and calls (May and Jul-2026); GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach Polycab more directly than most electricals names: it is the market leader in the product the power and building cycle needs most. The catch is that a third or more of recent revenue growth is metal prices, which can reverse, and that the most profitable slice (house wires) is where the new entrants are aiming.' },
  ],
};

module.exports = { business, history, industry, tailwind };

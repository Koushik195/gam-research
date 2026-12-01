// Adani Enterprises report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ADANIENT.ctx');
const { C, D, F, n0, n1, pc, seg, yr, SA } = X;
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What AEL does', kicker: 'The business', title: 'Seven businesses, one balance sheet: an incubator that builds infrastructure and lists it when it is mature',
  blocks: [
    { p: `${C.business.summary} It reports eight segments; we model seven (commercial mining sits with "others") and add the data-centre joint venture, which is equity-accounted and outside EBITDA. Only four businesses report EBITDA (airports, ANIL, mining services, IRM; copper from Q1FY27); for the rest we see segment EBIT only.` },
    { exhibit: { type: 'table', title: 'The businesses (FY26)', head: ['Business', 'What it is', 'FY26 numbers'], wide: [1], rows: C.business.segments, source: 'AR FY26 note 47 (segment revenue and results); results presentations; Q4FY26 call' } },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by segment: coal trading and copper are the biggest, and the lowest-margin', unit: '₹ crore', x: ['IRM', 'ANIL', 'Copper', 'Others', 'Airports', 'Roads', 'Commercial mining', 'Mining services'], series: [{ name: 'Revenue', values: [28362, 15399, 15284, 14290, 13215, 6347, 5642, 4446], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 47' },
      { type: 'hbar', title: 'FY26 EBITDA where disclosed: airports and ANIL are 60% of it', unit: '₹ crore (company definition)', x: ['Airports', 'ANIL', 'IRM', 'Mining services', 'Copper, roads, mining, others, other income'], series: [{ name: 'EBITDA', values: [A26.aptEbitda, A26.anilEbitda, A26.irmEbitda, A26.msEbitda, A26.resEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; residual = consolidated EBITDA ₹16,464 cr less the four disclosed' },
    ] },
    { callout: `**So what:** two businesses (airports and ANIL) produce ~60% of disclosed EBITDA; two more (mining services and IRM) are tied to coal; the newest assets (copper, Ganga Expressway, Navi Mumbai, PVC) are only now starting to earn. The value of AEL is mostly the value of its airports: in our SOTP they are ${Math.round((X.val(/^Airports/) + X.val(/outside shareholders/)) / X.V.sotp.parts.filter(p => p.value > 0).reduce((s, p) => s + p.value, 0) * 100)}% of the gross value of the parts.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Three decades of incubating, then a crisis, an asset sale and ~₹50,000 cr of new equity in ten months',
  blocks: [
    { p: 'AEL began as a commodity trader (1993) and became the group\'s incubator: Adani Ports, Adani Power, Adani Transmission (now Energy Solutions), Adani Green, Adani Total Gas and Adani Wilmar were all built here and demerged or listed. The current generation (airports since 2019-21, ANIL, data centres, roads, copper, PVC) was meant to be funded partly by a ₹20,000 cr FPO in January 2023; the Hindenburg report killed it. Since then AEL has funded growth by selling its Wilmar stake, by debt and, from late 2025, by a rights issue, a QIP and a stake sale in the airports.' },
    { exhibit: { type: 'table', title: 'Corporate actions and their impact on the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.corporateActions, source: C.corporateSrc } },
    { callout: `**Impact on our numbers:** shares rose from 115.4 cr (Nov-2025) to 135.4 cr (Sep-2026), +17%, so we put every EPS on 135.37 cr (FY26 pro forma ₹${n1(X.A.eps.at(-1))} vs ₹72.31 reported). FY25 and FY26 profit include ₹3,946 cr and ₹9,215 cr of exceptional gains (AWL, cement units); Q1FY27 carries the ₹2,644 cr OFAC charge. We forecast none of these.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Different industries, one common thread: regulated or contracted assets, plus commodity exposure',
  blocks: [
    { exhibit: { type: 'table', title: 'The industries AEL competes in', head: ['Industry', 'How it works and where it stands'], wide: [1], rows: [
      ['Airports', D.industry.airports], ['Solar and wind equipment', D.industry.solar], ['Coal (MDO and trading)', D.industry.coal], ['Copper smelting', D.industry.copper], ['Roads', D.industry.roads],
    ], source: D.industry.src } },
    { callout: '**So what:** the airports and roads are regulated or contracted (returns depend on AERA tariff orders and traffic), mining services are contracted for decades, but ANIL, IRM and copper are commodity businesses whose margins move with prices AEL does not set. The listed peers in each industry give very different multiples: that is why we value AEL as the sum of its parts.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s infrastructure boom reach AEL\'s shareholders? Yes in airports, not yet elsewhere',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach AEL?', 'Evidence'], wide: [2], rows: [
      ['Air travel growth', 'Yes', `Passengers ${C.airports.fy26Pax} mn in FY26 (+1%, flat on West Asia disruption), 24.2 mn in Q1FY27 (+3%); non-aero revenue +53% in Q1FY27. Navi Mumbai adds capacity in a constrained market.`],
      ['Solar manufacturing push (ALMM, PLI)', 'Partly', 'Module sales 4.9 GW in FY26 (+15%), but ANIL EBITDA fell 5% and Q1FY27 20%: protection brings volume, not margin, as capacity floods in.'],
      ['Domestic coal output', 'Mixed', 'Mining services dispatch +14% in FY26 (guidance ~+20% in FY27); the same trend shrinks imported-coal trading (IRM volume −21% in FY26, −35% in Q1FY27).'],
      ['Highway building', 'Yes', '14 road projects operational; Ganga Expressway tolling from 15-May-2026; a new 620 lane-km TOT on NH-59.'],
      ['Data-centre demand (AI)', 'Yes, at the JV', '960+ MW contracted (400 MW Vizag order in Q1FY27, Google AI campus); outside AEL\'s EBITDA and needs heavy capital from both partners.'],
    ], source: 'Company presentations and calls; GAM Research' } },
    { callout: `**Verdict:** the airports are a genuine compounder and the tailwind reaches them; the manufacturing and commodity businesses grow volumes but not margins. Our FY27-29E EBITDA (company definition) grows from ₹16,464 cr to ₹${n0(X.coEbitda[2])} cr, ~${Math.round((Math.pow(X.coEbitda[2] / 16464, 1 / 3) - 1) * 100)}% a year, more than half of it from airports and copper.` },
  ],
};

module.exports = { business, history, industry, tailwind };

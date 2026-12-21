// Adani Ports report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ADANIPORTS.ctx');
const { C, D, SA, Q1, n0, n1, yr } = X;
const B = C.business, F26 = C.fy26, Q = C.q1fy27, IND = D.industry.fy26;
const segRows = [
  ['Domestic ports', `15 ports and terminals, ${B.capacity.total} MMT of capacity (west ${B.capacity.west}, south ${B.capacity.south}, east ${B.capacity.east})`, `₹${n0(yr('FY26').domRev)} cr revenue, ${n1(yr('FY26').domEbitda / yr('FY26').domRev * 100)}% margin`],
  ['International ports', 'NQXT (Australia, coal), Colombo West (Sri Lanka, containers, 51%), Haifa (Israel, 70%), Dar es Salaam CT2 (Tanzania)', `₹${n0(yr('FY26').intlRev)} cr, ${n1(yr('FY26').intlEbitda / yr('FY26').intlRev * 100)}% (NQXT from 23-Dec-2025)`],
  ['Logistics', '132 rakes, 12 multi-modal logistics parks, 3.1 mn sq ft of warehouses, trucking, freight forwarding', `₹${n0(yr('FY26').logRev)} cr, ${n1(yr('FY26').logEbitda / yr('FY26').logRev * 100)}%`],
  ['Marine services', `${yr('FY26').vessels} third-party vessels (tugs, dredgers, offshore support: Ocean Sparkle, Astro Offshore)`, `₹${n0(yr('FY26').marRev)} cr, ${n1(yr('FY26').marEbitda / yr('FY26').marRev * 100)}%`],
  ['Port development, SEZ and others', 'Land leases in the Mundra SEZ, port-development contracts', `₹${n0(yr('FY26').sezRev)} cr, ${n1(yr('FY26').sezEbitda / yr('FY26').sezRev * 100)}% (lumpy)`],
  ['Joint ventures (not consolidated)', 'Mundra CT-3 (with MSC) and CT-4 (with CMA CGM), Dhamra LNG (TotalEnergies), Ennore CT, IndianOil Adani Ventures', 'Share of profit and dividends in other income'],
];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest private port operator: 27% of the country\'s cargo, 45% of its containers, on all three coasts',
  blocks: [
    { p: `Adani Ports and Special Economic Zone (APSEZ, incorporated in 1998) runs ports on long concessions from state governments: it builds and operates the berths, cranes and storage, and charges shipping lines and cargo owners for handling, storage and marine services (pilotage, towage). ${B.what} In FY26 it handled ${n1(F26.cargo)} MMT (${n1(F26.domestic)} MMT in India, +${n1((F26.domestic / F26.domesticPrev - 1) * 100)}%; ${n1(F26.intl)} MMT overseas), ${B.share}. Mundra, India's largest commercial port, alone handled ${n1(Q.mundraVol)} MMT of the ${n1(Q.domVol)} MMT domestic volume in Q1FY27.` },
    { exhibit: { type: 'table', title: 'The five businesses (FY26)', head: ['Segment', 'What it is', 'FY26 revenue, EBITDA margin'], wide: [1], rows: segRows, source: 'Q4FY26 presentation (30-Apr-2026); AR FY26; Q1FY27 presentation (29-Jul-2026)' } },
    { pair: [
      { type: 'hbar', title: 'Port capacity by location: Mundra is 42% of the network', unit: 'Capacity (MMT a year, Jun-2026)', x: B.ports.map(p => p[0]), series: [{ name: 'MMT', values: B.ports.map(p => p[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (29-Jul-2026)' },
      { type: 'column', title: 'Cargo handled: 339 MMT (FY23) to 501 MMT (FY26)', unit: 'Cargo incl. overseas ports (MMT)', x: SA.map(a => a.fy), series: [{ name: 'MMT', values: SA.map(a => a.cargo), fmt: 'n1' }], labels: 'all', source: 'Company results releases (FY23-FY26)' },
    ] },
    { callout: '**So what:** APSEZ sells capacity at the right place: deep-water berths on India\'s west coast close to the north-western hinterland (Mundra), and on the east coast close to coal, steel and power plants. Once cargo owners build plants, pipelines and rail sidings around a port, they rarely move. That is the moat. The newer businesses (logistics, marine, overseas ports) are there to bring cargo to the ports and to grow beyond them; they earn less.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by acquisitions: a large deal almost every year since FY21, two of them paid for in new shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.corporateActions, source: `${C.corporateSrc}` } },
    { p: `**Mundra's concession** with the Gujarat Maritime Board runs for 30 years from 17-Feb-2001, to Feb-2031 (the West Basin coal terminal to 2040); a supplementary agreement is "in the process of getting signed" (AR FY26). On 29-Jul-2026 the CEO said that a Gujarat concession (Pipavav's) comes up first, in 2028, that "discussions are going on", and that it is too early to say whether terms will be the same. We assume Mundra continues on similar terms; the renewal is a risk we flag, not one we can price.` },
    { callout: `**Pattern:** APSEZ buys ports that already have cargo or land (Krishnapatnam, Gangavaram, Karaikal, Gopalpur), adds group and third-party volume, and raises utilisation. NQXT was bought from the promoter group for 14.38 cr new shares at ₹${n1(C.shares.nqxtIssuePrice)} (6.7% more shares); it lifted international EBITDA from ₹${n0(X.QS.find(q => q.q === 'Q1FY26').intlEbitda)} cr in Q1FY26 to ₹${n0(Q1.intlEbitda)} cr in Q1FY27. The 49% sale of Vizhinjam to MSC (signed 30-Jun-2026, not completed at 30-Sep-2026) is not in our numbers.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian port cargo grew about 4.4% in FY26; private ports grow on concessions, government ports on capex',
  blocks: [
    { p: `${D.industry.structure} In FY26 India's ports handled about ${n0(IND.total)} MMT (our sum): the 12 major ports ${n1(IND.majorPorts)} MMT (+${IND.majorGrowth}%) and non-major ports ${n1(IND.nonMajor)} MMT (+${IND.nonMajorGrowth}%). APSEZ's ${n1(IND.apsezDomestic)} MMT domestic volume (+${IND.apsezDomesticGrowth}%) was ~27% of the total. ${D.industry.westAsia}` },
    { exhibit: { type: 'table', title: 'What drives port earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for APSEZ'], wide: [1], rows: [
      ['Trade growth (containers: exports, imports)', 'Containers +8% domestic TEU in Q1FY27; APSEZ held 44.8% of India\'s container cargo', 'Positive; share stable'],
      ['Dry bulk (coal, iron ore, fertiliser)', 'Coal imports volatile; Krishnapatnam lost 3 MMT in Q1FY27 on one customer\'s shutdown (now restarted)', 'Neutral to positive'],
      ['Liquids and gas (crude, LPG, LNG)', 'Liquid-terminal projects under way (e.g. Hazira, Q1FY27 call); LNG bunkering announced at Vizhinjam', 'Positive'],
      ['West Asia conflict', 'Gulf-bound containers held at Mundra; Haifa -24%; Colombo and Vizhinjam gained transhipment', 'Mixed: hurts Haifa, marine and rail; helps transhipment'],
      ['Competition', 'Government major ports modernising; JSW Infrastructure adding capacity; Vizhinjam competes with Colombo for transhipment', 'Watch: share fell from 27.8% (Q1FY26) to 27.6% (Q1FY27)'],
      ['Tariffs', 'Non-major (state) ports set tariffs commercially; major ports\' tariffs follow government guidelines', 'Positive: realisation rose ~10% in Q1FY27 on our reading'],
    ], source: 'Q1FY27 presentation and call (29-Jul-2026); ministry data as cited in deep.json; GAM' } },
    { callout: '**So what:** port cargo in India grows with trade and the economy, roughly 4-7% a year; APSEZ grew its domestic volume 4.7% in FY26 and 2.1% in Q1FY27, at or below the market. Its faster group growth now comes from overseas ports and new businesses, not from beating the market at home.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s trade growth reach APSEZ\'s shareholders? Through pricing and scale, yes; through faster volume, not lately',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches APSEZ', 'Verdict'], wide: [1], rows: [
      ['Port cargo growth (~4-5% in FY26)', `APSEZ domestic +${IND.apsezDomesticGrowth}% in FY26, +2.1% in Q1FY27 (Krishnapatnam shutdown, Gulf disruption)`, 'Reaches it, at market pace'],
      ['Container trade and transhipment', `Domestic containers ${n0(F26.containersDomTeu)} thousand TEU in FY26 (+9%); 45% share; Mundra transhipment 27% of its containers in Q1FY27`, 'Reaches it'],
      ['Pricing at private ports', `Domestic ports revenue +12% in Q1FY27 on volume +2%: tariffs, storage and services`, 'Reaches it: the strongest lever'],
      ['Logistics formalisation (rail, warehousing)', 'Logistics revenue flat in Q1FY27; rail container volume -33% year to date to August', 'Not yet: share loss risk'],
      ['Offshore and marine demand', 'Marine revenue +67% in Q1FY27 but margin down to 44.8%', 'Reaches it, at lower margins'],
      ['Global supply-chain shifts', 'NQXT, Colombo, Dar es Salaam, Haifa; possible larger overseas deals (talk of Associated British Ports, not confirmed)', 'Growth, with execution and country risk'],
    ], source: 'Q4FY26 (30-Apr-2026) and Q1FY27 (29-Jul-2026) presentations and call; monthly cargo updates to Aug-2026; JM Financial (3-Sep-2026)' } },
    { callout: '**Verdict:** the trade tailwind reaches APSEZ mostly through price and scale at its existing ports, and through acquisitions abroad. Domestic volume growth has been at or below the market for 18 months. We forecast domestic ports revenue +11-12% a year: volume ~5-7% plus pricing and services.' },
  ],
};

module.exports = { business, history, industry, tailwind };

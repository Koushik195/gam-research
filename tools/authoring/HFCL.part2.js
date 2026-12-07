// HFCL report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HFCL.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');
const sh = (v, t) => `${n1(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Fibre, cable and connectivity for data centres and telcos; defence electronics; and a shrinking EPC arm',
  blocks: [
    { p: `${rup(B.what)} ${rup(B.model)} It has six manufacturing facilities in India (fibre and cable at Hyderabad and Goa; HTL Ltd in Chennai); R&D centres in Bengaluru, Hyderabad and Gurugram employ ~225 engineers. ${rup(B.customers)}` },
    { exhibit: { type: 'table', title: 'The four reported segments (FY26)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'FY25 (₹ cr)', 'Segment EBITDA margin', 'What it is'], wide: [5], rows: [
      ['Telecom products', n0(f26.tpRev), sh(f26.tpRev, f26.rev), n0(f25.tpRev), `${n1(f26.tpMargin)}% (FY25 ${n1(f25.tpMargin)}%)`, 'Optical fibre, OFC (incl. IBR and high-count cable), data-centre connectivity (MPO/MMC assemblies), Wi-Fi, radios, routers, FWA CPE'],
      ['Turnkey contracts and services', n0(f26.tkRev), sh(f26.tkRev, f26.rev), n0(f25.tkRev), `${n1(f26.tkMargin)}% (FY25 ${n1(f25.tkMargin)}%)`, 'EPC and O&M: BharatNet, the Army\'s NFS network, railways, telco roll-outs'],
      ['Defence products and services', n0(f26.defRev), sh(f26.defRev, f26.rev), n0(f25.defRev), `${n1(f26.defMargin)}% (FY25 ${n1(f25.defMargin)}%)`, 'Electronic fuzes, thermal weapon sights, surveillance radars (Raddef), radio relays, tactical cables, wire harnesses'],
      ['Others', n0(f26.othRev), sh(f26.othRev, f26.rev), n0(f25.othRev), 'small loss', 'Not described separately'],
    ], source: 'AR FY26 consolidated segment note (segment EBITDA = result + depreciation); Q1FY27 presentation' } },
    { pair: [
      { type: 'donut', title: 'Telecom products were 59% of FY26 revenue (83% in Q1FY27)', unit: '% of FY26 revenue', x: ['Telecom products', 'Turnkey', 'Defence', 'Others'], series: [{ name: 'Share', values: [f26.tpRev, f26.tkRev, f26.defRev, f26.othRev].map(v => Math.round(v / f26.rev * 1000) / 10), fmt: 'pct' }], source: 'AR FY26' },
      { type: 'column', title: 'Telecom-products segment margin: 10% (FY25) to 31% (FY26)', unit: 'Segment EBITDA margin (%)', x: SA.map(a => a.fy), series: [{ name: 'Telecom products', values: SA.map(a => a.tpMargin), fmt: 'pct' }, { name: 'Turnkey', values: SA.map(a => a.tkMargin), fmt: 'pct' }], labels: 'all', source: 'AR FY22, FY24, FY26 segment notes' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure', head: ['Entity', 'Share', 'What it does'], wide: [2], rows: ST.subsidiaries.map(r => r.map(rup)), source: `${ST.src}. ${rup(ST.minorities)}.` } },
    { callout: '**How it makes money:** optical fibre and cable are sold on long contracts at prices reset yearly; margin follows the gap between the global fibre price and HFCL\'s cost of preform (bought in), glass and plant utilisation. In 2025-26 that gap widened sharply as AI data-centre demand met constrained non-Chinese supply. Connectivity products add assembly value. Turnkey work is paid on milestones, needs large guarantees and advances, and has been loss-making since FY26. Defence is a small, slow-to-scale business with high potential margins.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Thirty-nine years, two booms and a lot of dilution',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1987', 'Himachal Futuristic Communications founded by Mahendra Nahata (Solan, Himachal Pradesh)', 'Early private telecom equipment maker'],
      ['2000-01', 'One of the "K-10" stocks in the Ketan Parekh market episode; long restructuring followed (SEBI matter settled by consent, 2010)', 'A governance memory the market still prices'],
      ['FY18-19', 'First fibre boom: revenue ₹3,227 cr to ₹4,738 cr', 'Then a price collapse: revenue −19% in FY20'],
      ['FY21-FY24', 'BharatNet and defence-network EPC dominate (turnkey 44-73% of revenue); product R&D (radios, Wi-Fi, 5G) built', 'Revenue ₹4,423-4,743 cr; profit to owners ₹239-330 cr'],
      ['FY25', 'Fibre price slump; Q4FY25 loss; promoter sales begin', 'Revenue −9%, profit to owners ₹177 cr'],
      ...C.capitalHistory,
      ['13-Mar-2026', 'US$1.1 bn (₹10,159 cr) multi-year OFC export contract', 'Order book ₹21,206 cr at Mar-2026'],
      ['25-Mar-2026', 'Defence consolidation into HASPL (HFCL 51% after closing); ₹580 cr preform plant', 'Minority leakage from closing'],
      ['Q1FY27', 'Revenue ₹1,915 cr, operating margin 21.6%; FY27 growth target raised to 40%+', 'Stock ~₹60 (Jan-2026) to ₹227 (30-Sep-2026)'],
    ].map(r => r.map(rup)), source: `${rup(C.capitalSrc)}; AR FY26; Q4FY26 and Q1FY27 calls; Screener.in prices` } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Optical fibre: a cyclical commodity that AI data centres have turned into a seller\'s market, for now',
  blocks: [
    { p: rup(D.industry.text) },
    { p: `**Who else does this.** ${rup(D.industry.rivals)}` },
    { p: `**The cycle.** ${rup(C.industry.history)} The current up-cycle is different in its buyer (US hyperscalers on multi-year contracts) and product (high-count and ribbon cable, pre-terminated connectivity), which is why management calls the demand view "a no-brainer" for five years. Every previous fibre boom also looked structural at its peak.` },
    { callout: '**So what:** HFCL sells into a market where demand from AI data centres, fibre-optic drones and telecom is growing faster than non-Chinese supply. That is the case for today\'s margins. The case against is that fibre is a standard glass product, that the world\'s leaders are adding capacity, and that US policy, not technology, keeps Chinese supply out. We model a margin fade, not a collapse.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach HFCL? Yes, fully, in fibre and cable; not yet in defence; not in EPC',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['AI / hyperscale data-centre fibre demand', 'Yes', 'Yes', 'Exports ₹497 cr (FY25) to ₹2,047 cr (FY26); telecom-products margin 9.8% to 31.1%; US$1.1 bn contract'],
      ['Data-centre connectivity (pre-terminated assemblies)', 'Starting', 'Likely', '~₹100 cr in Q1FY27, ~₹800 cr targeted in FY27; capacity 5x (management)'],
      ['US restrictions on Chinese fibre', 'Yes', 'Yes', '~35% duty on Chinese fibre; customers "not in favour" of Chinese supply (Q1FY27 call)'],
      ['BharatNet Phase III and domestic telecom', 'Yes', 'Partly', 'Router orders (~1 lakh units, ₹700-800 cr) and EPC billing; turnkey segment still loss-making'],
      ['Defence modernisation and exports', 'Small so far', 'Not yet', 'Defence ₹77 cr revenue in FY26 at a ~4% margin; ~₹2,300 cr order book incl. the acquisition'],
      ['Fibre-optic drones', 'Optional', 'Optional', '70-100 mn fkm a year of demand cited by management; no HFCL revenue disclosed'],
    ], source: 'AR FY26; Q3FY26, Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'column', title: 'Exports by quarter (₹ crore)', unit: '₹ crore', x: SQ.filter(q => q.exports).map(q => q.q), series: [{ name: 'Exports', values: SQ.filter(q => q.exports).map(q => q.exports), fmt: 'num' }], labels: 'all', source: 'Q1FY27 call (Q1FY26, Q4FY26, Q1FY27 disclosed)' },
      { type: 'column', title: 'Operating EBITDA by quarter: −₹37 cr to ₹414 cr in five quarters', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA (excl. other income)', values: SQ.map(q => q.ebitdaOp), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Verdict:** the tailwind reaches HFCL\'s fibre and cable business in full: Q1FY27 revenue was ₹${n0(SQ.at(-1).rev)} cr against ₹${n0(SQ.find(q => q.q === 'Q1FY26').rev)} cr a year earlier and operating EBITDA ₹${n0(SQ.at(-1).ebitdaOp)} cr against ₹${n0(SQ.find(q => q.q === 'Q1FY26').ebitdaOp)} cr. It has not yet reached defence (still ~₹50-80 cr a year of revenue before the acquisition) or turnkey (a loss of ~₹87 cr in Q1FY27). The risk is that a tailwind which arrived in four quarters can also leave in four.` },
  ],
};

module.exports = { business, history, industry, tailwind };

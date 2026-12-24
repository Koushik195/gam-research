// MTAR Technologies report, part 3: clean energy (fuel cells), nuclear / aerospace / products, business-line build, moat.
const X = require('./MTARTECH.ctx');
const { BL, BUS, Q1, SG, n0, n1, share, YRS } = X;
const s26 = BUS.sectorsFy26;

const clean = {
  id: 'clean', nav: 'Clean energy: fuel cells', kicker: 'The engine', title: `Fuel cells: ₹${n0(s26.clean)} cr in FY26 and a ₹3,431 cr order book; we assume ₹${n0(BL.FY28E.clean)} cr by FY28E`,
  blocks: [
    { p: `Clean energy (fuel cells, hydro and wind fabrication, and new data-centre assemblies) earned ₹${n0(s26.clean)} cr in FY26, 70% of revenue, and ₹${n1(SG.quarterly[1].clean)} cr in Q1FY27 (Motilal Oswal: fuel cells 2.1x year on year). Almost all of it is Bloom Energy, whose solid-oxide fuel cells are bought by US data centres and utilities for on-site power. The order book in this sector was ₹${n0(Q1.orderBookCleanEnergy)} cr at 30-Jun-2026, and on 30-Jul-2026 MTAR announced ~₹3,100 cr of further orders, mainly for FY28 execution (the CFO said ~₹800 cr of it was incremental to the book). Capacity is the constraint, not demand: Phase 1 is complete, Phase 2 comes on stream in Sep-Oct 2026, and Phase 3, a "multifold" expansion in a new facility, is to be commissioned by Mar-2027, with ramp-up from April 2027.` },
    { pair: [
      { type: 'column', title: 'Clean-energy revenue: the FY24 dip, then a new high', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Clean energy', values: [...SG.annual.map(r => r.clean), ...YRS.map(y => BL[y].clean)], fmt: 'num' }], labels: 'all', source: 'Company presentations (FY23-FY26); GAM estimates' },
      { type: 'column', title: 'Clean energy falls to ~56% of revenue by FY29E in our build', unit: '% of revenue', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Share', values: [Math.round(share('FY26', 'clean')), ...YRS.map(y => Math.round(share(y, 'clean')))], fmt: 'pct0' }], labels: 'all', source: 'GAM Research business-line build' },
    ] },
    { callout: `**Our assumptions:** clean-energy revenue of ₹${n0(BL.FY27E.clean)} cr / ₹${n0(BL.FY28E.clean)} cr / ₹${n0(BL.FY29E.clean)} cr (FY27-29E), +43% / +56% / +36%. FY27E is roughly Q1's run-rate (₹221 cr x 4) because Phase 2 adds capacity only from October; FY28E reflects the orders for FY28 delivery and Phase 3. The risk is the same as in FY24: Bloom decides volumes, prices and how much goes to other suppliers. Management declined to give capacity numbers, citing an NDA.` },
  ],
};

const others = {
  id: 'others', nav: 'Nuclear, aerospace & products', kicker: 'Diversification', title: 'Nuclear, aerospace and products: ₹262 cr in FY26, ~₹1,450 cr by FY29E if the order book converts',
  blocks: [
    { p: `**Civil nuclear** is MTAR's oldest business and its most cyclical: ₹62 cr in FY24, ₹18 cr in FY25, ₹24 cr in FY26 and only ₹3 cr in Q1FY27. That changes in H2FY27: the order book is above ₹775 cr (Kaiga 5&6 ₹504 cr over 1-3.5 years, refurbishment orders within two years, and ₹127 cr of NPCIL orders on 26-Aug-2026), and NTPC-NPCIL's four 700 MW reactors at Mahi Banswara are the next big tender (orders likely in FY28 per the MD). We assume ₹${n0(BL.FY27E.nuclear)} cr / ₹${n0(BL.FY28E.nuclear)} cr / ₹${n0(BL.FY29E.nuclear)} cr.` },
    { p: `**Aerospace and defence** earned ₹${n0(s26.aero)} cr in FY26 and ₹36 cr in Q1FY27. Management expects it to double in FY27 as MNC first articles (IAI from October 2026, Thales, GKN, Rafael, Elbit) move to volume and LCA Tejas Mk-1A actuator orders (₹140-150 cr potential) arrive; the MD's FY30 aspiration is ₹600-700 cr. We assume ₹${n0(BL.FY27E.aero)} cr / ₹${n0(BL.FY28E.aero)} cr / ₹${n0(BL.FY29E.aero)} cr. **Products and others** (ball and roller screws, enclosures and other import substitutes) jumped to ₹100 cr in Q1FY27 (4.7x year on year); the MD says it will keep growing and could pass ₹1,000 cr by ~FY30. We assume ₹${n0(BL.FY27E.products)} cr / ₹${n0(BL.FY28E.products)} cr / ₹${n0(BL.FY29E.products)} cr.` },
    { exhibit: { type: 'table', title: 'Business-line build (revenue, ₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Clean energy - fuel cells, hydel & others', 'clean'], ['Products & others', 'products'], ['Aerospace & defence', 'aero'], ['Clean energy - civil nuclear', 'nuclear']].map(([name, key]) => [name, n0(BL.FY25[key]), n0(BL.FY26[key]), ...YRS.map(y => n0(BL[y][key]))]),
      ['Rounding in the decks', '–', n1(BL.FY26.other), '–', '–', '–'],
      { hl: true, cells: ['**Consolidated revenue**', '**676**', '**876**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['EBITDA margin (model, group level)', '17.9%', '19.5%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'Q1FY27 presentation (FY25-FY26 sectors); GAM Research estimates. MTAR discloses no sector margins, so margins are modelled at group level. The build is checked against model revenue in MTARTECH.ctx.js.' } },
    { callout: '**Why the mix matters:** if the non-Bloom businesses reach our FY29E numbers (₹1,450 cr together), Bloom\'s share of revenue falls from ~73% to roughly half. That is the diversification thesis management sells. It is plausible on the order book for nuclear; it is a forecast, not an order book, for products and aerospace.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: hard-won qualifications and a sticky customer, but no pricing power over that customer',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score', 'Evidence'], wide: [2], rows: [
      ['Qualifications in nuclear and space', 'Strong', '35+ years with NPCIL; majority of critical core assemblies for the PFBR; ISRO liquid engines; MTAR cites a 60-70% share of reactor orders'],
      ['Process capability (precision machining, special processes)', 'Strong', 'NADCAP-accredited special-process facility (30+ processes); dedicated aerospace plant built in a short time'],
      ['Customer switching costs (Bloom)', 'Medium-strong', '15+ years as a hot-box supplier; customer funds capacity with advances; but Bloom has other suppliers and in-house capacity'],
      ['Pricing power', 'Weak', 'One customer at 73% of revenue; margins fell from 27% to 18% when its volumes paused (FY23 → FY25)'],
      ['Scale', 'Weak-medium', 'Revenue ₹876 cr; capacity is the binding constraint on growth'],
      ['Diversification', 'Improving', 'Nuclear book ₹775 cr+, products ₹100 cr a quarter, aerospace first articles to volume'],
    ], source: 'Company presentations and calls (May / Jul-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict:** MTAR has a genuine capability moat in nuclear and space parts, which few Indian firms can make, and a sticky position with Bloom. It does not have an earnings moat: the business that earns most of the profit depends on one customer that sets volumes and price, and FY24-FY25 showed it. If diversification works, the moat widens; until then, the honest description is "a highly capable supplier to one very fast-growing customer".' },
  ],
};

module.exports = { clean, others, moat };

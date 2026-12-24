// Happy Forgings report, part 3: end markets and our revenue build, the heavy-forging line and other growth options,
// the competitive-advantage scorecard.
const X = require('./HAPPYFORGE.ctx');
const { C, D, AS, SQ, QL, n0, SEGS, SEGN, BL, bld, share } = X;
const G = C.guidance, CP = C.business.capacity;
const pctTxt = v => `${v >= 0 ? '+' : ''}${v}%`;

const markets = {
  id: 'markets', nav: 'End markets & our build', kicker: 'Markets', title: 'End markets: trucks and tractors still two-thirds; industrials and PV grow fastest',
  blocks: [
    { p: `In Q1FY27 every end market grew: CV by a single digit (domestic ~+18%, exports ~−12% as DDP shipments to Europe and Turkey were held up in transit), farm by the mid-20s, industrials by ~50%, off-highway by over 40% and PV by over 70%. Volume rose 23% to ${n0(C.q1fy27.volumeMT)} tonnes and realisation 3% to ₹${C.q1fy27.realisationKg} per kg. The order book of ~₹950 cr of peak annual revenue (2-3 years to ramp) is ~35-40% industrial, 25-30% PV, 25-30% CV, and ~60% export.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: flat in FY25, then +27% by Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (quarterly results)' },
      { type: 'column', title: 'Industrials + PV: 19% of revenue in Q1FY26, 24% in Q1FY27', unit: '% of revenue', x: ['FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'CV', values: C.business.sectorMix.cv, fmt: 'pct0' }, { name: 'Farm', values: C.business.sectorMix.farm, fmt: 'pct0' }, { name: 'Industrials', values: C.business.sectorMix.industrial, fmt: 'pct0' }, { name: 'Off-highway', values: C.business.sectorMix.offHighway, fmt: 'pct0' }, { name: 'PV', values: C.business.sectorMix.pv, fmt: 'pct0', color: '#7a5195' }], labels: 'none', source: 'Q1FY27 investor presentation; Q4FY26 call' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build by end market (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], rows: [
      ...SEGS.map(k => [SEGN[k], n0(BL.base[k]), ...bld.map(r => n0(r[k])), BL.growth[k].map(pctTxt).join(' / ')]),
      { hl: true, cells: ['**Revenue**', `**${n0(X.base26)}**`, ...bld.map(r => `**${n0(r.rev)}**`), `**${bld.map(r => pctTxt(Math.round(r.growth * 10) / 10)).join(' / ')}**`] },
      ['Industrials + PV, % of revenue', `${Math.round((BL.base.industrial + BL.base.pv) / X.base26 * 100)}%`, ...bld.map((r, i) => `${Math.round(share('industrial')[i] + share('pv')[i])}%`), 'Management: 45-50% medium term'],
    ], source: 'FY26 base = FY26 revenue x the FY26 mix (Q4FY26 call); GAM estimates' } },
    { p: BL._why },
  ],
};

const heavy = {
  id: 'heavy', nav: 'The heavy line', kicker: 'Growth options', title: 'The heavy-forging line: ~₹650 cr for parts up to 3 tonnes, revenue from FY28',
  blocks: [
    { p: `The biggest project in the company's history is a line for very heavy, near-net forgings: an 8,000T vertical upsetter (trials from Q3FY27, output from Q4FY27) and a 125T hammer, adding ~35,000 tonnes of forging and ~20,000 tonnes of machining, with ~₹650 cr earmarked. Today HFL forges parts up to ~250 kg; the new line takes it to 3 tonnes, for crankshafts for large gensets (data centres), gas and diesel engines, wind gearboxes, mining and defence. The MD says it is the second-largest such line in the world, that new capacity of this kind takes 1.5-3 years to build, and that some parts being quoted are worth ₹28-30 lakh apiece (~1.8 tonnes). New orders on this line are priced at ₹700-800 per kg (vs ₹245 for FY26), with gross margins of ~80-85% for fully machined and 60-65% for forged crankshafts, about half of which reaches EBITDA (management).` },
    { exhibit: { type: 'table', title: 'What is being built, and what we put in the numbers', head: ['Project', 'Status (Sep-2026)', 'Management says', 'In our model'], wide: [1, 2], rows: [
      ['Heavy / near-net line (~₹650 cr)', 'Foundations done; equipment installation by end-FY27', 'Commercial revenue from FY28; ~₹350 cr of the order book is for it (Motilal Oswal)', 'Inside industrials: +35% in FY28E, +30% in FY29E'],
      ['Captive solar (35 MW AC, up to ₹170 cr)', 'Clearances obtained; right-of-way work pending', G.solar, 'Part of our +1.0pp (FY28E) and +0.5pp (FY29E) margin rise'],
      ['4,000T press for PV (Q1FY27) and 10,000T press (Q4FY26)', 'Operating', 'PV to 12-15% of revenue in 3-4 years', 'PV +60% / +35% / +25%'],
      ['Wind pinion shafts', 'Starting from Q2FY27', 'Order book in hand', 'Inside industrials'],
      ['Acquisitions in energy/aerospace', 'Being looked at', G.inorganic, 'Nothing'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; Motilal Oswal (15-Sep-2026)' } },
    { callout: `**So what:** the heavy line is a real option, not a slide: it is funded, half-built and backed by an order book. But it is also the reason we stop short of the street. Revenue from FY28 is management's date; foundations alone took 1.5 years; heavy-part qualification with global engine makers is slow; and the line adds ~₹${Math.round(650 * AS.depRateOnGrossBlock / 100)} cr a year of depreciation at our rate before it earns anything. Our industrials reach ~₹${n0(bld[2].industrial)} cr in FY29E, ~${(bld[2].industrial / (C.q1fy27.revenue * 0.16 * 4)).toFixed(1)}x the Q1FY27 run-rate, inside management's "double in three to four years", not the full order book.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a process edge in heavy crankshafts; customers still set prices',
  blocks: [
    { verdicts: D.moat, head: ['Source', 'Evidence', 'Verdict', 'So what'], title: 'Competitive advantage scorecard', source: 'GAM Research; investor presentations; Q4FY26 and Q1FY27 calls' },
    { callout: '**Verdict: a narrow but real moat in heavy machined crankshafts.** EBITDA margins of 27-31% for six years, through a flat FY25, are hard to explain without one; gross margins of ~60% against 40-50% at most forgers show the value added in machining. It is narrow because CVs and tractors are cyclical, raw material is a pass-through, and non-steel cost increases were only recovered in 2026 after three years. Returns (ROCE 18-26% on Screener) exceed the cost of capital, but have fallen as capacity ran ahead of demand.' },
  ],
};

module.exports = { markets, heavy, moat };

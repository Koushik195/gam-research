// Escorts Kubota report, part 3: tractors, construction equipment, Kubota and exports, competitive advantage.
const X = require('./ESCORTS.ctx');
const { C, D, AS, A26, A25, Q1, bld, n0, n1, real26, SQ, QL } = X;
const BL = AS.build;

const tractors = {
  id: 'tractors', nav: 'Tractors', kicker: 'Segment', title: 'Tractors: record volumes, a 12.6% segment margin, and share to win back',
  blocks: [
    { p: `Agri Machinery revenue was ₹${n0(A26.agriRev)} cr in FY26 (+15.8%) with an EBIT margin of ${A26.agriEbitPct}% (${A25.agriEbitPct}% in FY25) and a 46% return on segment capital. Tractor realisation was ~₹${n1(real26 / 1e5)} lakh; tractors above 40HP were 66% of volume. In Q1FY27 segment revenue rose 26.8% to ₹${n0(Q1.agriRev)} cr but the margin fell to ${Q1.agriEbitPct}% (12.6% a year earlier) on ~5% cost inflation, only partly offset by a 1-1.5% price increase in April. New products are working: Promaxx is 20-22% of Farmtrac sales, Digitrac 23-25% of Powertrac, and Shaurya (launched for the south in late Q4FY26) lifted southern share. Dealer stock was ~30 days in early August.` },
    { pair: [
      { type: 'column', title: 'Quarterly tractor volumes: 30.6K (Q1FY26) → 36.9K (Q1FY27)', unit: 'Tractors', x: QL, series: [{ name: 'Tractors', values: SQ.map(q => q.tractors), fmt: 'num' }], labels: 'all', source: 'Presentations; Q4FY25 and Q1-Q3FY26 derived from reported growth rates' },
      { type: 'column', title: 'Our tractor build: units +5%, +5%, +7%; realisation +3% a year', unit: 'Tractor revenue (₹ crore)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Tractor revenue', values: [BL.base.tractorRev, ...bld.map(r => r.tr)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Our tractor forecasts', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Tractors sold', n0(BL.base.units), ...bld.map(r => n0(r.units))],
      ['growth', '+15.7%', ...BL.unitGrowth.map(g => `+${g}%`)],
      ['Realisation (₹ lakh)', n1(real26 / 1e5), ...bld.map(r => n1(r.real / 1e5))],
      ['Tractor revenue (₹ cr)', n0(BL.base.tractorRev), ...bld.map(r => n0(r.tr))],
      ['Non-tractor agri (₹ cr)', n0(BL.base.nonTractorRev), ...bld.map(r => n0(r.nt))],
    ], source: 'GAM estimates; FY26 from the Q4FY26 presentation' } },
    { callout: `**Our view:** FY27E +5% needs Sep-Mar about 3% below last year after Apr-Aug +20.5%: the base is high (GST cut, record festive season) and the monsoon weak. We assume no further share loss and do not model a return to the 11.8% share of FY25.` },
  ],
};

const ce = {
  id: 'ce', nav: 'Construction equipment', kicker: 'Segment', title: 'Construction equipment: crane leader, thin margins, recovering volumes',
  blocks: [
    { p: `Construction Equipment revenue was ₹${n0(A26.ceRev)} cr in FY26 (−2.6%) on ${n0(A26.ce)} machines (−10.6%; the served industry fell 6.9% after the BS-V emission change), with an EBIT margin of ${A26.ceEbitPct}% (${A25.ceEbitPct}% in FY25). Escorts holds ${A26.pncShare}% of pick-and-carry cranes and ${A26.miniExShare}% of mini-excavators, but almost nothing in backhoe loaders and compactors. Q1FY27 revenue rose 39% to ₹${n0(Q1.ceRev)} cr on a weak base, but the margin was only ${Q1.ceEbitPct}%. Prices are up ~6% since January 2026; management expects the served industry to grow 12-15% in FY27 and new models from October.` },
    { exhibit: { type: 'table', title: 'Construction equipment (standalone)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Machines sold', n0(A25.ce), n0(A26.ce), '1,055', '1,877', n0(Q1.ce)],
      ['Revenue (₹ cr)', n0(A25.ceRev), n0(A26.ceRev), '301', '557', n0(Q1.ceRev)],
      ['EBIT margin', `${A25.ceEbitPct}%`, `${A26.ceEbitPct}%`, '5.8%', '12.7%', `${Q1.ceEbitPct}%`],
    ], source: 'Q4FY26 and Q1FY27 presentations (FY25 revenue derived from the reported growth)' } },
    { callout: '**So what:** construction equipment adds a second cycle but little profit (~₹130 cr of EBIT in FY26, ~10% of segment EBIT). We model revenue +14%, +10%, +10%.' },
  ],
};

const kubota = {
  id: 'kubota', nav: 'Kubota and exports', kicker: 'The Kubota option', title: 'Kubota and exports: real, but small and slow so far',
  blocks: [
    { p: `Kubota (FY26 turnover ~₹78,000 cr on an Indian-fiscal basis) owns 54.07% and has four board seats plus the Deputy MD. What it brings: Kubota-brand tractors and agri solutions sold in India, engines and parts, a global channel (~60% of Escorts' exports in FY26, 61% in Q1FY27), and the plan for a ~₹2,000 cr greenfield plant at YEIDA to make tractors and other products for India and export. What it costs: Escorts bought ₹883 cr of goods from Kubota in FY26 and paid ₹5.3 cr of royalty; shareholders approved up to ₹1,500 cr of FY27 transactions, including up to ₹20 cr of royalty. Exports were ${n0(A26.exports)} tractors in FY26 (+33.8%, 5% of volume) but fell 11.6% in Apr-Aug 2026 (compact <40HP exports −8% industry-wide; shipping disruption). Management expects flat FY27 exports and good growth in FY28 if North America opens; component exports (~₹160-170 cr) are to more than double in two years.` },
    { callout: '**Our view:** the Kubota relationship is a genuine long-term advantage, but so far it shows up mainly as product in India, not as export volume. We model exports inside total volumes and add nothing for a North America breakthrough; it is in the bull case.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat in north India, a gap almost everywhere else',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Brand and dealer network', 'Medium', D.moat.items[0][1]],
      ['Technology and parent', 'Medium-High', D.moat.items[1][1]],
      ['Scale and cost', 'Low', D.moat.items[3][1]],
      ['Niche leadership (cranes)', 'Medium', D.moat.items[2][1]],
      ['Returns on capital', 'High on operations, low overall', 'Agri segment ROCE 46% (FY26); group ROE ~11-12% before one-offs because of cash'],
    ], source: 'Company presentations and AR FY26; GAM Research' } },
    { callout: `**Honest verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { tractors, ce, kubota, moat };

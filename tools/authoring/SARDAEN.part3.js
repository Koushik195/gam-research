// Sarda Energy & Minerals report, part 3: the power segment, the metals segments, competitive advantage.
const X = require('./SARDAEN.ctx');
const { C, D, SA, QS, F, n0, n1, A26, segSep } = X;
const SL = C.business.sales, PR = C.business.production, HY = C.business.hydro.revenue;
const sa = fy => SA.find(a => a.fy === fy), yrsE = ['FY23', 'FY24', 'FY25', 'FY26'];
// Our arithmetic for the IPP's average realisation in FY26 (a gap: the company does not disclose it)
const ippRev26 = A26.powerGross - (A26.powerGross - A26.powerRev) - HY.FY26 - SL.FY26.captiveMu * 0.5; // less inter-segment, hydro, ~₹5/unit on captive external sales
const ippReal26 = ippRev26 * 10 / SL.FY26.ippMu;

const power = {
  id: 'power', nav: 'Power', kicker: 'Segment 1', title: `Power: ₹${n0(A26.powerEbitda)} cr of EBITDA in FY26 from one cheap plant, own coal and three hydro stations`,
  blocks: [
    { p: `The power segment's revenue was ₹${n0(A26.powerGross)} cr in FY26, of which ₹${n0(A26.powerGross - A26.powerRev)} cr was power sold to Sarda's own steel and alloy plants. Hydro brought ₹${n0(HY.FY26)} cr at an EBITDA margin of 70-80%. That leaves about ₹${n0(ippRev26)} cr from the Binjkot IPP on ${n0(SL.FY26.ippMu)} MU sold: roughly ₹${n1(ippReal26)} a unit (our arithmetic; the CFO says "five rupees plus"). Segment EBITDA was ₹${n0(A26.powerEbitda)} cr (${n1(A26.powerMargin)}% of segment revenue) against ₹${n0(sa('FY24').powerEbitda)} cr in FY24, before the plant was bought. The plant came with tax losses that keep cash tax near zero (₹18 cr of current tax in FY26 on ₹1,449 cr of pre-tax profit).` },
    { pair: [
      { type: 'column', title: 'Power segment revenue by quarter: peaks in Q1 (summer prices) and Q2 (hydro)', unit: 'Segment revenue incl. inter-segment (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Revenue', values: QS.map(q => q.powerGross), fmt: 'num' }], labels: 'all', source: 'Quarterly results filings. Q1FY27 includes ₹163 cr of one-time Sikkim arrears.' },
      { type: 'column', title: 'Power segment EBIT by quarter: ₹168 cr in weak quarters, ₹330-430 cr in strong ones', unit: 'Segment result (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBIT', values: QS.map(q => q.powerEbit), fmt: 'num' }], labels: 'all', source: 'Quarterly results filings. Q1FY27 includes ~₹140 cr of one-time items.' },
    ] },
    { exhibit: { type: 'table', title: 'What we know about how the power is sold', head: ['Item', 'Fact', 'Source'], wide: [1], rows: [
      ['Saleable capacity', '710 MW in all; 540 MW is the most the IPP can contract', 'Q1FY27 call'],
      ['Under PPA', '~380 MW in all, ~330 MW at the IPP, at ₹5-6 a unit: 200 MW medium-term (~₹5.25, five years) from FY27 and 100 MW for 25 years (₹5.50-5.80) from FY28', 'Q4FY26 and Q1FY27 calls; HDFC Securities (Apr-2026)'],
      ['FY26 sales mix', '"Most of that was merchant except for 100 MW"', 'CFO, Q4FY26 call'],
      ['Q1FY26 vs Q1FY27', '"Last year in the first quarter we had got much better prices... that is volatile"; Q1FY27 realisation "lower YoY"', 'Q4FY26 and Q1FY27 calls'],
      ['FY27 volume', 'IPP sales ~400 crore units (FY26: 375 crore); PLF 85.9% in Q1', 'Q4FY26 and Q1FY27 calls'],
      ['Fuel', 'Gare Palma IV/7 (1.8 MTPA) plus fuel supply agreements cover ~75% of coal needs', 'HDFC Securities (Apr-2026)'],
      ['Second 600 MW', 'Board approval in principle; clearances pending; cost not yet fixed; completion FY31', 'Q4FY26 and Q1FY27 calls'],
    ], source: 'As cited' } },
    { callout: `**Our numbers:** segment revenue ₹${n0(F.seg.power.driver[0])} cr in FY27E (with the arrears), ₹${n0(F.seg.power.driver[1])} cr in FY28E and ₹${n0(F.seg.power.driver[2])} cr in FY29E; EBITDA ₹${n0(F.seg.power.adjEbitda[0])} / ${n0(F.seg.power.adjEbitda[1])} / ${n0(F.seg.power.adjEbitda[2])} cr (51% / 49.5% / 49.5%). That is ${Math.round((F.seg.power.adjEbitda[1] / A26.powerEbitda - 1) * 100)}% above FY26 by FY28E: more units, fewer shutdowns, PPAs at ₹5-6, a full year of Rehar. We do not assume Q1FY26's merchant prices come back, and we do not assume they collapse. Each ₹0.10 a unit on ~4,000 MU is ~₹40 cr of EBITDA.` },
  ],
};

const metals = {
  id: 'metals', nav: 'Steel & ferro alloys', kicker: 'Segments 2 and 3', title: 'Steel and ferro alloys: integrated, low-cost and cyclical; one-third of EBITDA and falling since FY23',
  blocks: [
    { p: `Steel is a chain: own iron ore and bought ore → pellets (${n0(PR.FY26.pellet / 1000)} kt made in FY26, about half sold) → sponge iron (${n0(PR.FY26.sponge / 1000)} kt) → billets (${n0(PR.FY26.billet / 1000)} kt) → wire rod (${n0(PR.FY26.wireRod / 1000)} kt) and HB wire, run on captive power. Segment EBITDA was ₹${n0(sa('FY23').steelEbitda)} cr in FY23 and ₹${n0(A26.steelEbitda)} cr in FY26 (margin ${n1(sa('FY23').steelMargin)}% → ${n1(A26.steelMargin)}%) on record volumes: prices fell. Ferro alloys (manganese alloys, ${n0(SL.FY26.ferro / 1000)} kt sold in FY26) earned ₹${n0(A26.ferroEbitda)} cr (${n1(A26.ferroMargin)}%), up from ₹${n0(sa('FY24').ferroEbitda)} cr in FY24 as volumes rose and ore costs eased. In FY22, the boom year, the two segments earned ₹1,170 cr of EBIT between them; in FY26 ₹${n0(A26.steelEbit + A26.ferroEbit)} cr.` },
    { pair: [
      { type: 'line', title: 'Segment EBITDA margins: steel 30% → 19% since FY23; ferro alloys 13% → 18%', unit: 'Segment EBITDA ÷ segment revenue incl. inter-segment (%)', x: [...yrsE, ...F.years], series: [
        { name: 'Steel', values: [...yrsE.map(f => sa(f).steelMargin), ...AS('steel')], fmt: 'pct' },
        { name: 'Ferro alloys', values: [...yrsE.map(f => sa(f).ferroMargin), ...AS('ferro')], fmt: 'pct' }], labels: 'last', min: 0, max: 35, source: 'Annual reports FY24-FY26; GAM estimates' },
      { type: 'column', title: 'Steel and ferro-alloy EBIT by quarter: ₹80-220 cr', unit: 'Segment results (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Steel', values: QS.map(q => q.steelEbit), fmt: 'num' }, { name: 'Ferro alloys', values: QS.map(q => q.ferroEbit), fmt: 'num' }], labels: 'none', source: 'Quarterly results filings' },
    ] },
    { callout: `**Our numbers:** steel revenue +2% / +6% / +5% with EBITDA margins of 19% / 19.5% / 19.5% (the captive power unit is back from Aug-2026; Shahpur West coal from end-FY27); ferro alloys −2% / +4% / +3% at 19.5% / 18.5% / 18.5%. Together ₹${n0(segSep.steel + segSep.ferro)} cr of Sep-28E EBITDA. Mineral wool (₹90-110 cr of revenue expected in FY27, not yet profitable) and the pellet expansion to 2.0 MTPA (after FY29) are not material to these years.` },
  ],
};
function AS(k) { return X.AS.segments.find(s => s.key === k).marginPct; }

const SOWHAT = ['Protects the power margin when coal prices rise.', 'Explains the returns of FY25-26; the next 600 MW will not have it.', 'Stable cash; too small to change the picture.', 'Keeps the metals units profitable at the bottom of the cycle.', 'Earnings follow the exchange price for the uncontracted part.'];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: cheap assets and own fuel are real; neither sets the selling price',
  blocks: [
    { verdicts: D.moat.map(([a, v, e], i) => [a, v, e, SOWHAT[i]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Advantage scorecard', source: 'Company filings and calls as cited in the text; HDFC Securities (12-Apr-2026); GAM' },
    { callout: '**Honest verdict:** Sarda has a cost advantage, not a moat. Its returns since 2024 come from having bought a plant far below its assessed value (the valuers put the net assets ₹1,732 cr above the ₹1,784 cr price) and from mining its own coal. Both protect margins when prices fall; neither lets it raise prices, and the purchase cannot be repeated: the second 600 MW will be built at full cost.' },
  ],
};

module.exports = { power, metals, moat };

// Elecon Engineering report, part 3: the Gear division, the MHE division, moat. Division figures from the AR segment notes and the
// quarterly presentations (segments.json); forecasts from assumptions.json businessLines.
const X = require('./ELECON.ctx');
const { D, BL, n0, n1, SA, SQ, FY26, Q1 } = X;
const YR = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const line = k => [SA.find(a => a.fy === 'FY24')[k], SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const SRC = 'AR segment notes (FY24); Q4FY26 presentation (FY25-26); GAM estimates FY27-29E';
const yy = (a, p) => `${a >= p ? '+' : ''}${Math.round((a / p - 1) * 100)}%`;
const QG = SQ.filter(q => q.gearEbit != null), QM = SQ.filter(q => q.mheEbit != null);
const BR = FY26.benzlersRadicon;

const gears = {
  id: 'gears', nav: 'Gear division', kicker: 'Business 1', title: 'Gears: a record order book, a margin that fell six points',
  blocks: [
    { p: `Gear revenue grew from ₹905 cr in FY21 to ₹1,763 cr in FY25 (18% a year) at a segment EBIT margin that peaked at 25.6% in FY24 (AR segment notes). FY26 broke the run: revenue ₹${n0(SA.find(a => a.fy === 'FY26').gear)} cr (-3.6%) and EBIT margin 18.8% (24.4%). Management blamed US tariffs from Q2 (a 50% tariff on Indian exports into the US), the West Asia conflict in Q4 and customers rescheduling deliveries; EBIT also absorbed higher employee costs, depreciation on new machines and a weaker mix (Q4FY26 presentation and call). Q1FY27 revenue rose 16% to ₹${n0(Q1.gear[0])} cr, helped by ₹77 cr carried over from Q4, but EBIT margin was 17.9% as steel, bearing and tooling costs rose 5-10%. Overseas, the Benzlers-Radicon group earned EBITDA of GBP3.5 mn on GBP30.7 mn of revenue in FY26 (GBP5.3 mn in FY25), and its 2010-11 goodwill was written off (AR FY26).` },
    { p: `**Orders.** Gear intake was ₹${n0(Q1.intakeGear)} cr in Q1FY27 (+19%), 73% engineered products and ~27% one large power order; open orders reached ₹${n0(Q1.obGear)} cr (+47%). That is ~55% of our FY27E gear revenue (₹${n0(BL.FY27E.gear)} cr) and about ₹160 cr of it runs beyond FY27, which the CFO called a normal pattern. He blamed the weak conversion on timing: most of the Q1 orders arrived in late May and June, and many customers are state-owned companies whose budgets hold up dispatches. Management targets gear EBITDA "in the range of about 24%" and EBIT of 19-20% over the next year or so (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: `Gear revenue: ${g3('gear')} on our numbers`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Gear', values: line('gear'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Gear EBIT margin by quarter: 25% in Q4FY25, 18-19% since', unit: 'Segment EBIT ÷ revenue (%)', x: QG.map(q => q.q), series: [{ name: 'Gear', values: QG.map(q => Math.round(q.gearEbit / q.gear * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Quarterly presentations (Q2FY26 = FY26 less the other quarters)' },
    ] },
    { callout: `**Our view:** the order book is real and the domestic catalogue business reprices monthly, so revenue should recover; we take ${g3('gear')}. We are less sure the margin goes back to 24-25%: FY26-Q1FY27 show competition from rivals with cheaper inventory, a bigger depreciation bill, and an overseas arm (${BR ? 'Benzlers-Radicon' : 'overseas units'}) that earns a fraction of the Indian margin.` },
  ],
};

const mhe = {
  id: 'mhe', nav: 'MHE division', kicker: 'Business 2', title: 'Material handling: from loss-maker to a 25% EBIT margin by refusing turnkey work',
  blocks: [
    { p: `MHE lost ₹50 cr in FY21 on turnkey (EPC) contracts. The company stopped bidding for EPC, kept to equipment supply and aftermarket, and MHE broke even in FY22 and earned ₹33 cr, ₹68 cr and ₹132 cr of EBIT in FY23-25 (AR segment notes; Q4FY26 presentation). FY26 revenue was ₹${n0(FY26.segments ? SA.find(a => a.fy === 'FY26').mheAdj : 0)} cr without the ₹25 cr arbitration award (+38%), at a ~25% EBIT margin. Q1FY27 dipped (revenue ₹${n0(Q1.mhe[0])} cr, ${yy(Q1.mhe[0], Q1.mhePriorAdj[0])} on the adjusted base; EBIT margin 25.6%): two large power-sector orders waited for design clearances that come through the EPC contractor, and input and freight costs rose (Q1FY27 call). Intake was ₹${n0(Q1.intakeMhe)} cr (+38%), including a ₹21 cr port order abroad; open orders ₹${n0(Q1.obMhe)} cr (+19%); enquiries over ₹1,000 cr (Q4FY26 call). Management sees 22-24% EBITDA as sustainable.` },
    { pair: [
      { type: 'column', title: `MHE revenue: ${g3('mhe')} on our numbers (FY27E on the reported FY26 base)`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'MHE', values: line('mhe'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'MHE EBIT by quarter: lumpy, but no losses since FY22', unit: 'Segment EBIT (₹ crore)', x: QM.map(q => q.q), series: [{ name: 'MHE EBIT', values: QM.map(q => q.mheEbit), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations (Q1FY26 incl. the ₹25 cr arbitration award; Q3FY25 = FY25 less the other quarters)' },
    ] },
    { callout: '**So what:** MHE is the better story of the last five years and is guided to be 25-30% of revenue by FY30. It is also the riskier one: customised, tied to EPC contractors\' schedules, and more exposed to input costs than gears because it cannot reprice monthly. We assume +10% (ex-arbitration) in FY27E and +11-12% after, with no margin expansion.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and engineering in Indian gears; weaker overseas',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Q1FY27 presentation and call; Q4FY26 presentation; AR FY26' } },
    { callout: '**Verdict: a narrow moat.** In India Elecon has the range, the dealer network, the plant and the engineering record (naval gearboxes) that few can match, and FY23-25 returns (ROCE 25-31%) show it. But the gross-margin squeeze in Q1FY27, competition from rivals with cheaper stock, and an overseas arm that never earned its acquisition price say the advantage does not extend to pricing power in a downturn or outside India.' },
  ],
};

module.exports = { gears, mhe, moat };

// Force Motors report, part 3: the vehicle business, contract manufacturing (engines), moat scorecard.
const X = require('./FORCEMOT.ctx');
const { D, F, SQ, QL, A26, A25, bld, real25, real26, n0, n1 } = X;
const lakh = v => (v / 1e5).toFixed(1);

const vehicles = {
  id: 'vehicles', nav: 'Vehicles', kicker: 'Segment: vehicles', title: `Vehicles: ${n0(A26.units)} sold in FY26 (+17%), ~64% of revenue and the profit engine`,
  blocks: [
    { p: `Force sold ${n0(A25.units)} vehicles in FY25 and ${n0(A26.units)} in FY26 (domestic ${n0(A26.domestic)}, exports ${n0(A26.exports)}). Volumes were flat in FY25 (FY24: 32,991) and rose in FY26 mainly in H2, after the GST rationalisation: Q3FY26 +44% and Q4FY26 +9% YoY. Vehicle revenue (BRSR share × revenue) rose from ~₹${n0(A25.vehicleRev)} cr to ~₹${n0(A26.vehicleRev)} cr, so realisation per vehicle rose ~${Math.round((real26 / real25 - 1) * 100)}% to ~₹${lakh(real26)} lakh: Urbania, priced well above the Traveller, doubled its volumes, and the Traveller N-range and Urbania DX moved the range upmarket. FY27 started slowly (April -4%, May -15% on supply-chain and labour problems) and then accelerated: June +24%, July +37%, August +58%; Apr-Aug +17%.` },
    { pair: [
      { type: 'column', title: 'Quarterly vehicles, domestic vs exports', unit: 'Vehicles sold', x: QL, series: [{ name: 'Domestic', values: SQ.map(q => q.domestic), fmt: 'num' }, { name: 'Exports', values: SQ.map(q => q.exports), fmt: 'num' }], labels: 'none', source: 'Monthly business updates' },
      { type: 'line', title: 'Exports have shrunk to ~1-3% of units', unit: 'Exports, % of vehicles sold', x: QL, series: [{ name: 'Export share', values: SQ.map(q => Math.round(q.exports / q.units * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Monthly business updates' },
    ] },
    { exhibit: { type: 'table', title: 'Our vehicle build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Vehicles sold', n0(A25.units), n0(A26.units), ...bld.map(r => n0(r.units))],
      ['growth', '−3%', '+17%', ...X.AS.build.unitGrowth.map(g => `+${g}%`)],
      ['Realisation per vehicle (₹ lakh)', lakh(real25), lakh(real26), ...bld.map(r => lakh(r.real))],
      { hl: true, cells: ['Vehicle revenue (₹ cr)', n0(A25.vehicleRev), n0(A26.vehicleRev), ...bld.map(r => n0(r.veh))] },
    ], source: 'AR FY25-26 (MD&A volumes; BRSR shares); GAM estimates. FY27E: Apr-Aug 16,867 (+17%), Sep-Mar +12% on a GST-lifted base.' } },
    { callout: '**What we do not know:** Force does not split volumes by model, so we cannot see how much of FY26 was Urbania vs Traveller vs Trax/Gurkha, or how close Pithampur is to capacity. The MD spoke in Nov-2025 of exports reaching 20-30% of volume; export units actually fell in FY26 and Q1FY27, so we assume little from exports.' },
  ],
};

const engines = {
  id: 'engines', nav: 'Contract manufacturing', kicker: 'Segment: engines', title: 'Engines for Mercedes and BMW: a quarter of revenue, steady but shrinking in FY26',
  blocks: [
    { p: `Force builds engines and axles for every Mercedes-Benz car assembled in India (dedicated plant at Chakan, Pune, since 2016; the 200,000th engine rolled out in FY26) and engines and cooling modules for every BMW assembled in India (Chennai, since 2015; 100,000th engine in FY26). On the annual report's BRSR percentages, engines were 32.4% of turnover in FY25 (~₹${n0(A25.engineRev)} cr) and 24.8% in FY26 (~₹${n0(A26.engineRev)} cr), a fall of ~${Math.round((1 - A26.engineRev / A25.engineRev) * 100)}%. The company gives no reason; the percentages are of standalone turnover by product code, so some of the change may be classification, but the direction is clear. Margins are not disclosed; dedicated plants built to the customers' specifications usually earn steady, lower-risk returns.` },
    { exhibit: { type: 'table', title: 'Contract manufacturing at a glance', head: ['', 'Mercedes-Benz India', 'BMW India'], rows: [
      ['Plant', 'Chakan, Pune (2016)', 'Chennai (2015)'],
      ['What Force makes', 'Engines and axles for all Mercedes cars and SUVs made in India', 'Engines and cooling (CRFM) modules for all BMW cars and SUVs made in India'],
      ['Milestone in FY26', '200,000th engine', '100,000th engine'],
      ['Relationship', 'Over 50 years (AR FY26)', 'A decade'],
      ['Risk', 'Customer volumes, import vs local assembly, EV shift (no engine)', 'Same'],
    ], source: 'AR FY26 Board\'s Report; Q1FY27 investor presentation' } },
    { p: `We hold engine revenue flat in FY27E (₹${n0(bld[0].eng)} cr) and grow it 5% a year after that. The bigger long-term risk is electrification: an electric Mercedes or BMW needs no engine from Force. Force MTU (51%, with Rolls-Royce Power Systems) is a separate, small business making large engines and gensets (₹260 cr revenue, near break-even in FY26) with new railway and 500-1,010 kVA genset products.` },
  ],
};

const MT = D.moat;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real niche moat in vans; not much elsewhere',
  blocks: [
    { verdicts: MT, head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 investor presentation; GAM Research' },
    { callout: '**Honest verdict:** Force has a narrow but real moat in passenger vans: dominant share, an integrated driveline and a reputation with fleet buyers, schools and hospitals. It shows in pricing (realisation +10% in FY26) and margins. Outside vans the moat is thin: the engine contracts depend on two customers, exports are tiny and the Gurkha competes with much larger SUV makers. The moat is narrow in the literal sense: one platform family carries most of the profit.' },
  ],
};

module.exports = { vehicles, engines, moat };

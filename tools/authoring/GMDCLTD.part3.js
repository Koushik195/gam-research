// GMDC report, part 3: lignite (volumes, prices, cost per tonne), the new projects (coal, rare earths, power), moat.
const X = require('./GMDCLTD.ctx');
const { C, D, SG, F, AS, n0, n1, pc, pc1, bld } = X;
const Y = C.fy26, G = C.guidance, R = C.reserves, SA = SG.annual, Q = SG.quarterly, LP = C.listPrices, BL = AS.build, MO = D.moat;
const fyAll = [...SA.map(a => a.fy), ...F.years];

const lignite = {
  id: 'lignite', nav: 'Lignite: volume, price, cost', kicker: 'The core business', title: `Lignite: ${BL.ligniteMt.join(' / ')} MT at ₹${BL.ligniteReal.map(n0).join(' / ₹')} a tonne in FY27-29E`,
  blocks: [
    { h: 'Volume: limited by land, not demand' },
    { p: `GMDC produced 7-11 MT a year over the past decade (CARE) and less in the last four: ${SA.map(a => `${n1(a.qty)} MT in ${a.fy}`).join(', ')}. FY26 missed its ${Y.ligniteTargetMt} MT target (long monsoon, flooding at Tadkeshwar, the gas shortage that shut Morbi's kilns). The FY27 target is ${G.fy27DespatchMt} MT and Q1 delivered ${C.q1fy27.ligniteMt} MT (+22%), helped by Bhavnagar's ramp-up (a record 2.55 MT in FY26). The working mines hold ~${R.operatingMinesMt} MT of reserves and are ageing: ${R.note}. Six allotted blocks (~${R.newBlocksMt} MT) are meant to take output above 10 MT: Lakhpat-Punrajpur has its environmental clearance (3 MTPA of lignite) and is mining limestone first, with lignite expected in one to two years; Valia is at an advanced clearance stage; the rest are earlier. We model ${BL.ligniteMt.join(' / ')} MT: below target in FY27, as targets have been missed, and in line with CARE's "above 10 MT".` },
    { h: 'Price: a fortnightly reset against imported coal' },
    { p: `Lignite revenue net of cess was ~₹2,200 cr in FY26, ₹${n0(BL.base.ligniteReal)} a tonne (including tonnes sent to GMDC's own power plant), 9% lower than FY25 as imported coal was cheap for most of the year. In 2026 that reversed. GMDC's notices for one grade show ₹${LP.map(p => n0(p.price)).join(' → ₹')} between September 2025 and 17-Sep-2026; CARE puts the average rise at 50-60% since March and expects FY27 realisation up 30-40%. Q1FY27 lignite realisation was about ₹3,280 (+17% on FY26). If September prices held to March, FY27 would average ~₹3,930; we use ₹${n0(BL.ligniteReal[0])} (${pc((BL.ligniteReal[0] / BL.base.ligniteReal - 1) * 100)}), then ₹${n0(BL.ligniteReal[1])} and ₹${n0(BL.ligniteReal[2])} as the spike fades. That is not a forecast of coal prices; it is what happened after FY23, when GMDC's revenue per tonne fell 16% in FY24 and 18% in FY25.` },
    { pair: [
      { type: 'column', title: 'Lignite realisation: +34% in FY27E, then easing', unit: 'Lignite revenue net of cess ÷ tonnes (₹)', x: ['FY26', ...F.years], series: [{ name: 'Realisation', values: [BL.base.ligniteReal, ...BL.ligniteReal], fmt: 'num' }], labels: 'all', source: 'AR FY26 (approximate split); GAM estimates' },
      { type: 'column', title: 'Mining EBITDA per tonne: ~₹950 in Q1FY27; ₹1,150 / 1,010 / 940 in our forecasts', unit: 'Mining EBITDA before corporate cost ÷ lignite tonnes (₹)', x: ['Q1FY26', 'Q1FY27', ...F.years], series: [{ name: 'EBITDA/t', values: [958, 946, ...BL.miningEbitdaPerT], fmt: 'num' }], labels: 'all', source: 'Q1 figures: mining segment result plus estimated segment depreciation (GAM, from press summaries of the Q1FY27 results); GAM estimates' },
    ] },
    { h: 'Cost: diesel and royalty take their share' },
    { p: `Contractors remove the earth above the lignite (the overburden) and load the lignite; diesel is their main input (CARE). Overburden and loading cost ₹${n0(Y.costs.loadingAndOverburden)} cr in FY26 (${Math.round(Y.costs.loadingAndOverburden / Y.netRevenue * 100)}% of net revenue). In Q1FY27 that line rose 50% and royalty 46% on 22% more volume, so mining EBITDA per tonne was flat at ~₹950 although the price was ~₹480 a tonne higher. For the rest of FY27 we let about 40% of the further price rise reach EBITDA: ₹${n0(BL.miningEbitdaPerT[0])} a tonne for the year. This is the most uncertain number in the model; each ₹100 a tonne is ~₹93 cr of FY27E EBITDA (~10%).` },
    { callout: '**Our view:** the volume plan is credible in direction and late in practice; the price is a windfall that history says to fade; the cost base has just shown it follows the same energy prices. FY27 will be GMDC\'s second-best year. It is not a new level.' },
  ],
};

const projects = {
  id: 'projects', nav: 'Coal, rare earths, power', kicker: 'New businesses', title: 'New businesses: Odisha coal from FY28, power back on line, rare earths still on paper',
  blocks: [
    { exhibit: { type: 'table', title: 'What is in our numbers and what is not', head: ['Project', 'Facts known by 30-Sep-2026', 'In our forecasts'], wide: [1], rows: [
      ['Odisha coal', G.coal + ' Three blocks hold over 2 billion tonnes. About ₹3,500 cr of planned capex.', `${BL.coalMt[1]} / ${BL.coalMt[2]} MT in FY28-29E at an assumed ₹${n0(BL.coalPrice[1])} a tonne and ₹${BL.coalEbitdaPerT[1]} a tonne of EBITDA (₹${n0(bld[1].eCoal)} / ₹${n0(bld[2].eCoal)} cr). The sale price, contractor fee and revenue share are not disclosed`],
      ['Akrimota power (250 MW)', `${Y.power.note}. ${G.power}`, `Power revenue ₹${BL.powerRev.join(' / ₹')} cr (₹${n0(Y.segment.powerRevenue)} cr in FY26); segment EBITDA ₹${BL.powerEbitda.join(' / ₹')} cr`],
      ['Bauxite, silica sand, fluorspar', `Division revenue ~₹${Y.minerals.divisionRevenueApprox} cr in FY26; bauxite ₹${Y.minerals.bauxiteRevenue} cr (auction premium ~63%); silica sand despatch tripled to ${Y.minerals.silicaSandDespatchLakhT} lakh tonnes`, `₹${BL.mineralsRev.join(' / ₹')} cr of revenue, inside mining EBITDA`],
      ['Rare earths (Ambadungar)', G.rareEarth, '**Nothing.** Capex only as part of the phased plan'],
      ['Copper (Ambaji), limestone and cement, coal gasification', 'Exploration, MoUs (GNFC for coal-to-chemicals, Jul-2026) and studies; underground copper mining planned over four to five years', '**Nothing**'],
    ], source: 'CARE (28-Sep-2026); AR FY26; Nuvama (17-Nov-2025); GAM estimates' } },
    { p: 'Rare earths deserve a plain statement because they moved the share price. Ambadungar is one of India\'s few hard-rock rare-earth deposits, and the policy backing is real (a ₹1,500 cr critical-mineral recycling scheme in September 2025, a ₹7,280 cr rare-earth magnet scheme in November 2025). But by 30-Sep-2026 GMDC had a resource estimate, a technology transfer for a pilot, and exploratory MoUs with NMDC and IREL. It had not disclosed a mining lease, a feasibility study, a capex budget, a partner with separation experience or a start date. Mixed rare-earth carbonate of ~18,000 tonnes a year is a small, technically hard chemical business; nothing in GMDC\'s history shows it can run one. We value it at nil and say so; an investor who wants to pay for it should know that is what the gap between our target and the price is.' },
    { verdicts: [
      ['Resource base', 'Strong', MO.assets, 'Protects volume for decades if land is acquired.'],
      ['Cost position', 'Average', MO.cost, 'No margin protection when diesel rises.'],
      ['Pricing power', 'Weak', MO.pricing, 'Earnings swing with a price GMDC does not set.'],
      ['Government ownership', 'Mixed', MO.licence, 'Access to resources; less freedom on cash and tariffs.'],
      ['Overall', 'Narrow moat', MO.verdict, 'Worth a normal mining multiple, not a growth one.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; CARE; GAM Research' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a reserved resource next to its customers, and little else',
  blocks: [
    { p: `${MO.verdict} The honest test is returns: with ~₹2,800 cr of cash and an asset base written down over decades, GMDC earned an ROE of ${n1(F.roe[0])}% in our FY27E, its second-best year, and ~9% in FY28-29E, below a 12.5% cost of equity.` },
    { bullets: [
      `**What is durable:** ~${R.operatingMinesMt} MT of working reserves and ~${R.newBlocksMt} MT allotted, reserved for the state company; customers within trucking distance; advance payment (receivables of 10 days).`,
      '**What is not:** the price (set by imported coal), the cost (set by diesel and contractors), the timetable (set by land acquisition and clearances) and capital allocation (set with the state).',
      '**What is unproven:** coal mining in Odisha, rare-earth processing, underground copper. Each needs skills GMDC has not shown.',
    ] },
  ],
};

module.exports = { lignite, projects, moat };

// Godawari Power & Ispat report, part 3: the core chain (ore, pellets, steel, alloys), the two new businesses (BESS, CRM),
// and the competitive-advantage scorecard.
const X = require('./GPIL.ctx');
const { C, D, QS, F, n0, n1, A26, segSep } = X;
const B = C.business, PR = B.production, SL = B.sales, RZ = B.realisation, CALL = C.q1fy27.call, G = C.guidance;
const kt = v => n0(v / 1000);
const QL = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const core = {
  id: 'core', nav: 'Core: ore to steel', kicker: 'Segment 1', title: `The core: captive ore makes the pellets cheap; FY27 shows what happens without it. Core EBITDA ₹${n0(F.seg.core.adjEbitda[0])} cr (FY27E) → ₹${n0(F.seg.core.adjEbitda[1])} cr (FY28E)`,
  blocks: [
    { p: `The chain runs on ore. Ari Dongri produced ${kt(PR.FY26.ironOre)} kt in FY26 (${kt(PR.FY25.ironOre)} kt in FY25); after its consent rose to 6 MTPA in Feb-2026 it should yield ~4.5 MnT of usable concentrate a year from FY28 (management), enough for the whole 4.7 MTPA pellet plant. In Q1FY27 it produced only ${kt(PR.Q1FY27.ironOre)} kt because the land to dump overburden needed tree-cutting approval, so GPIL bought ore in the market. ${CALL.mining} ${CALL.pellets}` },
    { pair: [
      { type: 'column', title: 'Ore mined vs pellets made: in Q1FY27 the pellet plant outran the mine', unit: 'Thousand tonnes', x: QL, series: [{ name: 'Ore mined', values: QL.map(q => Math.round(PR[q].ironOre / 1000)), fmt: 'num' }, { name: 'Pellets produced', values: QL.map(q => Math.round(PR[q].pellet / 1000)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
      { type: 'line', title: 'Pellet price: ₹10,060/t (FY25), ₹9,724 (FY26), ₹10,340 (Q1FY27); July low ₹8,700', unit: '₹ per tonne, ex-plant', x: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Pellet', values: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'].map(p => RZ[p].pellet), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.12; Q1FY27 call' },
    ] },
    { exhibit: { type: 'table', title: 'The core\'s economics as management describes them', head: ['Item', 'Fact', 'Source'], wide: [1], rows: [
      ['Captive vs market ore', 'Landed captive ore ~₹3,000-3,300/t vs ~₹5,500/t market (indicative)', 'Q1FY27 presentation p.28'],
      ['Mining cost', '₹3,000-3,500/t now (highest in ten years on low volume); target below ₹2,700/t from FY28', 'Q1FY27 call'],
      ['Sensitivities', '₹100/t on ore cost = ₹45-50 cr of EBITDA; ₹100/t on pellet price = ~₹40 cr', 'Q1FY27 call'],
      ['Grade premium', '65% Fe pellets earn ₹1,000-1,500/t more than market pellets; lost in Q4FY26 when 63% grade had to be made', 'Q1FY27 presentation p.28; Q4FY26 call'],
      ['Gas', 'New 2 MTPA line runs on natural gas; price +40-45% (PNGRB guidelines) made it unviable on bought ore', 'Q1FY27 call'],
      ['Selling ore', 'Allowed to sell 50% as a captive miner but with 150-250% extra royalty: "no plans"', 'Q1FY27 call'],
      ['Boria Tibu', '0.3-0.5 MnT of low-grade ore (~40% yield); 0.7 MTPA from FY28; 4 MTPA with a beneficiation plant around FY31', 'Q4FY26 and Q1FY27 calls'],
      ['FY27 guidance (May)', `Usable ore ${G.fy27Volumes.usableOre} MnT, pellets ${G.fy27Volumes.pellet} MnT, sponge ${G.fy27Volumes.sponge}, billets ${G.fy27Volumes.billet}, rolled ${G.fy27Volumes.rolled} MnT; pellets to be cut`, 'Q1FY27 presentation p.16; Q1 call'],
    ], source: 'As cited' } },
    { exhibit: { type: 'table', title: 'Downstream: volumes and prices (kt sold; ₹/t)', head: ['Product', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'Price Q1FY27'], rows: [['sponge', 'Sponge iron'], ['billet', 'Billets'], ['msRounds', 'MS rounds'], ['hbWire', 'HB wire'], ['ferro', 'Ferro alloys'], ['galv', 'Galvanised products'], ['rolledStruct', 'Rolled structurals']].map(([k, n]) => [n, ...QL.map(q => n1(SL[q][k] / 1000)), n0(RZ.Q1FY27[k])]), source: 'Q1FY27 presentation p.11-12' } },
    { callout: `**Our core forecast:** revenue ₹{{F.seg.core.revenue.0|num}} / {{F.seg.core.revenue.1|num}} / {{F.seg.core.revenue.2|num}} cr and margin 20% / 24% / 24% in FY27-29E. FY27 carries a weak Q2 (one pellet line shut, ~500 kt of pellets) and two quarters of bought ore; FY28 is fully captive with pellets at ~₹9,500/t. The FY28 margin is below Q4FY26 (27%) because we do not assume Q1's ₹10,340/t pellet price lasts.` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'BESS & CRM', kicker: 'Segments 2 and 3', title: `Two new businesses from FY28: battery storage and cold-rolled steel, ₹${n0(segSep.bess + segSep.crm)} cr of our Sep-28E EBITDA`,
  blocks: [
    { p: `**Battery energy storage (BESS).** Godawari New Energy, a wholly owned subsidiary, is building a 20 GWh-a-year line in the AURIC industrial area near Sambhajinagar, Maharashtra (112 acres) for ₹1,425 cr (₹1,625 cr including working-capital margin; Phase II of another 20 GWh is not committed). It will assemble containers from LFP cells bought from EVE Power (China) on index-linked prices, with assembly equipment from Lead Intelligent and domestic power-conversion and EMS suppliers. ₹501 cr was spent by Jun-2026; machines arrive from December and the first container is due in Q1FY28. ${G.bess}` },
    { p: `**Cold-rolling mill (CRM) complex.** 0.7 MTPA of pickling, galvalume/ZAM coating, galvanising and colour coating, to be built on 35 acres near Sambhajinagar after the integrated steel plant in Chhattisgarh was put in abeyance. ₹1,100 cr (₹550 cr of debt sanctioned), ₹85 cr spent by Jun-2026, construction from Oct-2026, commissioning Dec-2027. ${G.crm}` },
    { exhibit: { type: 'table', title: 'Our assumptions vs management', head: ['', 'Management', 'GAM FY28E', 'GAM FY29E'], wide: [1], rows: [
      ['BESS volume', '5-6 GWh in FY28 ("very conservative"), 12-14 GWh in FY29', '4 GWh', '10 GWh'],
      ['BESS price', '~₹80-85 lakh per MWh (May-2026)', '₹75 lakh', '₹70 lakh'],
      ['BESS revenue / EBITDA (₹ cr)', 'Vision 2030 total revenue ₹24,000 cr', `${n0(F.seg.bess.revenue[1])} / ${n0(F.seg.bess.adjEbitda[1])}`, `${n0(F.seg.bess.revenue[2])} / ${n0(F.seg.bess.adjEbitda[2])}`],
      ['BESS margin', '7-8% planned; 12-13% at May-2026 prices', '7%', '7%'],
      ['CRM revenue / EBITDA (₹ cr)', '7-10% margin; 10-11% with incentives; Dec-2027 start', `${n0(F.seg.crm.revenue[1])} / ${n0(F.seg.crm.adjEbitda[1])}`, `${n0(F.seg.crm.revenue[2])} / ${n0(F.seg.crm.adjEbitda[2])}`],
    ], source: 'Q4FY26 call (20-May-2026); Q1FY27 presentation p.20-23 and call (10-Aug-2026); GAM estimates' } },
    { callout: '**Why we are below guidance:** neither business has a customer yet. BESS assembly needs no ore, no mine and none of GPIL\'s existing skills; many Indian companies announced the same plants in 2025-26, and container prices fall when cell prices do. The CRM buys its hot-rolled coil from the very mills it will compete with. Both are reasonable uses of cash, but they earn thin margins on a lot of revenue: at 7% EBITDA, ₹7,000 cr of BESS sales adds ₹490 cr of EBITDA, about 30% of the core\'s.' },
  ],
};

const SOWHAT = ['The main source of value; it is why GPIL earned 20%+ margins through the FY23-FY26 price fall.', '₹1,000-1,500/t on ~1.9 MnT of pellets sold is ₹190-280 cr a year (our arithmetic); needs the mine at full rate.', 'Lowers cost; peers have it too.', 'Profit follows the pellet cycle.', 'Revenue without a margin advantage; value depends on execution.'];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: captive ore is a real cost moat; it does not set the selling price, and the new businesses have none yet',
  blocks: [
    { verdicts: D.moat.map(([a, v, e], i) => [a, v, e, SOWHAT[i]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Advantage scorecard', source: 'Company filings and calls as cited; GAM Research' },
    { callout: '**Verdict:** a narrow, real moat in the core (own ore with decades of reserves next to the plant), no pricing power, and no moat yet in BESS or the CRM. That argues for a multiple near the stock\'s own history, not for a premium.' },
  ],
};

module.exports = { core, newbiz, moat };

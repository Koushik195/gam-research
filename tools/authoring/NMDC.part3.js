// NMDC report, part 3: volumes and evacuation, prices and levies, pellets/coal/diversification, moat.
const X = require('./NMDC.ctx');
const { C, D, SG, AS, F, A, b, bld, n0, n1, pc } = X;
const G = C.guidance, Q = SG.quarterly, SA = SG.annual, BL = AS.build;

const volumes = {
  id: 'volumes', nav: 'Volumes & evacuation', kicker: 'Iron ore: volume', title: 'Volume: production is running ahead of what NMDC can sell and move',
  blocks: [
    { p: `Management guides 60 MT of production in FY27 (58.5 MT at NMDC: +1 MT each at Deposit 14 and 14 NMZ, +1.3 MT at Kumaraswamy, +2 MT at Deposit 5; ~1.5 MT at NCL's Deposits 4 and 13) and 100 MT by FY30 (Kirandul 21 → 30 MT, Bacheli 18-19 → 35 MT, Karnataka ~17 MT, Deposit 4 at 7 MT and Deposit 13 at 10-20 MT). Mining is not the limit; moving the ore is. Until the second track of the Kirandul-Kottavalasa line is finished (last section by Dec-2026), Bailadila can dispatch ~28-30 MT a year by rail; management says ~40 MT after, and 50-60 MT once the railway doubles beyond Jagdalpur. The 15 MTPA slurry pipeline to Nagarnar, commissioned in late Sep-2026, adds a second route. Consent to operate is 55.4 MT (applied for ~58.8 MT) against 64.8 MT of environmental clearance.` },
    { p: `The gap shows in 2026: production rose 26% in Q1FY27 to ${n1(C.q1fy27.productionMt)} MT and 26% in Apr-Aug to 23.23 MT, but sales rose only 2% (Q1 ${n1(C.q1fy27.salesMt)} MT, Apr-Aug 18.72 MT). Stock built up (a ₹1,094 cr inventory credit in Q1), and Karnataka sales fell to ${n1(C.q1fy27.kiomSalesLt / 10)} MT at Kumaraswamy in Q1 from ${n1(C.q1fy27.kiomSalesPrevLt / 10)} MT. We assume sales of ${BL.qty.join(' / ')} MT in FY27-29E: FY27E needs Sep-Mar sales ~11% above last year, helped by the rail doubling and the stockpile; the street has 53.5-55.8 MT.` },
    { pair: [
      { type: 'column', title: 'Production jumped in Q4FY26-Q1FY27; sales lagged in Q1', unit: 'Million tonnes', x: Q.map(q => q.q), series: [{ name: 'Production', values: Q.map(q => q.prodMt), fmt: 'n1' }, { name: 'Sales', values: Q.map(q => q.qty), fmt: 'n1' }], labels: 'none', source: 'Company decks (Q4FY26, Q1FY27)' },
      { type: 'column', title: `Our sales path: ${n1(SA[SA.length - 1].qty)} MT in FY26 to ${BL.qty[2]} MT in FY29E`, unit: 'Iron ore sold (million tonnes)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'Sales', values: [...SA.map(a => a.qty), ...BL.qty], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates (NCL tonnes excluded)' },
    ] },
    { callout: `**Our view:** we believe the capacity is real and the 100 MT plan is directionally right, but volume plans slip when evacuation or approvals lag (Deposit 13 still awaits clearances; Deposit 5 did ~10 MT against 12 MT in FY26), and the 2026 data say the binding constraint is still logistics and sales, not mining. We give it 64 MT by FY29E, well short of the ~85-90 MT a straight line to 100 MT by FY30 would need.` },
  ],
};

const pricing = {
  id: 'pricing', nav: 'Prices & levies', kicker: 'Iron ore: price', title: 'Price: NMDC sets it, but the market and the state decide what it keeps',
  blocks: [
    { p: `NMDC's realisation was ₹${n0(SA[0].realisation)} a tonne in the FY22 boom, ₹${n0(SA[1].realisation)} in FY23 after the export duty, and ₹${n0(SA[3].realisation)} / ₹${n0(SA[4].realisation)} in FY25 / FY26. In Q1FY27 it rose to ₹${n0(C.q1fy27.realisation)} (lump ₹${n0(C.q1fy27.lump)}, fines ₹${n0(C.q1fy27.fines)}) after increases in April and June. Then list prices fell twice: Baila lump from ₹5,700 (June) to ₹5,450 (July) and ₹5,250 (August), fines from ₹4,850 to ₹4,700 and ₹4,500; in September lump went back to ₹5,400 and fines stayed at ₹4,500. Q2-Q4 list prices are ~3% below Q1's, so we take ₹${n0(BL.realisation[0])} for FY27E and keep it flat in FY28E (+1% in FY29E). The CMD expected "range-bound" prices on 1-Jun-2026; Nuvama thinks domestic prices have bottomed.` },
    { exhibit: { type: 'table', title: 'Price, levies and EBITDA per tonne', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Realisation (₹/t)', n0(SA[2].realisation), n0(SA[3].realisation), n0(SA[4].realisation), n0(C.q1fy27.realisation), ...BL.realisation.map(n0)],
      ['Royalty, additional amount and levies (₹/t)', '–', n0(SA[3].leviesPerT), n0(SA[4].leviesPerT), n0((C.q1fy27.royaltyAndLevies + C.q1fy27.additionalAmount) / C.q1fy27.salesMt * 10), '–', '–', '–'],
      { hl: true, cells: ['**EBITDA per tonne of ore sold (₹)**', n0(SA[2].ebitdaPerT), n0(SA[3].ebitdaPerT), n0(SA[4].ebitdaPerT), n0(Q[Q.length - 1].ebitdaPerT), ...BL.ebitdaPerT.map(v => `**${n0(v)}**`)] },
    ], source: 'AR FY26; JM Financial (1-Jun-2026) for FY25-26 levies per tonne; Q1FY27 deck (Q1 levies ÷ tonnes sold; royalty is paid on dispatch from the mine, so Q1 is inflated by the stock build); Screener EBITDA; GAM estimates' } },
    { p: 'Levies are the reason a price rise only half-reaches profit. Royalty is 15% of the Indian Bureau of Mines\' average sale price for the state and grade, NMDC pays an additional 150% of royalty on its extended leases, and DMF (30% of royalty) and NMET (2%) sit on top: roughly 45% of the price, set from published averages a month or two later. Mining costs are a small and falling share (management: ~₹800 a tonne at Bailadila). Our EBITDA per tonne of ₹1,975-2,000 is close to FY25-26 (~₹1,840) plus the higher FY27 price, and below Q1FY27\'s ₹2,104.' },
    { callout: '**Karnataka tax, settled for now:** a Karnataka bill (Dec-2024) would have taxed mineral rights from 2015 and mineral land from 2005; NMDC put its exposure at ₹15,786 cr (₹18 a share) in its Jun-2026 filing. The MMDR Amendment Act 2026 (assent 17-Aug-2026) bars such state taxes and makes unpaid retrospective levies invalid. A court challenge by the state is possible; we provide nothing and treat it as a tail risk.' },
  ],
};

const other = {
  id: 'other', nav: 'Pellets, coal & new minerals', kicker: 'Beyond ore', title: 'Pellets, coal and new minerals: small today, a big share of the capex',
  blocks: [
    { exhibit: { type: 'table', title: 'The other businesses', head: ['Business', 'Status on 30-Sep-2026', 'In our numbers (FY27E / FY28E / FY29E)'], wide: [1, 2], rows: [
      ['Pellets', `2.87 MT sold in FY26 (₹2,860 cr; segment result ~₹168 cr with wind and other) via job work at KIOCL (3-3.3 MT planned for FY27; DR-grade trials at 66.5% Fe). 2 MTPA Nagarnar plant fed by the slurry pipeline commissioned in late Sep-2026`, `${BL.pelletMt.join(' / ')} MT at ₹${n0(BL.pelletPrice[0])}/t; EBITDA ₹${BL.pelletEbitdaPerT[0]}/t`],
      ['Coal', 'Tokisud (thermal, 2.3 MT peak) opened; coal expected from Q2FY27 (0.75-1 MT in FY27). Rohne (coking, 8 MT peak) to open late Q3FY27, no FY27 output. Management: ₹500-600 cr of revenue per MT, 30-40% EBITDA, "₹5,000-8,000 cr" of coal sales within three years', `${BL.coalMt.join(' / ')} MT at ₹${n0(BL.coalPrice[0])}/t; EBITDA ₹${n0(BL.coalEbitdaPerT[0])}/t`],
      ['NCL (Deposits 4 and 13, NMDC 51%)', 'Deposit 4 opened in Mar-2026 (commercial mining guided from Jul-2026; 1 MT FY27, 7 MT peak); Deposit 13 awaiting clearances (0.5 MT FY27)', 'Left out (accounting not confirmed); upside'],
      ['Gold (Legacy Iron Ore, Australia)', '₹517 cr revenue in FY26 at about breakeven; production curtailed in FY27 to explore; carrying value ₹443 cr vs ₹295 cr market value', '₹100 cr a year of other revenue, nil EBITDA'],
      ['Critical minerals and rare earths', 'New subsidiary; MoU with GMDC for a Gujarat rare-earth deposit; ₹2,000-3,000 cr of overseas acquisitions targeted in FY27', 'Not valued; capex excluded'],
      ['Vizag land and blending yard', '~1,100 acres at Vizag on lease (right-of-use asset of ₹1,532 cr added in FY25); ₹3,000 cr branded-ore blending yard sanctioned (2-2.5 years)', 'Inside capex; no premium assumed'],
    ], source: 'AR FY26; Q4FY26 call (1-Jun-2026); Q1FY27 filing; PSU Watch 28-Sep-2026' } },
    { pair: [
      { type: 'stacked', title: 'Revenue mix FY26 vs FY29E: ore still ~85%', unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'Iron ore', values: [SA[4].oreRev, ...bld.map(r => Math.round(r.ore))], fmt: 'num' }, { name: 'Pellets', values: [SA[4].pelletRev, ...bld.map(r => Math.round(r.pel))], fmt: 'num' }, { name: 'Coal', values: [0, ...bld.map(r => Math.round(r.coal))], fmt: 'num' }, { name: 'HR coil, gold, other', values: [SA[4].hrcRev + SA[4].goldRev + SA[4].otherRev, ...bld.map(r => Math.round(r.oth))], fmt: 'num', color: '#7a8a99' }], labels: 'none', source: 'AR FY26; GAM estimates' },
      { type: 'stacked', title: 'EBITDA by line, FY29E: ore ~93%', unit: '₹ crore', x: F.years, series: [{ name: 'Iron ore', values: bld.map(r => Math.round(r.eOre)), fmt: 'num' }, { name: 'Pellets', values: bld.map(r => Math.round(r.ePel)), fmt: 'num' }, { name: 'Coal', values: bld.map(r => Math.round(r.eCoal)), fmt: 'num' }], labels: 'none', source: 'GAM estimates' },
    ] },
    { callout: '**Our view:** pellets and coal are sensible extensions of what NMDC knows (open-cast mining, rail logistics, steel customers), and coal auction prices are attractive. The overseas mineral and rare-earth push is different: management itself says the profitability "cannot be predicted". It is where we would worry about the cash going.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a scarce ore body, but a price-taker with the state as partner',
  blocks: [
    { verdicts: [
      ['Resource quality and scale', 'Strong', D.moat.assets, 'Hard to replicate; customers need its low-phosphorus ore to blend.'],
      ['Cost position', 'Moderate', D.moat.cost, 'Cheap to mine, expensive to own: levies are a state-set cost every miner pays.'],
      ['Pricing power', 'Weak', D.moat.pricing, 'Price follows steel and Odisha supply; cut twice in Jul-Aug 2026.'],
      ['Logistics', 'Improving', 'Single rail line out of Bailadila until Dec-2026 doubling; slurry pipeline from late Sep-2026; Vizag access for coastal sales', 'The real constraint, now being relieved.'],
      ['Competition', 'Rising', D.moat.threats, 'Captive mining by its biggest customers caps the long-run share.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; Q4FY26 call; SteelOrbis/BigMint; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict} The returns (ROE ~23% in FY26) come from old, depreciated mines and long leases, and will be tested as NMDC spends ₹40,000-50,000 cr on growth.` },
  ],
};

module.exports = { volumes, pricing, other, moat };

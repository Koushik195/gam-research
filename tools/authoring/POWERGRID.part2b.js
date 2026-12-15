// POWERGRID report, part 2b: how it earns (the regulated tariff and why it steps down after 12 years; TBCB returns;
// regulated equity; the Q1FY27 bridge) and growth (capex and capitalisation against guidance, work in hand, TBCB wins,
// the bid pipeline).
const X = require('./POWERGRID.ctx');
const { n0, n1, rup, CX, OB, TB, RE, Q1, OO, C26 } = X;
// Illustrative tariff on Rs100 of regulated (RTM) capital cost, GAM calculation on CERC 2024-29 rules: 70:30 debt:equity;
// 15.5% post-tax RoE grossed up at 25.17%; depreciation ~5.28% a year for 12 years, the rest (to 90%) over the remaining
// 23 years of a 35-year life; loans repaid from depreciation at 7%; O&M ~1.5 rising ~3.5% a year.
const roe = 30 * 15.5 / (1 - 0.2517) / 100, dep1 = 5.28, dep13 = (90 - 5.28 * 12) / 23, int1 = 70 * 0.07 - 5.28 * 0.07 / 2, om1 = 1.5, om13 = 1.5 * Math.pow(1.035, 12);
const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const capG = CX.guidance;

const regulated = {
  id: 'model', nav: 'How it earns', kicker: 'Business model', title: 'How it earns: a regulated return that halves on each asset after 12 years, and bid tariffs that earn less at first',
  blocks: [
    { p: `On a regulated line the tariff pays four things: a return on the equity (30% of cost) at 15.5% after tax for assets commissioned before Apr-2024 (15% base for later ones), grossed up for tax; depreciation at ~5.3% a year for the first 12 years, which repays the 70% of cost borrowed; interest on the loan still outstanding; and normative operating costs. Once the loan is repaid, depreciation drops to ~1% a year and interest to nothing, so the tariff on a given asset roughly halves while the return on equity carries on. That is why Power Grid's revenue shrinks unless it adds new assets: the FY12-FY15 build-out is now crossing 12 years. In Q1FY27 the company put the effect at ~₹${Q1.bridge.ageingAssets} cr of the quarter's revenue against Q1FY26.` },
    { pair: [
      { type: 'stacked', title: 'Annual tariff on ₹100 of regulated assets: ~₹18 in year 1, ~₹10 in year 13', unit: '₹ per ₹100 of capital cost (illustrative)', x: ['Year 1', 'Year 13'], series: [
        { name: 'Return on equity (grossed up)', values: [roe, roe].map(n1).map(Number) }, { name: 'Depreciation', values: [dep1, dep13].map(n1).map(Number) },
        { name: 'Interest', values: [int1, 0].map(n1).map(Number) }, { name: 'Operating costs', values: [om1, om13].map(n1).map(Number) }], labels: 'all', source: 'GAM calculation on CERC Tariff Regulations 2024-29 (70:30 debt:equity, 15.5% RoE, tax 25.17%, 7% debt); illustrative, not company data' },
      { type: 'stacked', title: `Regulated + TBCB equity: ₹${n0(RE.total.FY24)} bn (FY24) to ₹${n0(RE.total.FY29E)} bn (FY29E), TBCB from ${Math.round(RE.tbcb.FY24 / RE.total.FY24 * 100)}% to ${Math.round(RE.tbcb.FY29E / RE.total.FY29E * 100)}%`, unit: '₹ billion', x: yrs, series: [
        { name: 'Regulated (RTM)', values: yrs.map(y => RE.rtm[y]) }, { name: 'TBCB', values: yrs.map(y => RE.tbcb[y]) }], labels: 'none', source: 'Prabhudas Lilladher, 8-Aug-2026 (company discloses standalone regulated equity only)' },
    ] },
    { p: `**Bid projects (TBCB)** earn a fixed tariff for 35 years. The tariff does not step down, but it was set in an auction, so the return on equity is whatever the winner bid: brokers estimate low-to-mid teens, below the regulated 15-15.5%, and back-ended because the new projects are booked as finance leases (interest income on a receivable that is high early and falls; no depreciation). Equity in operating TBCB projects doubled to ₹${n0(TB.equity.operational.FY26)} cr in FY26 (₹${n0(TB.equity.operational.Jun26)} cr at Jun-26) with ₹${n0(TB.equity.underConstruction.Jun26)} cr more under construction. Power Grid lends most of the project cost to its own TBCB subsidiaries, so the standalone company earns interest from them (₹${n0(X.STD.interestFromSubs.FY26)} cr in FY26, ₹${n0(X.STD.interestFromSubs.Q1FY27)} cr in Q1FY27) that disappears on consolidation.` },
    { exhibit: { type: 'table', title: 'Q1FY27: why profit was flat (₹ crore; company and broker explanations)', head: ['Item', 'Q1FY26', 'Q1FY27', 'Comment'], wide: [3], rows: [
      ['Consolidated PAT', n0(Q1.patQ1FY26), n0(Q1.pat), 'Down 1% YoY'],
      ['Interest on differential (provisional vs final) tariff', n0(OO.Q1FY26.diffTariffInterest), n0(OO.Q1FY27.diffTariffInterest), `~₹${Q1.bridge.lowerDiffTariffInterest} cr lower: timing of CERC orders (₹${n0(OO.FY26.diffTariffInterest)} cr in FY26)`],
      ['Income for previous periods (tariff true-ups)', n0(OO.Q1FY26.priorPeriod), n0(OO.Q1FY27.priorPeriod), `₹${n0(OO.FY26.priorPeriod)} cr in FY26, ₹${n0(OO.FY25.priorPeriod)} cr in FY25`],
      ['Tariff step-down on assets past 12 years', '', `−${Q1.bridge.ageingAssets} (revenue)`, 'Recurring as more of the FY12-FY15 network ages'],
      ['New assets (FY26-Q1FY27 capitalisation)', '', `+${Q1.bridge.newAssetRevenue} (revenue)`, `+₹${Q1.bridge.newAssetPat} cr of PAT; ~₹${Q1.bridge.pendingDeemedCodRevenue} cr more awaits CERC deemed-commissioning orders`],
      ['KSK Mahanadi write-back in the base', n0(Q1.bridge.kskWriteBackInBase), '', 'One-off in Q1FY26'],
    ], source: 'Q1FY27 presentation and webinar (7-Aug-2026); MOSL and ICICI Direct notes (7-Aug-2026); GAM Research' } },
    { callout: '**Our read:** the "temporary" Rs560 cr is half timing (differential-tariff interest swings with CERC orders) and half structural (the step-down on ageing assets keeps coming). New capitalisation has to outrun the step-down before profit grows: in Q1FY27 it only just did.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth pipeline', kicker: 'Growth', title: `Growth: capex tripled to ₹${n0(CX.capex.FY26)} cr and capitalisation to ₹${n0(CX.capitalisation.FY26)} cr in FY26; ₹${(OB.Jun26.total / 1e5).toFixed(2)} lakh cr of work in hand`,
  blocks: [
    { p: `Management guided ₹${n0(capG[0].capexInitial)} cr of capex for FY26, raised it to ₹32,000 cr and then ₹35,000 cr, and delivered ₹${n0(capG[0].capexActual)} cr; capitalisation came in at ₹${n0(capG[0].capActual)} cr against ₹${n0(capG[0].capInitial)} cr guided. For FY27 the guide is ₹${n0(capG[1].capexInitial)} cr of capex and ₹${n0(capG[1].capInitial)} cr of capitalisation (Q1: ₹${n0(capG[1].q1Capex)} cr and ₹${n0(capG[1].q1Cap)} cr), and for FY28 ₹${capG[2].capexInitial} cr and ₹${n0(capG[2].capInitial)} cr. Work in hand was ₹${n0(OB.Jun26.total)} cr at Jun-2026 (₹${n0(OB.Jun26.tbcb)} cr TBCB, ₹${n0(OB.Jun26.rtm)} cr regulated), excluding the ₹${n0(OB.excludedJun26.pangKaithalHvdc)} cr Pang-Kaithal HVDC (awaiting government approval) and ₹${n0(OB.excludedJun26.offshore)} cr of offshore wind evacuation. The bid pipeline was ₹${n0(OB.pipeline.Jul26.total)} cr at 31-Jul-2026 (₹${n0(OB.pipeline.Jul26.underBidding)} cr under bidding, incl. the ₹${n0(OB.majorBids.barmerHvdc)} cr Barmer HVDC whose bids were under evaluation).` },
    { pair: [
      { type: 'column', title: `Capex and capitalisation: FY26 beat both guides; FY27E at guidance`, unit: '₹ crore (consolidated)', x: ['FY24', 'FY25', 'FY26', 'FY27 guide', 'FY28 guide'], series: [
        { name: 'Capex', values: [CX.capex.FY24, CX.capex.FY25, CX.capex.FY26, capG[1].capexInitial, 45000], fmt: 'num' }, { name: 'Capitalisation', values: [CX.capitalisation.FY24, CX.capitalisation.FY25, CX.capitalisation.FY26, capG[1].capInitial, capG[2].capInitial], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; Q4FY26 call (FY28 capex "₹40,000-45,000 cr"); capitalisation includes finance-lease assets. FY24 capitalisation read from the chart.' },
      { type: 'hbar', title: `FY26 TBCB wins: ${TB.FY26.won} projects, ₹${n0(TB.FY26.wins.reduce((s, w) => s + w[1], 0))} cr of annual tariff`, unit: 'Annual tariff (₹ crore)', x: TB.FY26.wins.map(w => w[0]), series: [{ name: 'Annual tariff', values: TB.FY26.wins.map(w => w[1]), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'The pipeline at 31-Jul-2026 (₹ crore)', head: ['Bucket', 'Value', 'Detail'], wide: [2], rows: [
      ['Inter-state (ISTS) projects under bidding', n0(OB.pipeline.Jul26.ists), `${OB.pipeline.Jul26.istsProjects} projects, incl. Barmer HVDC ₹${n0(OB.majorBids.barmerHvdc)} cr, Jam Khambhaliya ₹${n0(OB.majorBids.jamKhambhaliya)} cr, Lakadia ₹${n0(OB.majorBids.lakadia)} cr`],
      ['Intra-state (InSTS) projects under bidding', n0(OB.pipeline.Jul26.insts), `${OB.pipeline.Jul26.instsProjects} projects, incl. Satara pumped storage ₹${n0(OB.majorBids.sataraPsp)} cr`],
      ['To be floated', n0(OB.pipeline.Jul26.toBeFloated), 'Announced, not yet tendered'],
      { hl: true, cells: ['**Total**', `**${n0(OB.pipeline.Jul26.total)}**`, `₹${n0(OB.pipeline.May26)} cr in May-2026`] },
      ['FY27 wins to July', `>${n0(TB.FY27toJul.annualTariffCr)} (annual tariff)`, `${TB.FY27toJul.won} of ${TB.FY27toJul.bid} bids; ${TB.FY27toJul.note}`],
    ].map(r => (Array.isArray(r) ? r.map(rup) : r)), source: 'Q1FY27 presentation and webinar; company bid updates' } },
    { callout: `**What it means for earnings:** at ~₹30,000-45,000 cr of capitalisation a year (guidance and PL), regulated plus TBCB equity grows ~7-9% a year, and profit should follow from FY28 once the new assets earn a full year. We build revenue growth of ${X.AS.revenueGrowth.join(' / ')}% for FY27-29E. The risk is timing: right-of-way and equipment delays have pushed commissioning before, and schedules for new lines have been lengthened to 26-30 months (from as little as 18) to reflect that.` },
  ],
};

module.exports = { regulated, growth };

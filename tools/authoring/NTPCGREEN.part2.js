// NTPC Green report, part 2: what it does, history and corporate actions, the industry.
const X = require('./NTPCGREEN.ctx');
const { C, D, SG, SA, n0, n1, pxOn, P, Q1 } = X;
const B = C.business, CP = B.capacity, yr = f => SA.find(a => a.fy === f), G26 = yr('FY26'), G25 = yr('FY25');
const pctOf = (a, b) => Math.round(a / b * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'NTPC\'s renewable arm: 10.7 GW of solar and wind (7.4 GW consolidated), all on 25-year fixed tariffs, and 16 GW under construction',
  blocks: [
    { p: `NTPC Green Energy (NGEL) builds, owns and runs solar and wind farms and sells the power under 25-year contracts. At 30-Jun-2026 the group ran ${n0(CP['Jun-26'].group)} MW: ${n0(CP['Jun-26'].solar)} MW of solar (${pctOf(CP['Jun-26'].solar, CP['Jun-26'].group)}%) and ${n0(CP['Jun-26'].wind)} MW of wind, plus over 2.1 GWh of batteries. That count includes, at 100%, the ${n0(CP['Jun-26'].ayana)} MW of Ayana Renewable Power, which NGEL owns half of through ONGC NTPC Green (ONGPL), a 50:50 JV with ONGC that is equity-accounted. The consolidated fleet (NGEL's own plants plus its subsidiary NTPC Renewable Energy, NREL) was ~${n0(CP['Jun-26'].consolidated)} MW. NTPC owns 89.01%; NGEL listed on 27-Nov-2024 after a ₹10,000 cr IPO at ₹108.` },
    { exhibit: { type: 'table', title: 'The fleet: who owns what, and what it ran at', head: ['', 'Mar-25 (MW)', 'Mar-26 (MW)', 'Jun-26 (MW)', 'Q1FY26 CUF', 'Q1FY27 CUF'], rows: [
      ['Solar (group)', n0(CP['Mar-25'].solar), n0(CP['Mar-26'].solar), n0(CP['Jun-26'].solar), `${Q1.cufSolar + 1}%`, `${Q1.cufSolar}%`],
      ['Wind (group)', n0(CP['Mar-25'].wind), n0(CP['Mar-26'].wind), n0(CP['Jun-26'].wind), '33%', `${Q1.cufWind}%`],
      { hl: true, cells: ['**Group incl. JVs at 100%**', `**${n0(CP['Mar-25'].group)}**`, `**${n0(CP['Mar-26'].group)}**`, `**${n0(CP['Jun-26'].group)}**`, '**26%**', `**${Q1.cufGroup}%**`] },
      ['of which NGEL standalone (16 plants, 2014-2025)', '2,901', n0(CP['Mar-26'].ngel), '2,901', '', ''],
      ['of which NREL (100% subsidiary)', 'n.d.', n0(CP['Mar-26'].nrel), '~4,460', '', ''],
      ['of which ONGPL / Ayana (50% JV, equity-accounted)', 'n.d.', n0(CP['Mar-26'].ongpl), n0(CP['Jun-26'].ayana), '', ''],
      { hl: true, cells: ['**Consolidated (NGEL + NREL)**', '', `**${n0(CP['Mar-26'].consolidated)}**`, `**~${n0(CP['Jun-26'].consolidated)}**`, '', ''] },
    ], source: 'AR FY26 §5.1-5.2 (project lists, commercial capacity); Q1FY27 results; NTPC Q1FY27 operational feedback. FY26 group CUF 22.48% (FY25 24.07%). Mar-25 split not disclosed on the same basis (part-commissioned projects).' } },
    { h: 'How a renewable plant earns money' },
    { p: 'A solar or wind plant has no fuel cost. Once built, it earns its contracted tariff on every unit it generates, and operating costs (maintenance, land lease, insurance, staff) are ~12-14% of NGEL\'s revenue. So the economics are set the day the contract is signed and the money is spent: **capex per MW** (~₹4-5 cr for solar, ~₹7-8 cr for wind), **CUF** (how much sun or wind the site gets, and how much the grid accepts), **tariff** (₹2.5-2.7/kWh in recent plain-solar auctions) and the **cost of debt** that funds ~80% of the cost. NGEL\'s edge is the cost of debt: AAA, unsecured rupee loans at 6.24-8.25% and 7.01% ten-year bonds.' },
    { exhibit: { type: 'table', title: 'Who buys the power and at what price', head: ['', 'What we know', 'Source'], wide: [1], rows: [
      ['Contract type', 'All capacity under 25-year fixed-tariff PPAs/PSAs; no merchant capacity disclosed', 'CRISIL 2-Jun-2026'],
      ['Counterparties', 'Central intermediaries (SECI, NTPC/NVVN) and 6+ state discoms and CPSEs; C&I/captive MoUs (data centres, SCCL) not yet in revenue', 'CRISIL; AR FY26'],
      ['Concentration', `Four largest customers: ₹2,004 cr, ${pctOf(2003.76, 2858.42)}% of FY26 revenue (FY25 ₹1,437 cr, ${pctOf(1437.14, 2209.64)}%)`, 'AR FY26 note 49'],
      ['Collections', '100% of FY26 dues realised; letters of credit as payment security; receivable days ~91 (mostly unbilled)', 'AR FY26 §5.3; CRISIL'],
      ['Tariff, older fleet', `NGEL standalone: energy sales ₹${n0(G26.standaloneEnergySales)} cr on ${n1(G26.standaloneMu / 1000)} BU = ₹${G26.standaloneRevPerKwh}/kWh (2014-2023 plants incl. Anantapur, Rajgarh, Bhadla, Mandsaur)`, 'AR FY26'],
      ['Tariff, new capacity', 'Plain solar ₹2.5-2.7/kWh (SECI/NTPC auctions); NREL won 500 MW of SECI assured peak power at ₹6/kWh (needs storage)', 'Auction results; press'],
      { hl: true, cells: ['**Our consolidated blend**', `**₹${X.CB.revPerKwh.map(v => v.toFixed(2)).join(' / ')} per kWh in FY27-29E** (Q1FY27 estimate ~₹2.66)`, 'GAM estimate (project tariffs not disclosed)'] },
    ], source: 'As cited. The counterparty split by capacity and project tariffs are not disclosed (data gap; India Ratings\' Jun-2026 note could not be read).' } },
    { p: `**Subsidiaries and JVs.** NGEL works through six subsidiaries and four 50:50 JVs (AR FY26, AOC-1): NREL (100%, since 28-Feb-2023; the material subsidiary, ₹921 cr of FY26 turnover, 8,338 MW solar and 4,904 MW wind under construction), Green Valley Renewable Energy (51% with DVC, 310 MW building), NTPC Rajasthan Green Energy (74% with RRVUNL, a 1.5 GW park awaiting offtake), NTPC UP Green Energy (51% with UPRVUNL), NTPC-MAHAPREIT Green Energy (74%, up to 10 GW plan) and Chhattisgarh NTPC Green Energy (74% with CSPGCL, incorporated 5-Dec-2025). JVs: ONGPL with ONGC (owner of Ayana since 27-Mar-2025), Indian Oil NTPC Green Energy (with IOCL, 1,671 MW building), MAHAGENCO NTPC Green Energy and AP NGEL Harit Amrit (green hydrogen hub at Pudimadaka). The JVs' profit reaches NGEL only as its share of profit (₹${n0(C.fy26.jvShare)} cr in FY26, ₹${n0(C.ops.q1fy27.jvShare)} cr in Q1FY27).` },
    { callout: `**So what:** this is a long-dated, fully contracted annuity with a AAA parent, which is as safe as Indian renewables get. Two things make it less attractive than it looks: new capacity earns plain-solar tariffs of ₹2.5-2.7 (the older fleet earns ₹${G26.standaloneRevPerKwh}), and it is being added with 80% debt, so the blend of returns falls as the fleet grows. Concentration is high (four buyers, ${pctOf(2003.76, 2858.42)}% of revenue), but they are central agencies and state discoms backed by letters of credit.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From NTPC\'s renewable division to a listed company in two years; the IPO money was spent within ten months',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['7-Oct-2020', 'NTPC Renewable Energy (NREL) incorporated by NTPC', 'Later the main growth vehicle (4,264 MW at Mar-26)'],
      ['8-Jul-2022', 'Business Transfer Agreement: NTPC\'s operating solar and wind plants move into NGEL', '~2.9 GW standalone fleet (2014-2023 plants); FY23 a part year (revenue ₹170 cr)'],
      ['FY23-FY24', 'NREL transferred under NGEL (28-Feb-2023); NTPC puts in equity; INGEL JV with IOCL (2-Jun-2023); GVREL with DVC (14-Dec-2023)', 'NTPC equity ₹5,083 cr (FY23) and ₹1,000 cr (FY24); borrowings ₹6,137 cr → ₹13,856 cr'],
      ['19-27 Nov-2024', 'IPO: ₹10,000 cr fresh issue at ₹108 (92.63 cr shares); NTPC keeps 89.01%; listed 27-Nov-2024', `Shares 842.63 cr; ₹7,500 cr to repay NREL loans, ₹2,446 cr general purposes; first weekly close ₹124.84, high ₹144.13 (13-Dec-2024)`],
      ['Nov-2024 to Feb-2025', 'JVs with ONGC (ONGPL, 18-Nov-2024), MAHAGENCO (25-Nov-2024), NREDCAP (6-Feb-2025); subsidiaries with UPRVUNL and RRVUNL (Jan-2025)', 'State-level land and offtake partners for the 60 GW plan'],
      ['27-Mar-2025', 'ONGPL buys 100% of Ayana Renewable Power', 'NGEL invests ₹3,152.55 cr; Ayana 2,911 MW at Mar-26 (equity-accounted)'],
      ['FY26', 'Record build: 4,174 MW added (2,760 MW declared commercial on 25-31 Mar-2026); Schedule A CPSE (28-Oct-2025); 7.01% NCDs ₹1,500 cr (Nov-2025)', 'IPO money fully used by Sep-2025; cash ₹3,517 cr → ₹618 cr; borrowings ₹19,441 cr → ₹31,716 cr'],
      ['Mar-2026', 'HDFC Securities initiates at Buy (17-Mar-2026); PIB: NGEL crosses 10 GW (31-Mar-2026)', 'Weekly low ₹86.30 (1-Feb-2026) before a rally to ~₹112 in Apr-2026'],
      ['May-Jul 2026', 'FY27 borrowing of up to ₹5,000 cr approved; CRISIL AAA reaffirmed (2-Jun-2026); Q1FY27 PAT +38% (22-Jul-2026)', `Stock ₹${n1(pxOn('2026-07-17'))} (17-Jul-2026) → ₹${n1(pxOn('2026-07-24'))} (24-Jul-2026); ₹93.37 on 30-Sep-2026`],
    ], source: 'AR FY26 (AOC-1, notes 7 and 60, Directors\' report); Screener.in prices (weekly closes); company and press sources in company.json and deep.json' } },
    { callout: '**What history says about risk:** NGEL has never missed a contract payment or had a bad operating year, but it has missed its own capacity guidance every year, and its share price has fallen from a ₹144 weekly high a fortnight after listing to ₹93. The IPO priced in delivery that has not come yet.' },
  ],
};

const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'India wants 500 GW of clean capacity by 2030; panels are cheap, the grid, storage and signed PPAs are the bottleneck',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.auctions}` },
    { p: `${D.industry.risks} The industry has changed in three ways since 2023: (1) plain-solar tariffs have settled at ~₹2.5-2.7/kWh, so returns come from cost of capital and execution, not price; (2) buyers want power around the clock, so hybrids, batteries and peak-power contracts pay more; (3) transmission lags generation in Rajasthan and Gujarat, so curtailment and late commissioning have become real costs.` },
    { p: `**Competition.** ${D.competition} Listed pure-play peers are recent: Adani Green (19.3 GW at Mar-26) has the scale lead, ACME Solar listed in Nov-2024 like NGEL. At the 30-Sep-2026 close NGEL traded at ~${n1(P.NTPCGREEN.evEbitda)}x trailing EV/EBITDA, Adani Green at ~${n1(P.ADANIGREEN.evEbitda)}x and ACME Solar at ~${n1(P.ACMESOLAR.evEbitda)}x (Screener): NGEL is the most expensive on today's earnings because most of its capacity started earning only in FY27.` },
    { callout: '**So what:** demand for NGEL\'s product is not the question; India will buy all the clean power it can connect. The questions are the grid (firm connectivity for 57% of FY27 capacity), contracts (66% of FY29 capacity tied) and capital (₹1.3 lakh cr of planned capex in three years). NGEL is better placed than private peers on capital, and no better placed on the grid.' },
  ],
};

module.exports = { business, history, industry };

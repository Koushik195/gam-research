// NHPC report, part 2b: how it earns (the CERC tariff, why new plants cost twice as much per unit, provisional 80% booking,
// regulated equity, the Q1FY27 bridge) and growth (projects under construction, costs and delays, capex against target).
const X = require('./NHPC.ctx');
const { n0, n1, n2, rup, RE, CX, CAP, PR, Q1, qq, proj } = X;
const SUB = proj('Subansiri Lower'), PB2 = proj('Parbati-II'), subAfc = 5700, subTariff = subAfc * 10 / SUB.designEnergyMu; // Rs/kWh, GAM estimate
const q0 = qq('Q1FY26'), q1 = qq('Q1FY27'), apY = ['FY27', 'FY28', 'FY29', 'FY30', 'FY31'];
const BUILD = PR.filter(p => p.spentCr && p.costLatestCr);
const SCHED = { 'Subansiri Lower': '4 of 8 units running (Dec-2025 to May-2026); the rest "one by one till March 2027"', 'Rangit-IV': 'Nov-2026 (96% built)', 'Pakal Dul': 'Q4FY27 (80% built, Mar-26)', Kiru: 'Q4FY27 (82%)', Kwar: 'Mar-2028 (33%)', Ratle: 'Nov-2028 (29%)', 'Teesta-VI': 'Sep-2029 (72%)', Dibang: 'Feb-2032 (17%)' };
const OURS = { 'Subansiri Lower': 'Last unit Jun-2027 (one quarter late); 80% of claimed tariff until CERC rules, then 90-95%', 'Rangit-IV': 'Nov-2026', 'Pakal Dul': 'Q1FY28 (one quarter late)', Kiru: 'Q1FY28 (one quarter late)', Kwar: 'H1FY29', Ratle: 'FY29-30; little in our years', 'Teesta-VI': 'FY30 (outside our years)', Dibang: 'FY32 (outside our years)' };

const regulated = {
  id: 'model', nav: 'How it earns', kicker: 'Business model', title: 'How it earns: a guaranteed return on equity, once CERC approves the cost; new plants cost about twice as much per unit as the old ones',
  blocks: [
    { p: `The tariff is built from the plant's approved capital cost, so a plant that cost more earns more, as long as CERC accepts the cost. That is the key risk for the new plants. NHPC's old stations, built cheaply decades ago and largely depreciated, sell at an average ₹3.98/kWh (FY26). Parbati-II, approved in 2002 and finished in 2025 at ₹${n0(PB2.costLatestCr)} cr, got an interim tariff of ₹6.88/kWh. Subansiri Lower's cost of ₹${n0(SUB.costLatestCr)} cr points to ~₹${n1(subTariff)}/kWh on its design energy (our estimate). States must buy at these prices under their agreements, but the higher the tariff, the harder CERC looks at the cost and the readier states are to dispute it.` },
    { p: `**Until CERC rules, NHPC books only part of the tariff.** For Parbati-II it bills 75% of the claimed tariff and books 80%; for Subansiri it books 80% of the expected fixed charge. On the Q4FY26 call management put the FY26 under-recovery at ~₹450 cr (Parbati-II ~₹300 cr, Subansiri ~₹150 cr). Parbati-II also generated only 1,642 MU against a design energy of 3,125 MU after a cloudburst in Jun-2025, and lost ₹150 cr in FY26. CERC's final Parbati-II order, expected by end-Jun-2026, was still pending at 30-Sep-2026. We assume Subansiri stays at 80% for FY27 and moves to 90-95% from FY28 (allowing for some disallowance of its 4.8x cost overrun).` },
    { pair: [
      { type: 'hbar', title: `Tariff per unit: ₹3.98/kWh for the old plants, ₹6.88 for Parbati-II, ~₹${n1(subTariff)} for Subansiri`, unit: '₹ per kWh', x: ['NHPC standalone average (FY26)', 'Parbati-II (CERC interim, Feb-2026)', 'Subansiri Lower (GAM estimate)'], series: [{ name: '₹/kWh', values: [3.98, 6.88, Math.round(subTariff * 100) / 100], fmt: 'n2' }], labels: 'all', source: `AR FY26; CERC interim order (5-Feb-2026); GAM estimate: annual fixed charge ~₹${n0(subAfc)} cr on ₹${n0(SUB.costLatestCr)} cr ÷ ${n0(SUB.designEnergyMu)} MU design energy` },
      { type: 'column', title: `Extra profit the company expects as projects commission: ₹${n0(RE.addedPat.FY28)} cr in FY28`, unit: '₹ crore of PAT added in the year (company)', x: apY, series: [{ name: 'Added PAT', values: apY.map(y => RE.addedPat[y]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p16 (counted in the year of full commissioning; FY27 shows nil because Subansiri completes in Mar-2027)' },
    ] },
    { exhibit: { type: 'table', title: 'Q1FY27: revenue up 18%, profit up 3% (₹ crore)', head: ['Item', 'Q1FY26', 'Q1FY27', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(q0.revenueCr), n0(q1.revenueCr), `+${Math.round((q1.revenueCr / q0.revenueCr - 1) * 100)}%: Subansiri (1,316 MU, the group's largest station in the quarter), Parbati-II; generation ${n0(q1.generationMu)} MU vs ${n0(q0.generationMu)} MU`],
      ['EBITDA', n0(q0.ebitdaCr), n0(q1.ebitdaCr), 'New plants earn ~85-90% EBITDA margins (our estimate): their tariff is mostly return, interest and depreciation'],
      ['Finance cost', '261', n0(Q1.finance), 'Interest on Parbati-II, Subansiri and Karnisar now expensed, not capitalised'],
      ['Depreciation', '436', n0(Q1.da), 'Same plants now depreciated'],
      ['Regulatory deferral income (in other income)', '184', n0(Q1.rra), 'Kishanganga depreciation moderation and Subansiri items, recoverable later'],
      ['Profit before tax', n0(q0.pbtCr), n0(q1.pbtCr), `+${Math.round((q1.pbtCr / q0.pbtCr - 1) * 100)}%`],
      { hl: true, cells: ['**Profit to owners**', `**${n0(q0.patCr)}**`, `**${n0(q1.patCr)}**`, `**+${Math.round((q1.patCr / q0.patCr - 1) * 100)}%; tax ${n1(Q1.tax / Q1.pbt * 100)}% of PBT (new regime)**`] },
    ], source: 'Q1FY27 presentation (4-Aug-2026); Screener.in. No Q1FY27 call transcript was found.' } },
    { callout: '**Our read:** the business model is safe; the timing is not. New plants add revenue at once, but interest and depreciation arrive with them while the tariff is only 80% booked. Profit catches up when CERC issues final orders and the plants run a full year: that is FY28, not FY27.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth pipeline', kicker: 'Growth', title: `Growth: ${n0(CAP.underConstructionMw.total)} MW under construction (₹${(CAP.underConstructionMw.costCr / 1e5).toFixed(2)} lakh cr of hydro), half of it due by FY28; capex ₹${n0(CX.FY26)} cr in FY26`,
  blocks: [
    { p: `At Jun-2026 NHPC had ${n0(CAP.underConstructionMw.hydro)} MW of hydro under construction with an anticipated cost of ₹${n0(CAP.underConstructionMw.costCr)} cr, of which ₹${n0(CAP.underConstructionMw.spentCr)} cr was spent, plus ${n0(CAP.underConstructionMw.solar)} MW of solar. The near-term wave is Subansiri's last four units (1,000 MW), Rangit-IV, Pakal Dul and Kiru (together ~2,750 MW); the company plans ${n0(CAP.plan.FY27)} MW installed by FY27 and ${n0(CAP.plan.FY29)} MW by FY29. Behind it sit Ratle, Teesta-VI, Uri-I Stage-II, Dulhasti Stage-II and Dibang (2,880 MW, India's largest, due Feb-2032), and in approval or design ${n0(CAP.underClearanceMw)} MW more, including Kamala (approved Apr-2026), Etalin and ~18 GW of pumped storage. Capex rose from ₹${n0(CX.FY22)} cr (FY22) to ₹${n0(CX.FY26)} cr (FY26) and is targeted at ₹${n0(CX.FY27target)} cr for FY27. On the Q4FY26 call management said it aims to start five hydro projects and one pumped-storage plant in FY27.` },
    { pair: [
      { type: 'hbar', title: 'Hydro under construction: cost and spend to Jun-2026', unit: '₹ crore', x: BUILD.map(p => `${p.name} (${n0(p.mw)} MW)`), series: [{ name: 'Anticipated cost', values: BUILD.map(p => p.costLatestCr), fmt: 'num' }, { name: 'Spent', values: BUILD.map(p => p.spentCr), fmt: 'num' }], labels: 'none', source: 'Q1FY27 presentation p20' },
      { type: 'column', title: `Installed capacity plan: ${n0(CAP.installedMw.total)} MW today, ${n0(CAP.plan.FY30)} MW by FY30`, unit: 'MW (hydro + renewables, company plan)', x: ['Jun-26', 'FY27', 'FY28', 'FY29', 'FY30'], series: [{ name: 'Installed MW', values: [CAP.installedMw.total, CAP.plan.FY27, CAP.plan.FY28, CAP.plan.FY29, CAP.plan.FY30], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (company plan)' },
    ] },
    { exhibit: { type: 'table', title: 'Projects under construction and our timing', head: ['Project', 'MW', 'Owner', 'Cost (₹ cr)', 'Company schedule', 'In our model'], wide: [4], rows: [
      ...PR.filter(p => OURS[p.name]).map(p => [p.name, n0(p.mw), p.owner, n0(p.costLatestCr), SCHED[p.name], OURS[p.name]]),
    ].map(r => r.map(rup)), source: 'Q1FY27 presentation; Q4FY26 call; GAM Research' } },
    { callout: `**What it means for earnings:** the projects due by FY28 carry ~₹${n0(Math.round((SUB.costLatestCr + proj('Pakal Dul').costLatestCr + proj('Kiru').costLatestCr + proj('Rangit-IV').costLatestCr) / 1000) * 1000)} cr of cost and should lift revenue ${X.AS.revenueGrowth.join(' / ')}% in FY27-29E in our model. We shift Pakal Dul, Kiru and Subansiri's last unit one quarter later than guided, because every large NHPC project so far has slipped; a further one-year slip on Pakal Dul and Kiru alone would defer ~₹0.5 of FY28E EPS (NHPC's 58% of a ~16% return on ~₹5,400 cr of equity).` },
  ],
};

module.exports = { regulated, growth };

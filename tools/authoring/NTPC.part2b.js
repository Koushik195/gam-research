// NTPC report, part 2b: how the regulated model earns (regulated equity, ROE, incentives), the capacity pipeline against
// the plan, and operations (PLF, availability, captive coal, receivables).
const X = require('./NTPC.ctx');
const { n0, n1, pc1, CAP, OPS, RE, STD, K, C, SA, SQ, AS, F, A, b } = X;
const rs = RE.standalone, rc = RE.consolidated, pl = CAP.plan, tg = CAP.targets;
const avgRe26 = (rs.FY25 + rs.FY26) / 2, roeIncome = avgRe26 * 0.155, divIn = STD.dividendFromSubsJvs.FY26;
const resid = STD.adjPat.FY26 - roeIncome - divIn - STD.incentive.FY26 - STD.lpsSurcharge.FY26;
const capPath = [CAP.groupMar26 - CAP.fy26Added.net, CAP.groupMar26, CAP.groupMar26 + pl.FY27.total, CAP.groupMar26 + pl.FY27.total + pl.FY28.total, CAP.groupMar26 + pl.FY27.total + pl.FY28.total + pl.FY29.total];
const reGr = (rc.FY26 / rc.FY23) ** (1 / 3) * 100 - 100, rsGr = (rs.FY26 / rs.FY23) ** (1 / 3) * 100 - 100;

const regulated = {
  id: 'regulated', nav: 'How it earns', kicker: 'Business model', title: 'How NTPC earns: 15.5% after tax on the equity it puts into plants, paid whether or not the plant runs, as long as it is available',
  blocks: [
    { p: 'Most of NTPC\'s profit is set by a formula. For each regulated plant, CERC allows a **fixed charge** that covers depreciation, interest on loans, operating and maintenance cost, interest on working capital and a **15.5% post-tax return on equity**, where equity is capped at 30% of the approved project cost ("regulated equity"). States pay the full fixed charge if the plant is available at least 85% of the time, whether or not they call for power. Fuel is passed through as an **energy charge** on the units actually supplied. So profit grows with regulated equity (new plants commissioned), not with power prices or volumes.' },
    { p: `The extras: **incentives** for generating above the normative level (₹${n0(STD.incentive.FY26)} cr in FY26, ₹${n0(STD.incentive.FY25)} cr in FY25), **disincentives** where availability falls short (₹${n0(-STD.disincentive.FY26)} cr), **late-payment surcharge** from slow-paying states (₹${n0(STD.lpsSurcharge.FY26)} cr), and **rebates** NTPC gives for prompt payment (₹${n0(-STD.rebate.FY26)} cr). Efficiency gains (fuel use, financing below the normative rate, tax) also stay with NTPC; under-recoveries (plants with low availability, disallowed cost) come out of it. Management puts the net at about 12-13% on regulated equity before the extras.` },
    { pair: [
      { type: 'column', title: `Regulated equity: consolidated +${n1(reGr)}% a year since FY23, standalone +${n1(rsGr)}%`, unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Standalone', values: [rs.FY23, rs.FY24, rs.FY25, rs.FY26, rs.Jun26] }, { name: 'Consolidated (incl. JVs\' share)', values: [rc.FY23, rc.FY24, rc.FY25, rc.FY26, rc.Jun26] }], labels: 'extremes', source: 'Q4FY24, Q4FY26 and Q1FY27 snapshots and calls' },
      { type: 'waterfall', title: `FY26 standalone adjusted PAT ₹${n0(STD.adjPat.FY26)} cr: the 15.5% return is ~${Math.round(roeIncome / STD.adjPat.FY26 * 100)}% of it`, unit: '₹ crore (GAM arithmetic)', x: ['15.5% on avg regulated equity', 'Dividends from subs and JVs', 'Incentives', 'Late-payment surcharge', 'Other income, efficiencies, net', 'Adjusted PAT'], series: [{ name: '₹ cr', values: [Math.round(roeIncome), divIn, STD.incentive.FY26, STD.lpsSurcharge.FY26, Math.round(resid), STD.adjPat.FY26] }], fmt: 'num', totalFmt: 'num', source: 'Company; GAM Research. The last step is a residual.' },
    ] },
    { callout: `**What this means for the stock:** NTPC is close to a bond with a growth option. The bond part is ~₹${n0(rs.FY26)} cr of standalone regulated equity earning ~15.5% plus extras; the growth part is how fast new capacity turns into regulated equity. Standalone regulated equity grew ${n1(rsGr)}% a year in FY23-26, which is why EPS before one-offs grew only 5-7% in FY25-26 even in a strong power market. The risk is regulatory, not commercial: CERC sets the next tariff period (2029-34), and a cut in the 15.5% would hit the whole fleet.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Capacity pipeline', kicker: 'Growth', title: `Capacity: ${n0(CAP.groupJun26)} MW today, a plan to add ~10 GW a year; renewables are the part that keeps slipping`,
  blocks: [
    { p: `FY26 was NTPC's best year for additions: ${n0(CAP.fy26Added.total)} MW commissioned (${n0(CAP.fy26Added.net)} MW net of the retired Tanda-1), including ${n0(CAP.fy26Added.ngelRe)} MW of NGEL renewables and the 1,350 MW Sinnar plant bought with Mahagenco. Another ${n0(CAP.q1fy27Added.total)} MW came in Q1FY27. The company plans ${n0(pl.FY27.total)} MW in FY27, ${n0(pl.FY28.total)} MW in FY28 and ${n0(pl.FY29.total)} MW in FY29; over 80% of the FY27-28 plan is renewables. Thermal units are dated (Patratu, Talcher-III, Lara-II, Sinnar) but slip too: MOSL flags delays at Patratu unit 3, Lara and Talcher in CEA data. Renewables slip most: NGEL planned ~5 GW for FY26 and delivered ${n1(CAP.fy26Added.ngelRe / 1000)} GW; for FY27 it targets 7-8 GW but had only ~0.6 GW in by late July, with the rest waiting for transmission (57% firm connectivity for FY27, 88% for FY28).` },
    { pair: [
      { type: 'column', title: `Group capacity: company plan to ~${n0(capPath[4] / 1000)} GW by FY29`, unit: 'MW (FY27-29 = company plan, not our forecast)', x: ['FY25', 'FY26', 'FY27 plan', 'FY28 plan', 'FY29 plan'], series: [{ name: 'Installed (group)', values: capPath }], labels: 'all', source: 'Analysts Meet (27-Jul-2026); Q4FY26 snapshot' },
      { type: 'stacked', title: 'What the plan adds: thermal steps up in FY29', unit: 'MW', x: ['FY27', 'FY28', 'FY29'], series: [{ name: 'Thermal', values: [pl.FY27.thermal, pl.FY28.thermal, pl.FY29.thermal] }, { name: 'Hydro', values: [pl.FY27.hydro, pl.FY28.hydro, 0] }, { name: 'Renewables', values: [pl.FY27.re, pl.FY28.re, pl.FY29.re] }], source: 'Analysts Meet presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Long-term plan (Analysts Meet, Jul-2026)', head: ['', 'Jun-2026', 'FY32 target', 'FY37 target'], rows: [
      ['Group capacity (GW)', n1(CAP.groupJun26 / 1000), tg.fy32Gw, tg.fy37Gw], ['Renewables (GW)', n1((CAP.opJun26Gw.solar + CAP.opJun26Gw.wind)), tg.reFy32Gw, tg.reFy37Gw], ['Nuclear (GW)', '0', tg.nuclearFy32Gw, tg.nuclearFy37Gw],
      ['Fossil share of capacity', `${tg.fossilSharePct.FY26}% (FY26)`, `${tg.fossilSharePct.FY32}%`, `${tg.fossilSharePct.FY37}%`],
      ['Capex (₹ lakh crore)', `${K.capexPlanLakhCr.FY26_27} for FY26-27`, `${K.capexPlanLakhCr.FY28_32} for FY28-32`, `${K.capexPlanLakhCr.FY33_37} for FY33-37`],
    ], source: 'Analysts Meet presentation and transcript (27-Jul-2026)' } },
    { callout: `**Our forecasts do not assume the plan.** Capex of ₹${n0(AS.capex[0])} / ${n0(AS.capex[1])} / ${n0(AS.capex[2])} cr for FY27-29E (FY26 group ₹${n0(K.groupCapex.FY26)} cr) is below the ₹1.19 lakh cr a year the FY28-32 plan implies, and revenue grows ${AS.revenueGrowth.join(' / ')}% a year. A 150 GW group by FY32 needs ~10 GW a year with no slippage; NGEL's record says plan for less. The plan matters for the multiple (it is what the street pays for), less for FY27-29 earnings.` },
  ],
};

const qv = k => SQ.filter(q => q[k] != null);
const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: `Operations: availability ${OPS.coalPafPct.FY26}% keeps the fixed charge whole; PLF fell to ${OPS.coalPlfPct.FY26}% as solar took the afternoon`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Coal fleet: availability steady, generation lower in FY26', unit: '%', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Availability (PAF)', values: [OPS.coalPafPct.FY25, OPS.coalPafPct.FY26, null, OPS.coalPafPct.Q1FY27], fmt: 'pct' }, { name: 'Plant load factor (PLF)', values: [OPS.coalPlfPct.FY25, OPS.coalPlfPct.FY26, OPS.coalPlfPct.Q1FY26, OPS.coalPlfPct.Q1FY27], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 snapshots and calls' },
      { type: 'column', title: `Captive coal: ${OPS.captiveCoalMmt.FY26} MMT in FY26, ${OPS.captiveSharePct.FY26}% of needs`, unit: 'Million tonnes', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Captive coal', values: [SA[1].captiveCoalMmt, OPS.captiveCoalMmt.FY25, OPS.captiveCoalMmt.FY26], fmt: 'n1' }], labels: 'all', source: 'Q4FY24 and Q4FY26 calls; target 25% of needs by FY30' },
    ] },
    { bullets: [
      `**Availability, not PLF, pays the fixed charge.** NTPC's coal fleet was available ${OPS.coalPafPct.FY26}% of the time in FY26 (forced outage ${OPS.forcedOutagePct}%), above the 85% norm. PLF fell from ${OPS.coalPlfPct.FY25}% to ${OPS.coalPlfPct.FY26}% (India ${OPS.coalPlfPct.indiaFY26}%) because states took more solar in the day; that cut incentives (₹${n0(STD.incentive.FY25)} cr to ₹${n0(STD.incentive.FY26)} cr) and revenue, not the regulated return. Q1FY27 PLF recovered to ${OPS.coalPlfPct.Q1FY27}% in a hot summer.`,
      `**Gas is stranded.** ${n1(CAP.opJun26Gw.gas)} GW of gas plants ran at ${OPS.gasPlfPct.FY26}% PLF in FY26; most of their fixed costs are recovered only where states keep the contracts.`,
      `**Captive coal is a cost and security lever.** ${OPS.captiveCoalMmt.FY26} MMT in FY26 (${OPS.captiveSharePct.Q1FY27}% of needs in Q1FY27); mines were moved into NTPC Mining in FY26. Own coal cuts dependence on Coal India's supply and on imports.`,
      `**Collections are the best in years.** Receivable days fell from ${OPS.receivableDays.FY25} to ${OPS.receivableDays.FY26} (${OPS.realisationFY26}) after the late-payment surcharge rules of 2022 forced states to clear old dues. The flip side: late-payment surcharge income is shrinking (we take ₹400-450 cr a year in other income).`,
    ] },
  ],
};

module.exports = { regulated, growth, operations };

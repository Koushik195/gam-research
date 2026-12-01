// Hindustan Copper report, part 3: volumes and the 12.2 Mtpa plan, price and realisation, costs, competitive advantage.
const X = require('./HINDCOPPER.ctx');
const { C, D, F, A, b, BL, SA, bld, n0, n1, pc, AR } = X;
const G = C.guidance, Y = C.fy26, Q = C.q1fy27, PRC = C.pricing;
const fyAll = [...SA.map(a => a.fy), ...F.years];
const lme100 = (BL.micT[1] * 1000 * BL.usdInr[1] * BL.realPctLme[1] / 100 * (1 - BL.royaltyPct[1] / 100)) / 1e7; // ₹ cr EBITDA per $1,000 LME, FY28E

const volumes = {
  id: 'volumes', nav: 'Mines & expansion', kicker: 'Volume', title: 'Volume: 12.2 Mtpa of ore by FY31 is the plan; 3.7 Mt is the reality, and HCL has missed most of its targets',
  blocks: [
    { p: `HCL mined ${n1(Y.oreMt)} Mt of ore in FY26 (+6%) and 0.968 Mt in Q1FY27. Its plan is to reach 12.2 Mtpa by FY30-31: Malanjkhand from ~2.5 to 5.0 Mtpa (the shafts are sunk; winders, a crusher and a new concentrator are needed), Khetri and Kolihan from ~1.5 to ~3.0 Mtpa, and the Jharkhand mines from ~0.4 to ~4.2 Mtpa, of which 3 Mtpa is Rakha under JSW's South West Mining. At grades of 0.7-0.85% that would be 80,000-90,000 t of copper a year (HDFC Securities, from management), roughly three times today. Management guides ~32,000 t of MIC for FY27.` },
    { exhibit: { type: 'table', title: 'Track record: targets vs delivery', head: ['Year', 'What was expected', 'What happened'], wide: [1, 2], rows: [
      ['FY25', 'MIC target ~34,500 t (implied: actual was 73% of target)', `MIC produced ${n0(C.fy25.micProdT)} t; Kolihan winder broke down for ~10 months; KCC ore 51% of target; ore 82% of target`],
      ['FY26', '~30,000 t of MIC (CMD, Sep-2025)', `${n0(Y.micProdT)} t (~91%); heavy monsoon in H1 (pumping, ventilation); Malanjkhand ore −11% on geotechnical issues`],
      ['FY27', '~32,000 t (management, Aug-2026)', `Q1 ore 0.968 Mt; MIC not disclosed (Anand Rathi estimates ${n0(Q.micEstT)} t). Our FY27E: ${n0(BL.micT[0])} t sold`],
      ['Capex', 'MoU targets above actual every year', 'Actual ₹381-481 cr a year in FY22-26; plan ₹1,422 cr (FY27), ₹1,994 cr (FY28)'],
    ], source: 'AR FY25-26 Board\'s reports; analyst meet (18-Sep-2025); Anand Rathi (17-Aug-2026); Aug-2026 deck p19' } },
    { pair: [
      { type: 'hbar', title: 'Ore capacity by unit: today vs the FY30-31 plan (Mtpa)', unit: 'Million tonnes of ore a year', x: ['Malanjkhand today', 'Malanjkhand plan', 'Khetri today', 'Khetri plan', 'Jharkhand today', 'Jharkhand plan (incl. Rakha 3.0)'], series: [{ name: 'Mtpa', values: [2.5, 5.0, 1.5, 3.0, 0.4, 4.2], fmt: 'n1' }], labels: 'all', source: 'Aug-2026 corporate presentation p23' },
      { type: 'column', title: `MIC sold: our ${BL.micT.map(n0).join(' / ')} t vs Anand Rathi's ${n0(AR.micT.FY27E)} / ${n0(AR.micT.FY28E)} t`, unit: 'Tonnes of copper in concentrate', x: fyAll, series: [{ name: 'GAM', values: [...SA.map(a => a.micSalesT), ...BL.micT], fmt: 'num' }, { name: 'Anand Rathi', values: [null, null, null, AR.micT.FY27E, AR.micT.FY28E, null], fmt: 'num' }], labels: 'all', source: 'AR FY25-26; Anand Rathi (17-Aug-2026); GAM estimates' },
    ] },
    { callout: '**Why we are cautious on volume:** every step depends on things HCL has struggled with: imported winders (the first tender failed), contractors for deep underground mining (a "weakness" in HCL\'s own SWOT), water at Khetri, and forest and environment clearances in Jharkhand (which took years). We give HCL most of its FY27 guidance and ~4,000 t a year after that until the Malanjkhand shaft (~FY30); Rakha (12.5% of its revenue goes to HCL) is left out because its start date and volumes are not disclosed.' },
  ],
};

const pricing = {
  id: 'pricing', nav: 'Price & realisation', kicker: 'Price', title: `Realisation: LME less treatment charges, and in FY26 smelters paid miners a bonus`,
  blocks: [
    { p: `${PRC.formula} In FY26 HCL realised ₹${n1(Y.realisationRsT / 1e5)} lakh per tonne of copper against an average LME of $10,817; prices rose every quarter, so sales priced later (the quotational period) also gained. In Q1FY27 revenue was ₹${n0(Q.revenue)} cr at an LME of $${n0(Q.lmeUsd)} (+${n1(Q.lmeYoY)}% YoY). On Anand Rathi's ${n0(Q.micEstT)} t estimate that is ~₹${n1(Q.revenue * 1e7 / Q.micEstT / 1e5)} lakh a tonne, ~103% of LME at a 94.7 rupee.` },
    { exhibit: { type: 'table', title: 'Realisation and LME', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['LME copper (US$/t)', ...SA.map(a => n0(a.lmeUsd)), ...BL.lmeUsd.map(n0)],
      ['USD/INR', '', '', '', ...BL.usdInr.map(String)],
      ['Realisation as % of LME (GAM)', '', '', '', ...BL.realPctLme.map(v => `${v}%`)],
      { hl: true, cells: ['**Realisation (₹ lakh per tonne)**', ...SA.map(a => `**${n1(a.realisationRsT / 1e5)}**`), ...bld.map(r => `**${n1(r.rsT / 1e5)}**`)] },
      ['MIC revenue (₹ crore)', ...SA.map(a => n0(a.micRev)), ...bld.map(r => n0(r.micRev))],
    ], source: 'AR FY25-26 (FY24 = total sales ÷ MIC sold); World Bank Pink Sheet; GAM build' } },
    { callout: `**The price we use and why:** LME 3-month copper was ~$14,416 on ${X.ASOF_TXT}, a record. We use $${n0(BL.lmeUsd[0])} for FY27E (Q1 $13,349, Q2 ~$14,100, then ~$12,500 as Cochilco expects) and $${n0(BL.lmeUsd[1])} / $${n0(BL.lmeUsd[2])} for FY28-29E, between Cochilco/World Bank (~$11,000-11,250 for 2027) and Anand Rathi ($12,800). We also let the realisation fall from 103% to 98% of LME as treatment charges return to normal. Each $1,000 on the LME is ~₹${n0(lme100)} cr of FY28E EBITDA (~${Math.round(lme100 / F.ebitda[1] * 100)}%).` },
  ],
};

const costRows = [...SA.map(a => ({ fy: a.fy, t: a.micSalesT, c: (a.sales - a.ebitda) * 1e7 / a.micSalesT })), ...bld.map((r, i) => ({ fy: r.y, t: BL.micT[i], c: (r.rev - r.ebitda) * 1e7 / BL.micT[i] }))];
const costs = {
  id: 'costs', nav: 'Costs', kicker: 'Costs', title: 'Costs: ~₹5.9 lakh a tonne all-in (~$6,200 at a 94.7 rupee); mostly rupee and fixed',
  blocks: [
    { p: `Management puts the cost of producing a tonne of copper in concentrate at ~$5,000 at Malanjkhand and ~$6,000 at Khetri and in Jharkhand, all-in for mining and beneficiation (Sep-2025); Anand Rathi uses a cash cost of ~$2.8/lb (~$6,170/t), similar to several mid-sized global miners. On our numbers, revenue less EBITDA (all cash costs including royalty) was ₹${n1(costRows[2].c / 1e5)} lakh a tonne in FY26: contract mining and processing ₹${n0(Y.contractJobs)} cr, employees ₹${n0(Y.employeeCost)} cr, royalty and levies ₹${n0(Y.royaltyCess)} cr, power ₹${n0(Y.powerFuelWater)} cr, stores ₹${n0(Y.stores)} cr. Royalty moves with the LME (~9% of MIC revenue); the rest is mostly fixed in rupees, so volume growth lowers the cost per tonne, but the mines being added (Kolihan, Kendadih, Surda) are deeper or lower grade.` },
    { pair: [
      { type: 'column', title: 'All-in cash cost per tonne sold, incl. royalty (₹ thousand)', unit: '(Revenue − EBITDA) ÷ MIC sold (₹ thousand)', x: costRows.map(r => r.fy), series: [{ name: 'Cost/t', values: costRows.map(r => Math.round(r.c / 1000)), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR volumes; GAM build' },
      { type: 'column', title: 'FY26 costs by type (₹ crore)', unit: '₹ crore', x: ['Contract jobs', 'Employees', 'Royalty & levies', 'Power, fuel, water', 'Stores'], series: [{ name: 'FY26', values: [Y.contractJobs, Y.employeeCost, Y.royaltyCess, Y.powerFuelWater, Y.stores].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 36 and 39' },
    ] },
    { callout: `**So what:** HCL earned ₹${n1(SA[0].ebitdaPerT / 1e5)} lakh of EBITDA a tonne in FY24 (LME $8,365) and ₹${n1(SA[2].ebitdaPerT / 1e5)} lakh in FY26 (LME $10,817); at the 30-Sep LME (~$14,400), a 94.7 rupee and 103% of LME it would earn ~₹${n1((14416 * 94.7 * 1.03 * (1 - BL.royaltyPct[0] / 100) - BL.cashCostRsT[0]) / 1e5)} lakh. That is why EBITDA can halve or double with the copper price while volume stays flat. Our cost assumption (₹${(BL.cashCostRsT[0] / 1e5).toFixed(2)}-${(BL.cashCostRsT[2] / 1e5).toFixed(2)} lakh a tonne before royalty) is flat in rupees.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a monopoly on Indian copper ore, not on copper',
  blocks: [
    { verdicts: D.moat.map(([a, v, e]) => [a, v, e]), head: ['Source', 'Strength', 'Evidence'], title: 'Moat scorecard', source: 'AR FY26; Aug-2026 deck; analyst meet (18-Sep-2025); GAM Research' },
    { callout: '**Verdict: a narrow, resource-based moat.** No one else in India can mine copper at scale soon, and the leases run to 2040-41. But HCL has no pricing power, no cost advantage and little scale; its customers can buy the same concentrate from Chile or Indonesia at the same formula. The scarcity premium the market pays is for the resource and the policy story, not for returns HCL earns through the cycle (ROCE 6-18% in FY21-24).' },
  ],
};

module.exports = { volumes, pricing, costs, moat };

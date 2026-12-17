// JK Lakshmi Cement report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JKLAKSHMI.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT } = X;
const CAP = C.capacity, QC = C.q1fy27;
const yrs = SA.map(a => a.fy);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An 18 MTPA grey cement maker in Rajasthan, Gujarat, Haryana and Chhattisgarh, with a small concrete and blocks business',
  blocks: [
    { p: `JK Lakshmi Cement is part of JK Organisation; the promoter group owns 45.1%, mostly through Bengal & Assam Company. Almost all of its profit comes from grey cement: it mines limestone, makes clinker and grinds it into cement at integrated plants at Sirohi and Udaipur (Rajasthan) and Durg (Chhattisgarh), and at grinding units at Kalol and Surat (Gujarat), Jharli (Haryana) and Cuttack (Odisha). North and West India hold 14.5 of its 18.0 MTPA of cement capacity; the East holds 3.5 MTPA and is where the next plant is being built. About 90% of Q1FY27 sales went to four core markets: Gujarat, Rajasthan, Chhattisgarh and Haryana with western Uttar Pradesh. Since the merger of its listed subsidiary Udaipur Cement Works (UCWL) in July 2025, all of this sits in one company with no minorities.` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'Corporate presentation (May-2026); Q1FY27 call (6-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 12.0 MT (FY24) → 13.3 MT (FY26); 14.3 MT in FY27E', unit: 'Sales volume, cement + clinker (MT)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...SA.map(a => a.salesMt), bld[0].vol].map(v => Math.round(v * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'AR FY25 (FY24); company presentations (FY25-26); GAM estimate FY27E' },
      { type: 'column', title: 'Cement capacity: 13.9 MTPA (FY21) → 18 MTPA now → 30 MTPA (FY30 plan)', unit: 'Cement capacity (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'Corporate presentation (May-2026) p.12: capacity timeline and targets' },
    ] },
    { p: `**How it sells.** ${QC.trade}% of Q1FY27 volume went through dealers ("trade") and 41% to builders and projects ("non-trade"), a heavier non-trade mix than most peers; premium products were ${QC.premiumOfTrade}% of trade sales and blended cement ${QC.blended}% of the mix. **What it costs.** Fuel was ₹${QC.fuelPerKcal} per kcal in Q1FY27 (petcoke 16% of the fuel mix; the North plants also import coal), the average lead distance ${QC.lead} km, and ${QC.renewable}% of power came from 178 MW of solar, wind and waste-heat recovery. Clinker lines ran at ${QC.clinkerUtilisation}% of capacity; cement mills at ${QC.utilisation}%.` },
    { callout: '**So what:** JK Lakshmi is a mid-sized, single-product regional cement maker. It has no white cement, paints or large incentives to lift its margin, so its EBITDA per tonne (₹710-880 in FY24-26) is the plain grey-cement number, and it moves with fuel and regional prices that the company does not control.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From one Rajasthan plant (1982) to 18 MTPA; the 2025 merger of Udaipur Cement Works simplified the group',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 (directors\' report, notes 19, 63, 71); corporate presentation (May-2026); Q4FY26 and Q1FY27 calls; Screener.in' } },
    { callout: `**The merger is done, not pending.** The scheme became effective on 31-Jul-2025 and the 64.74 lakh new shares were allotted on the 25-Aug-2025 record date, so the share count used throughout this report is ${n1(X.shares)} cr and consolidated profit carries no UCWL minority. FY25 was restated for the merger (appointed date 1-Apr-2024) in results published before our as-of date, so the history we use is the restated one. **One setback:** the ₹325 cr Assam mining deal of 2024 fell through; ₹130 cr already paid is being claimed back in arbitration, and the company re-entered the north-east by winning limestone blocks at auction and buying 78% of NECEM Cements.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast; JK Lakshmi\'s North gets the most new supply',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { p: D.industry.regional },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'For JK Lakshmi'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but capacity is being added at about the same pace, and JK Lakshmi\'s largest region (the North) is where utilisation is set to fall. The West (Gujarat) is the better market: a net importer with demand growing 10-11% a year, served from Surat, Kalol and the Rajasthan kilns. The company\'s own new capacity goes into the East, where utilisation is steady at ~70%.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach JK Lakshmi\'s shareholders? Volumes yes; profit per tonne no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JK Lakshmi', 'Verdict'], wide: [1], rows: [
      ['Demand growth 6-8% a year', 'Volume +10% in FY26 and +8% in Q1FY27; but clinker lines already at 93-95% of capacity until Durg line 2 (Mar-2028)', 'Reaches it, capped by clinker for two years'],
      ['Infrastructure and projects', '41% of volume is non-trade; ready-mix concrete ₹93 cr in Q1FY27', 'Reaches it, at lower prices than dealer sales'],
      ['Gujarat and the West growing 10-11% a year', 'Surat line 2 (1.35 MTPA, Sep-2025) at 60%+ utilisation by May-2026', 'Reaches it'],
      ['GST cut on cement (28% to 18%, Sep-2025)', 'Lower price to the buyer; the industry passed it on', 'Helps volume, neutral for margin'],
      ['Lower energy costs and green power', '49% renewable power; a 42 MWp solar plant with a 28 MWh battery approved; but imported fuel up after the West Asia conflict', 'Reaches it with a lag'],
      ['Industry consolidation', 'UltraTech and Adani hold ~43% of capacity; JK Lakshmi is ~2.5%', 'Does not reach it: the large groups set prices'],
    ], source: 'Corporate presentation (May-2026); Q4FY26 and Q1FY27 calls; AR FY26' } },
    { callout: `**Verdict:** the volume tailwind reaches JK Lakshmi; the profit does not. Revenue is up 43% since FY21 and EBITDA 6%. EBITDA per tonne was ₹${n0(EPT.FY24)} in FY24, ₹${n0(EPT.FY25)} in FY25, ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis). Our forecasts take the volume and only a partial margin recovery (₹${bld.map(r => n0(r.ept)).join(' / ')}).` },
  ],
};

module.exports = { business, history, industry, tailwind };

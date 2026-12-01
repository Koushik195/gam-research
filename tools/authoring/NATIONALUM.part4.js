// NALCO report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs street.
const X = require('./NATIONALUM.ctx');
const { C, D, F, A, AS, BL, b, n0, n1, pc, pc1, ttmOI, q1OI, oiRows, ST } = X;
const Q = C.q1fy27, G = C.guidance, Y = C.fy26, OI = Y.otherIncome;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const MO = ST.find(s => s.broker === 'Motilal Oswal'), PL = ST.find(s => s.broker === 'PL Capital');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: the best quarter ever, at war-time prices; since then LME is down ~10% and costs are up',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'vs Q1FY26'], rows: [
      ['Alumina sold (kt)', '303.7', '343.3', n1(Q.aluminaSalesKt), yoy(Q.aluminaSalesKt, 303.7)],
      ['Metal sold (kt)', '113.4', '122.2', n1(Q.metalSalesKt), yoy(Q.metalSalesKt, 113.4)],
      ['Alumina realisation (US$/t, PL)', '419', '354', String(Q.aluminaUsdPL), yoy(Q.aluminaUsdPL, 419)],
      ['Metal realisation (US$/t, PL)', '2,791', '3,494', n0(Q.metalUsdPL), yoy(Q.metalUsdPL, 2791)],
      ['Revenue from operations (₹ cr)', n0(Q.q1fy26.revenue), n0(Q.q4fy26.revenue), n0(Q.revenue), yoy(Q.revenue, Q.q1fy26.revenue)],
      ['EBITDA incl. other income (₹ cr, company)', n0(Q.q1fy26.ebitdaInclOI), n0(Q.q4fy26.ebitdaInclOI), n0(Q.ebitdaInclOI), yoy(Q.ebitdaInclOI, Q.q1fy26.ebitdaInclOI)],
      ['EBITDA before other income (₹ cr, Screener)', '1,478', '2,349', '2,708', yoy(2708, 1478)],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n0(Q.q1fy26.pat)}**`, `**${n0(Q.q4fy26.pat)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.q1fy26.pat)}**`] },
    ], source: 'Q1FY27 deck pp6-7 (3-Aug-2026); Screener.in; PL Capital (3-Aug-2026) for realisations' } },
    { bullets: [
      `**The LME did the work.** Metal realisation +40% year on year at flat volume; aluminium segment EBIT ₹${n0(Q.segment.aluminiumEbitBn * 100)} cr (55.5% margin) against ₹900 cr a year earlier. Alumina did the opposite: realisation −21%, segment EBIT ₹${n0(Q.segment.chemicalEbitBn * 100)} cr (17.3% margin) against ₹500 cr.`,
      `**Costs rose.** Metal cost of production ~₹1,70,000 a tonne vs ~₹1,57,000 in FY26 (caustic soda ₹45,000/t, coke ₹66-70,000/t, fuel oil ₹75,000/t; ~₹230 cr of extra raw-material cost in the quarter). Employee cost fell to ₹${Q.employeeCost} cr (retirements, lower provisions) but the pay revision from 1-Jan-2027 adds ~15%.`,
      '**Since then:** LME fell from ~$3,577 (Q1 average) to $3,154 in July and ~$3,250 in August; by mid-September spot was ~8% below the Q1 average (Antique). Alumina spot tenders improved to ~$370-380 (Russian and Chinese curtailments). The 5th stream slipped 2-3 months. Management still expects PAT of ₹6,000 cr+ a year.',
    ] },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 3-Aug-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Volumes', `Alumina production ${G.aluminaProdFY27Mt} Mt and sales ${G.aluminaSalesFY27Mt} Mt in FY27 (~${G.fifthStreamFY27Kt} kt from the 5th stream); ${G.aluminaProdFY28Mt} Mt from FY28; metal ${G.metalProdFY27Kt} kt`],
      ['Prices', `Alumina ~$${G.aluminaUsdQ2} in Q2, long run ${G.aluminaLongRun}; LME $${G.lmeRestOfFY27} for the rest of FY27; premium ${G.domesticPremiumUsd}`],
      ['Costs', `Alumina ₹${G.aluminaCopRsT}/t; metal ₹${G.metalCopQ2RsT}/t in Q2; ${G.rawMaterials}`],
      ['Wages', G.payRevision],
      ['Capex', G.capex],
      ['Cash', G.cash],
    ], source: 'Q1FY27 call transcript (call 3-Aug-2026, filed 5-Aug-2026)' } },
    { callout: `**Why it matters:** Q1FY27 is the high-water mark for this price cycle in our numbers. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr is ${pc((F.ebitda[0] / (2708 * 4) - 1) * 100)} below Q1 annualised: we assume LME of ~$3,100 for H2, alumina at $355 for the year and metal cash cost of ₹1,61,000 a tonne.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: simple, cash-backed accounts; profit is price, not accounting',
  blocks: [
    { bullets: [
      `**Cash conversion is good.** Operating cash flow ₹${n0(A.cfo[b - 1])} cr (FY25) and ₹${n0(A.cfo[b])} cr (FY26) against net profit of ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr; exports are paid against letters of credit and receivables are ~₹200 cr.`,
      `**Other income is interest on cash.** ₹${n0(OI.total)} cr in FY26 (₹${n0(OI.totalFY25)} cr in FY25): ₹${n0(OI.bankDeposits)} cr on bank deposits, a one-off ₹${n0(OI.itRefundInterest)} cr of interest on tax refunds, ~₹100 cr of dividends, write-backs and other items. We forecast ₹${oiRows.map(r => n0(r.total)).join(' / ₹')} cr for FY27-29E (6.5% on opening net cash plus ~₹120 cr), against ₹${n0(ttmOI)} cr in the year to Jun-26 and ₹${n0(q1OI)} cr in Q1FY27.`,
      '**One-offs.** FY24 includes a ₹427 cr exceptional gain (AR FY24); FY26 finance cost (₹100 cr) includes interest on a litigation settlement. No exceptional items in FY25-Q1FY27.',
      '**Inter-segment pricing.** Alumina moves to the smelter at market prices (₹1,809 cr in FY26), so segment profits shift with the alumina price; the company total does not.',
      '**Contingencies.** The auditor\'s and C&AG\'s comments flag that NALCO does not quantify its exposure to Odisha\'s tax on mineral-bearing land (note 26). A ₹136 cr royalty dispute (2011-16) is before the Orissa High Court.',
    ] },
    { callout: '**Accounting flag: GREEN.** Unqualified accounts, tiny receivables, no debt, and profit that turns into cash. The risk in NALCO\'s earnings is not accounting; it is that they are set by two commodity prices at a cyclical high.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India (Government) owns ${OH.categories.promoters}% (Jun-2026), just above the 51% a central PSU must keep; the stake has not changed since at least 2023. Foreign portfolio investors own ${OH.categories.fii}% (Category I ${OH.detail.fpiCat1}%), domestic institutions ${OH.categories.dii}% (mutual funds ${OH.detail.mutualFunds}% across ${OH.detail.mutualFundSchemes} houses, insurers ${OH.detail.insurers}%) and individuals and others ${OH.categories.public}% across ~${n0(OH.shareholders)} public shareholders. Nothing is pledged.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['President of India (Government, promoter)', `${OH.categories.promoters.toFixed(2)}%`], ['Foreign portfolio investors (Cat I + II)', `${OH.categories.fii.toFixed(2)}%`], ['Mutual funds', `${OH.detail.mutualFunds.toFixed(2)}%`],
    ['Insurance companies', `${OH.detail.insurers.toFixed(2)}%`], ['AIFs and banks', `${(OH.detail.aif + OH.detail.banks).toFixed(2)}%`], ['Individuals and others', `${OH.categories.public.toFixed(2)}%`],
  ], source: `${OH.src}. Named holders above 1% are not in the company's summary filing (see gaps).` } },
  { callout: `**Our read:** ${OH.trend} The Government has little room to sell (0.28% above the floor), so an offer for sale is unlikely; dividends (DIPAM: at least 30% of PAT) are its return.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: competent operators, a board without independent directors for most of 2026',
  blocks: [
    { p: `Management: ${C.management.map(([n, r]) => `${n}, ${r}`).join('; ')}. All whole-time directors are appointed by the Ministry of Mines. ${C.governance.text}` },
    { verdicts: D.governance.score.map(([a, v, e]) => [a, v, e, { 'Board independence': 'Minority shareholders have no independent voice on the board that will approve the ₹24,000 cr smelter.', 'Government control': 'Policy, not shareholders, sets the big decisions.', 'Disclosure': 'Enough to model; costs only in calls.', 'Capital allocation': 'Watch the smelter cost and the JV guarantee.', 'Accounting': 'No red flags.' }[a] || '']),
      head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: D.governance.src },
  ],
};

const gap = (g, s) => Math.round((g / s - 1) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, between MOSL and PL',
  blocks: [
    { p: `Revenue and EBITDA come from the business-line build (alumina sold ${BL.aluminaKt.map(n0).join(' / ')} kt at $${BL.aluminaUsd.join(' / ')}; metal ${BL.metalKt[0]} kt a year at LME $${BL.lmeUsd.map(n0).join(' / ')} plus ${BL.metalPremiumPct.join(' / ')}%; USD/INR ${BL.usdInr.join(' / ')}; cash costs ₹${BL.aluminaCashCost.map(n0).join(' / ')} a tonne of alumina and ₹${BL.metalCashCost.map(n0).join(' / ')} a tonne of metal), checked against the engine in our files. Capex ₹${AS.capex.map(n0).join(' / ₹')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (the engine holds CWIP flat, so we lift the rate to catch the 5th stream); other income 6.5% on opening net cash plus ~₹120 cr; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. The NLC power-JV equity (~₹1,750 cr over FY28-31) is not in the model.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MOSL', 'PL', 'GAM FY28E', 'MOSL', 'PL'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(MO.sales.FY27E), n0(PL.sales.FY27E), '{{F.sales.1|num}}', n0(MO.sales.FY28E), n0(PL.sales.FY28E)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**{{F.ebitda.0|num}}**', n0(MO.ebitda.FY27E), n0(PL.ebitda.FY27E), '**{{F.ebitda.1|num}}**', n0(MO.ebitda.FY28E), n0(PL.ebitda.FY28E)] },
      ['GAM EBITDA vs broker', '', pc(gap(F.ebitda[0], MO.ebitda.FY27E)), pc(gap(F.ebitda[0], PL.ebitda.FY27E)), '', pc(gap(F.ebitda[1], MO.ebitda.FY28E)), pc(gap(F.ebitda[1], PL.ebitda.FY28E))],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(MO.eps.FY27E), n1(PL.eps.FY27E), '{{F.eps.1|n1}}', n1(MO.eps.FY28E), n1(PL.eps.FY28E)],
    ], source: 'Motilal Oswal and PL Capital Q1FY27 notes (3-Aug-2026). PL assumes LME $3,228 / $3,100 for FY27E / FY28E.' } },
    { callout: `Our EBITDA sits between MOSL (which cuts FY28E by 17% on lower prices) and PL (which assumes higher alumina prices and volumes). Profit is flat over FY27-29E: the 5th stream's extra alumina roughly offsets the lower LME, higher costs and higher depreciation, and other income rises with the cash pile.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

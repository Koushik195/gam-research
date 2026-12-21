// SOBHA report, part B: merges SOBHA.part2-6.js (built on SOBHA.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note: top of SOBHA.ctx.js.
const X = require('./SOBHA.ctx');
const P2 = require('./SOBHA.part2'), P3 = require('./SOBHA.part3'), P4 = require('./SOBHA.part4'), P5 = require('./SOBHA.part5'), P6 = require('./SOBHA.part6');
const { C, N, A, F, V, SC, n0, n1, n2, chg, price, SH, b, rating, buyBelow, sellAbove, ruleText, HPB, HPB_RAW, PB5, MULT, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForHold, pbForBuy, medTp, ST, nowFwd } = X;
const q1 = C.q1fy27, O = C.fy26ops, G = C.guidance, PJ = C.projects, RI = C.rights, NB = N.now.by, navPs = N.now.navPs, f26 = C.fy26, ps = v => n0(v / SH);
const sure = NB.launched.v + NB.rent.v + NB.cm.v + NB.cash.v, future = NB.forth.v + NB.sub.v + NB.land.v, find = k => SENS_NAV.find(s => s.name.includes(k));
const sRaw = SENS_PB[1], sRR = SENS_PB[4], sL12 = SENS_PB[5], sOwn = SENS_PB[8], sPrem = find('21% premium'), sNoLand = find('acres) at nil'), sPx = find('10% lower'), sOh = find('2 points higher');

const cover = {
  headline: 'A fine builder at a fair price: record sales and no debt, but the margin has yet to show and the market already pays its usual multiple',
  lead: `Sobha builds and sells premium homes, mostly in Bengaluru and Gurugram, with its own workforce and factories. Sales reached ₹${n0(O.preSales)} cr in FY26 and ₹${n0(q1.preSales)} cr in the first quarter of FY27 alone; it has net cash of ₹${n0(q1.netCash)} cr after a ₹${n0(RI.amount)} cr rights issue in 2024. Reported profit is another matter: an operating margin of ${n1(f26.opProfit / f26.revenue * 100)}% and a return on equity of ${n1(A.roe[b])}%. The market has paid a median ${n2(HPB.med)} times forward book for Sobha since April 2021, once the rights issue is put on a like-for-like footing, and realty peers trade about where their own five-year norms are (${chg(PB5.f)}). Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Our own count of the assets gives ₹${n0(navPs)}. The rating is sensitive to the rights-issue adjustment, which we flag: without it the same rule gives ₹${n0(sRaw.t)}, a ${sRaw.rating}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Sales are strong and contracted', p: `Homes sold rose from ₹${n0(X.SG.annual[0].preSales)} cr in FY21 to ₹${n0(O.preSales)} cr in FY26. ₹${n0(q1.unrecognisedRevenue)} cr is sold and not yet booked as revenue. Management targets at least ${G.fy27PreSalesGrowthPct}% growth in FY27 and sold ${n0(q1.preSales / G.fy27PreSales * 100)}% of that in the first quarter.` },
    { h: 'The profit has not arrived yet', p: `Operating margin fell from 32% in FY21 to ${n1(f26.opProfit / f26.revenue * 100)}% in FY26. Management says the backlog carries project margins of 30% or more. We give credit for half the improvement: EPS of ₹${n0(F.eps[0])}, ₹${n0(F.eps[1])} and ₹${n0(F.eps[2])} for FY27-29E, below most brokers.` },
    { h: 'Two methods, one answer', p: `Book value on the market's own median multiple gives ₹${n0(V.tp)}. Our project-by-project asset value, with no premium, gives ₹${n0(navPs)}. The price is ₹${n0(price)}. ₹${ps(future)} of our asset value is projects not yet launched and land with no plan.` },
    { h: 'A HOLD that one judgement turns into a BUY', p: `Leave the 2024 rights issue unadjusted, or use only the years since 2023, and the rule gives ₹${n0(sRR.t)}-${n0(sRaw.t)}. All ${ST.length} brokers we found say buy, with a median target of ₹${n0(medTp)}. We explain why we do not follow them, and what would change our mind.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 results (due by mid-November 2026): home sales after ₹${n0(q1.preSales)} cr in Q1, against a full-year target of ₹${n0(G.fy27PreSales)} cr.`,
    `The reported margin, quarter by quarter: management aims to leave FY27 at ${G.marginExitQ4Pct}% on its own definition, from ${q1.ebitdaCompanyPct}% in Q1. This is the number that would change our forecasts.`,
    `Launches: ${G.fy27LaunchRestMsf} million sq ft (about ₹${n0(G.fy27LaunchRestGdv)} cr) planned for the rest of FY27, and sales at Hoskote after the first release.`,
    `Land spending (₹${G.landSpend} cr planned for FY27) and the first issue of debentures out of the ₹${n0(G.ncdApproved)} cr approved.`,
    'New supply in Bengaluru under the premium floor-area policy, and what it does to prices.',
    'The Appellate Tribunal\'s decision on the land provisionally attached under the money-laundering law.',
    `Any sale of, or dated plan for, the ${n0(PJ.otherLandAcres)} acres outside the launch plan.`,
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good company at about the right price, with the argument for more resting on a margin not yet seen',
  blocks: [
    { callout: `**What you are buying:** ₹${ps(sure)} a share of things that exist or are under way (projects launched ₹${ps(NB.launched.v)}, rented buildings and the contracts business ₹${ps(NB.rent.v + NB.cm.v)}, net cash ₹${ps(NB.cash.v)}), plus a future we value at ₹${ps(future)}: forthcoming and subsequent projects ₹${ps(NB.forth.v + NB.sub.v)} and other land ₹${ps(NB.land.v)}.` },
    { callout: `**What you are paying:** ₹${n0(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own history and its peers, and ${n1(Math.abs(price / navPs - 1) * 100)}% ${price > navPs ? 'above' : 'below'} our NAV of ₹${n0(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The margin promise is kept', 'Medium', `Management's 17-20% exit margin for FY27 would put FY28E EPS nearer the consensus of ₹71.9 than our ₹${n1(F.eps[1])}. Book value would rise only a little faster, but the market would probably pay more for it: our bull case is {{scen.bull.tp|inr}}`],
      ['The market keeps paying the post-2023 multiple', 'Medium', `Window from April 2023: ₹${n0(sRR.t)} (${sRR.rating}). Last twelve months only: ₹${n0(sL12.t)} (${sL12.rating}). But the stock is at ${n2(nowFwd)}x forward book today, below both`],
      ['The rights issue should not be adjusted for', 'A matter of judgement', `Rule as written: ₹${n0(sRaw.t)} (${sRaw.rating})`],
      ['The market pays a premium to asset value, as Emkay does', 'Low to medium', `Our NAV plus 21% is ₹${n0(sPrem.t)} (${sPrem.rating}). Needs faith in projects not yet signed`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The margin does not improve', 'Medium', `Our bear case holds the real-estate margin near the FY26 level: {{scen.bear.tp|inr}} with the lower-quartile multiple. Costs are rising (wages in Karnataka, selling costs) while handovers are of homes sold at old prices`],
      ['Premium housing in Bengaluru or Gurugram turns', 'Low to medium', `${n0(q1.regions[0][2] + q1.regions[1][2])}% of sales come from the two. Prices 10% lower on unsold stock, new projects and land take our NAV to ₹${n0(sPx.t)} (${sPx.rating})`],
      ['Overheads and selling costs keep rising', 'Medium', `Two points more takes our NAV to ₹${n0(sOh.t)} (${sOh.rating})`],
      ['The other land is worth little', 'Unknown', `At nil for the ${n0(PJ.otherLandAcres)} acres our NAV is ₹${n0(sNoLand.t)} (${sNoLand.rating}). The company gives no value for it`],
      ['Sobha\'s own multiple keeps falling', 'Low to medium', `Its own five-year price-to-book move in place of the peers' gives ₹${n0(sOwn.t)} (${sOwn.rating})`],
      ['Legal and tax matters', 'Unknown', `Contingent liabilities of ₹${n0(C.governance.contingent.total)} cr and a ₹296 cr claim in arbitration, none provided for: about ₹${n0((C.governance.contingent.total + 295.6) / SH)} a share if all were lost`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating depends on one adjustment.** With the rights issue put on a like-for-like footing the median multiple is ${n2(HPB.med)} times; without it, ${n2(HPB_RAW.med)} times and the rating is a BUY. The stock needs ${n2(pbForBuy)} times September 2028 book to be a BUY on our rule and falls to a SELL below ${n2(pbForHold)} times; our derived multiple is ${n2(MULT.base)}.`,
      `**What would change the rating:** on our target, the stock becomes a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}.`,
      '**What would change the target:** two quarters of reported margin moving towards what management describes. We would then raise our forecasts, and with them the book value the multiple is applied to.',
      '**For a long-term holder:** nothing here argues for selling a well-run developer with net cash and five years of projects. Our point is that the next twelve months\' return depends on a margin recovery that the price, at its usual multiple, neither assumes nor rules out.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Homes sold, FY26', v: `₹${n0(O.preSales)} cr`, d: `Q1FY27 ₹${n0(q1.preSales)} cr; FY27 target ₹${n0(G.fy27PreSales)} cr` }, { k: 'Operating margin, FY26', v: `${n1(f26.opProfit / f26.revenue * 100)}%`, d: `we forecast ${n1(F.ebitdaMargin[0])}%, ${n1(F.ebitdaMargin[1])}% and ${n1(F.ebitdaMargin[2])}% for FY27-29E` }, { k: 'Forward P/B', v: `${n2(nowFwd)}x`, d: `median since Apr-2021 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Our NAV', v: `₹${n0(navPs)}`, d: `₹${ps(future)} of it not yet launched` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (sales bookings)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Sobha\'s share', 'The part of pre-sales that belongs to Sobha after the landowner\'s share under joint development.'], ['Collections', 'Cash received from buyers in a period.'], ['Handover accounting', 'Revenue and cost of a home are booked only when it is finished and handed over, three to four years after the sale.'],
  ['Unrecognised revenue', 'Homes already sold whose revenue has not yet been booked.'], ['Joint development (JD)', 'The landowner gives the land and receives a share of the homes or of the sales in return; the developer pays a deposit and not the full price.'], ['Project margin', 'Sale value less land and construction cost, before selling costs, overheads and tax.'], ['Backward integration', 'Doing in-house what others buy in: here, construction labour and building materials.'],
  ['NAV', 'Net asset value: the present value of what the projects, land and other businesses should bring in, after costs and tax, plus net cash.'], ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'], ['Today\'s capital base', 'Our restatement of dates before July 2024 as if the rights-issue money were already in the company.'],
  ['Rights issue', 'New shares offered to existing shareholders in proportion to what they hold.'], ['Partly paid share', 'A share on which only part of the issue price has been paid; the rest is due when the company calls for it.'], ['Cap rate', 'A year\'s rental profit divided by the value of the building. A lower rate means a higher value.'], ['Embedded EBITDA', 'Emkay\'s term: a year\'s pre-sales multiplied by the project margin.'],
  ['msf', 'Million square feet.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['EBITDA', 'Profit before interest, tax and depreciation. Sobha\'s own figure includes other income; ours does not.'], ['Provisional attachment', 'An order under the money-laundering law that stops a property being sold while a case is heard.'], ['ICRA, India Ratings', 'Indian credit-rating agencies.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.margins, P4.land, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY26': `Handovers of homes sold in FY22-FY23. Homes sold in the year: ₹${n0(O.preSales)} cr.`, 'ebitdaMargin@FY26': 'Fifth yearly fall in a row. Old prices, today\'s costs, and selling costs for sales not yet booked.', 'pat@FY26': `Helped by other income of ₹${n0(f26.otherIncome)} cr and a deferred tax credit of ₹${n0(f26.deferredTaxCredit)} cr.`,
    'bvps@FY25': `Rights issue of ₹${n0(RI.amount)} cr at ₹${n0(RI.price)} a share.`, 'pat@FY24': 'The low point: EPS of ₹5.', 'sales@Q1FY27': `Homes sold ₹${n0(q1.preSales)} cr, a record; labour shortages delayed some billing.`,
    'ebitdaMargin@FY28E': 'Half of the improvement management describes.', 'pat@FY29E': 'Handovers of homes sold in FY25-FY26 at higher prices.',
  } };

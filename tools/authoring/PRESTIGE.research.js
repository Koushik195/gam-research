// PRESTIGE report, part B: merges PRESTIGE.part2-6.js (built on PRESTIGE.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note: top of PRESTIGE.ctx.js.
const X = require('./PRESTIGE.ctx');
const P2 = require('./PRESTIGE.part2'), P3 = require('./PRESTIGE.part3'), P4 = require('./PRESTIGE.part4'), P5 = require('./PRESTIGE.part5'), P6 = require('./PRESTIGE.part6');
const { C, N, A, F, V, SC, n0, n1, n2, chg, price, SH, mcap, b, rating, buyBelow, sellAbove, ruleText, HPB, HPB_RR, PB5, MULT, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForHold, pbForBuy, medTp, nBuy, ST, MOSL_LAND } = X;
const q1 = C.q1fy27, O = C.fy26ops, G = C.guidance, AN = C.annuity, NB = N.now.by, navPs = N.now.navPs, f26 = C.fy26, ps = v => n0(v / SH);
const counted = NB.launched.v + NB.rentOp.v + NB.hotels.v + NB.serv.v + NB.debt.v, future = NB.pipe.v + NB.rentNew.v + NB.land.v, capexLeft = AN.officeCapex.ongoingBalance + AN.officeCapex.upcomingBalance + AN.retailCapex.ongoingBalance + AN.retailCapex.upcomingBalance;
const sRR = SENS_PB[1], sL12 = SENS_PB[2], sNoSec = SENS_PB.find(s => s.name.startsWith('No sector')), find = k => SENS_NAV.find(s => s.name.includes(k)), sMosl = find('Motilal Oswal\'s value'), sPrem = find('20% premium'), sNoRent = find('not yet built'), sPx = find('10% lower'), sCapHi = find('8.5%');

const cover = {
  headline: 'A strong home builder spending ahead of its cash; the price already pays for offices not yet built and for a multiple its peers have lost',
  lead: `Prestige sells about ₹30,000 cr of homes a year across six cities and is putting the cash, and borrowed money, into a large new set of offices, malls and hotels. ₹${n0(q1.unrecognisedRevenue)} cr of homes sold are still to be booked as revenue, so profit will rise for several years. The share price reflects this and more. The market has paid a median ${n2(HPB.med)} times forward book for Prestige since April 2021; realty peers now trade ${n1(-PB5.f)}% below their own five-year norms. Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Our own count of the assets gives ₹${n0(navPs)}. The rating is sensitive to the choice of window, which we flag: on the years since April 2023 it is a HOLD. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Profit will rise; that is known', p: `Homes sold went from ₹${n0(X.SG.annual[0].preSales)} cr in FY22 to ₹${n0(O.preSales)} cr in FY26, and revenue is booked three to four years later. We forecast EPS of ₹${n0(F.eps[0])}, ₹${n0(F.eps[1])} and ₹${n0(F.eps[2])} for FY27-29E against ₹${n1(A.eps[b])} in FY26, close to the brokers we could read.` },
    { h: 'The cash is spent before it arrives', p: `FY26 operating cash flow was ₹${n0(O.cash.operatingNet)} cr; land took ₹${n0(O.cash.land)} cr and rental buildings ₹${n0(O.cash.capexAnnuity)} cr. Net debt rose from ₹${n0(X.SG.quarterly[1].netDebt)} cr to ₹${n0(q1.netDebt)} cr in nine months, and ₹${n0(capexLeft)} cr is still to be spent on offices and malls.` },
    { h: 'Half the value is not built yet', p: `Of our ₹${n0(navPs)} asset value, ₹${ps(counted)} is what exists today after all debt. ₹${ps(future)} is homes not yet launched, offices not yet finished and land. Management's office rent schedule already slipped once between May and July 2026.` },
    { h: 'A SELL by rule, a HOLD on a kinder window', p: `Using only the years since April 2023, when the stock re-rated, the same method gives ₹${n0(sRR.t)} (${sRR.rating}). All ${ST.length} brokers we found say buy, with a median target of ₹${n0(medTp)}; most add a 15-20% premium to asset value. Nothing in our work gives a BUY.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 results (due by mid-November 2026): home sales after ₹${n0(q1.preSales)} cr in Q1, against a full-year target of ₹${n0(G.fy27PreSalesLow)}-${n0(G.fy27PreSalesHigh)} cr; net debt.`,
    'Launch approvals: about ₹45,000 cr of projects were waiting to be launched in the rest of FY27. Approvals arriving, or not, will decide the year.',
    'Closing of the CPP Investments deal for about 27% of the hotel arm (₹3,000 cr), and how much of the money reaches Prestige.',
    'Leasing of the Mumbai office towers (BKC and Mahalaxmi) and completion dates for the offices due in FY27 and FY28.',
    `Net debt against management's ceiling of ${G.debtEquityCap} times equity (${n2(q1.debtEquity)} times at June 2026).`,
    'Any sale of land or a dated plan for the 971-acre land bank. This would move asset values most.',
    'Any notice or demand following the income-tax search of FY25.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good business at a price that already assumes the next five years go to plan',
  blocks: [
    { callout: `**What you are buying:** ₹${ps(counted)} a share of things that exist today, after all debt (homes already launched ₹${ps(NB.launched.v)}, buildings earning rent ₹${ps(NB.rentOp.v)}, hotels and services ₹${ps(NB.hotels.v + NB.serv.v)}, less net debt ₹${ps(-NB.debt.v)}), plus a future we value at ₹${ps(future)}: homes to be launched ₹${ps(NB.pipe.v)}, offices and malls to be finished ₹${ps(NB.rentNew.v)}, land ₹${ps(NB.land.v)}.` },
    { callout: `**What you are paying:** ₹${n0(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own history and its peers, and ${n0((price / navPs - 1) * 100)}% above our NAV of ₹${n0(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock is worth more)', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market keeps paying the post-2023 multiple', 'Medium to high', `Window from April 2023: ₹${n0(sRR.t)} (${sRR.rating}). Last twelve months only: ₹${n0(sL12.t)} (${sL12.rating}). The median forward multiple has been above ${n2(MULT.base)} times in every year since FY24`],
      ['Peers re-rate', 'Medium', `With no sector adjustment the multiple is ${n2(sNoSec.m)}x and the value ₹${n0(sNoSec.t)} (${sNoSec.rating})`],
      ['The market pays a premium to asset value, as brokers do', 'Medium', `Our NAV plus 20% is ₹${n0(sPrem.t)} (${sPrem.rating}). Needs faith in projects not yet signed`],
      ['The land is worth what Motilal Oswal says', 'Low to medium', `₹${MOSL_LAND} a share for the land in place of our ₹${ps(NB.land.v)} gives ₹${n0(sMosl.t)} (${sMosl.rating}). Needs a land sale or a dated launch plan to show it`],
      ['The hotel deal closes at a high value and cuts debt', 'Medium', 'Up to ₹3,000 cr; the part paid to Prestige reduces net debt. Our hotel value is of the same order as the deal implies, so the gain to our NAV is small'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Approvals stay slow', 'Medium', `Sales miss the ${G.fy27PreSalesGrowth} growth target; Q1FY27 was ${-q1.yoy.preSales}% below a year earlier. Value is deferred more than lost, but the stock trades on sales momentum`],
      ['New offices are late or slow to let', 'Medium', `Offices and malls not yet built are ₹${ps(NB.rentNew.v)} of our NAV; without them it is ₹${n0(sNoRent.t)}. Higher cap rates alone take it to ₹${n0(sCapHi.t)}`],
      ['Debt rises past the ceiling', 'Low to medium', `Net debt is ${n2(q1.debtEquity)} times equity against a ceiling of ${G.debtEquityCap}; ICRA expects more capital spending than management guides. A second share issue would dilute`],
      ['Housing demand weakens', 'Low to medium', `Prices 10% lower on unsold stock, pipeline and land take our NAV to ₹${n0(sPx.t)}. Unsold stock in Bengaluru was up 22% at June 2026`],
      ['The multiple returns to FY22-FY23 levels', 'Low', `Bear case: ${n2(MULT.bear)}x, ₹${n0(SC.bear.tp)} (${chg(SC.bear.upside)})`],
      ['The income-tax search leads to a demand', 'Unknown', 'No demand or notice had been received when the FY26 accounts were signed; management expects no further liability'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** On the years since April 2023 it is a HOLD at ₹${n0(sRR.t)}; so it is if two peers that issued shares are left out. The stock needs ${n2(pbForHold)} times September 2028 book to be a HOLD on our rule and ${n2(pbForBuy)} times to be a BUY; our derived multiple is ${n2(MULT.base)}.`,
      `**What would change the rating:** on our target, the stock becomes a HOLD below ₹${n0(sellAbove)} and a BUY below ₹${n0(buyBelow)}.`,
      '**This is a view on price, not on the company.** Prestige sells homes well in six large cities, and its profit will rise. An investor who owns it for the long term is not holding a weak business. Our point is narrower: at this price the return over the next year depends on the market paying more for unbuilt offices and unlaunched homes than its own history, and the current mood towards developers, support.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Homes sold, FY26', v: `₹${n0(O.preSales)} cr`, d: `Q1FY27 ₹${n0(q1.preSales)} cr; FY27 target +${G.fy27PreSalesGrowth}` }, { k: 'Net debt', v: `₹${n0(q1.netDebt)} cr`, d: `${n2(q1.debtEquity)}x equity; ₹${n0(X.SG.quarterly[1].netDebt)} cr nine months earlier` }, { k: 'Forward P/B', v: `${n2(X.nowFwd)}x`, d: `median since Apr-2021 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Our NAV', v: `₹${n0(navPs)}`, d: `₹${ps(future)} of it not yet built or launched` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (sales bookings)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['Handover accounting', 'Revenue and cost of a home are booked only when it is finished and handed over, often three to four years after the sale.'],
  ['Unrecognised revenue', 'Homes already sold whose revenue has not yet been booked.'], ['Joint development (JDA)', 'The landowner gives the land and receives a share of the homes or of the sales in return; the developer pays little cash up front.'], ['Partners\' share (minority interest)', 'The part of a subsidiary\'s profit that belongs to its other shareholders, not to Prestige.'],
  ['NAV', 'Net asset value: the present value of what the projects, land and rental assets should bring in, after costs, tax and debt.'], ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'],
  ['Cap rate', 'Capitalisation rate: a year\'s rental profit divided by the value of the building. A lower rate means a higher value.'], ['Exit rent', 'The yearly rent a building is earning at the end of a fiscal year, if that rate ran for twelve months.'], ['Sub-lease rent', 'Rent from buildings Prestige itself leases from their owners and lets on.'],
  ['QIP', 'Qualified institutional placement: a sale of new shares to institutions.'], ['PHVL', 'Prestige Hospitality Ventures Ltd, the subsidiary that owns the hotels.'], ['CPP Investments', 'Canada Pension Plan Investment Board, a Canadian pension fund.'], ['Floor-space index (FSI)', 'Square feet of building allowed for each square foot of land.'],
  ['msf', 'Million square feet.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['EBITDA', 'Profit before interest, tax and depreciation.'], ['RERA', 'The real-estate regulator; a project must be registered with it before homes can be sold.'], ['ICRA', 'An Indian credit-rating agency.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.rental, P4.land, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY26': `Handovers of homes sold in FY22-FY23. Homes sold in the year: ₹${n0(O.preSales)} cr.`, 'pat@FY25': 'After partners\' share of ₹149 cr; few handovers.', 'pat@FY26': `After partners' share of ₹${n0(f26.minorities)} cr; includes a ₹${n0(f26.oiFvGain)} cr gain on REIT units and a low tax charge.`,
    'pat@FY21': 'Includes large one-off gains (other income of ₹3,036 cr).', 'pat@FY24': 'Includes one-off gains (other income of ₹1,560 cr).',
    'sales@Q1FY27': `Homes sold ₹${n0(q1.preSales)} cr; handovers delayed about a month by labour shortages.`, 'pat@Q1FY27': `After partners' share of ₹${n0(q1.pat - q1.patOwners)} cr.`,
    'sales@FY28E': 'Large projects sold in FY24 reach handover; new offices start paying rent.', 'pat@FY29E': 'Mumbai office towers in the rent line; depends on completion and leasing.',
  } };

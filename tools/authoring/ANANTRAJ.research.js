// ANANTRAJ report, part B: merges ANANTRAJ.part2-6.js (built on ANANTRAJ.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note: top of ANANTRAJ.ctx.js.
const X = require('./ANANTRAJ.ctx');
const P2 = require('./ANANTRAJ.part2'), P3 = require('./ANANTRAJ.part3'), P4 = require('./ANANTRAJ.part4'), P5 = require('./ANANTRAJ.part5'), P6 = require('./ANANTRAJ.part6');
const { C, N, A, F, V, SG, n0, n1, n2, chg, price, SH, b, rating, buyBelow, sellAbove, ruleText, HPB, PBW, MULT, MULT_RULE, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForHold, pbForBuy, pbNowFwd, medTp, ST, navPs, MOSL, MP } = X;
const q1 = C.q1fy27, f26 = C.fy26, B26 = f26.bs, DC = C.dc, R = C.resi, NB = N.now.by, ps = v => n0(v / SH), SQ = SG.quarterly, sum = a => a.reduce((s, v) => s + v, 0);
const pat3 = sum(A.pat.slice(-3)), cfo3 = sum(A.cfo.slice(-3)), owedG = NB.owed.gross, exists = NB.owed.v + NB.rentOp.v + NB.cash.v, homesFuture = NB.gh1.v + NB.pipe.v + NB.land.v, issued = sum(C.shareIssues.map(x => x.amount));
const sRule = SENS_PB[1], sL12 = SENS_PB.find(s => s.name.startsWith('Last twelve')), sNoSec = SENS_PB.find(s => s.name.startsWith('No sector')), s5y = SENS_PB.find(s => s.name.startsWith('Realty five-year')), find = k => SENS_NAV.find(s => s.name.includes(k));
const sMosl = find('Motilal Oswal\'s value'), sMgmt = find('management\'s numbers'), sDcLow = find('25% lower revenue'), sBook = find('money put in'), sPrem = find('25% premium'), sPx = find('10% lower'), sLand0 = find('township at nil');
const dcPaid = price - (navPs - NB.dc.v / SH);

const cover = {
  headline: 'Good land, a promising data-centre plan and profits that have not yet turned into cash; the price pays for all three',
  lead: `Anant Raj sells luxury homes on land it has long owned in one Gurugram township and is spending the proceeds, and ₹${n0(issued)} cr raised from shareholders, on data centres. Profit has more than tripled in three years. But over those three years it reported ₹${n0(pat3)} cr of profit and minus ₹${n0(-cfo3)} cr of cash from operations, and it publishes no figures for what it sells or collects. Since its earnings recovered, the market has paid a median ${n2(HPB.med)} times forward book for the stock; realty peers now trade ${n1(-PBW.f)}% below their own norms over the same period. Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Our own count of the assets gives ₹${n0(navPs)}. The rating is not robust: without the peer adjustment, or at a broker's value for the data centres, it is a HOLD. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Profit is up; cash is not', p: `Unbilled revenue, work booked as revenue but not yet billed to buyers, has risen from ₹${n0(C.fy24.unbilledRevenue)} cr to ₹${n0(B26.unbilledRevenue)} cr in two years while customer advances fell from ₹${n0(C.fy24.customerAdvances)} cr to ₹${n0(B26.customerAdvances)} cr. Net of advances, buyers owe ₹${n0(owedG)} cr: a third of the book value we are valuing.` },
    { h: 'The homes business has stopped growing', p: `Real-estate revenue was ₹${n0(SQ[4].reRev)} cr in the June 2026 quarter, ${n0((1 - SQ[4].reRev / SQ[0].reRev) * 100)}% below a year earlier. The projects that drove FY24-FY26 are sold; the next large one was cleared for launch only in August 2026. Everything is in one sector of Gurugram.` },
    { h: 'Data centres: fast growth, thin evidence', p: `Revenue was ₹${n0(q1.dcRevenue)} cr in the quarter, nearly four times a year earlier. Motilal Oswal values the business at ₹${MP.dataCentres} a share; our discounted cash flow of the funded 117 MW gives ₹${ps(NB.dc.v)}. The company discloses no depreciation, capital employed or contracts for it. At ₹${n0(price)} a buyer pays about ₹${n0(dcPaid)} a share for it.` },
    { h: 'A SELL by a thin margin', p: `The rule as first written (window from April 2021) gives ₹${n0(sRule.t)}; ours, starting after earnings recovered, ₹${n0(V.tp)}. With no peer adjustment the value is ₹${n0(sNoSec.t)} (${sNoSec.rating}). The two recent broker targets we found are both Buy, median ₹${n0(medTp)}. Nothing in our work gives a BUY.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026), which should carry a half-year balance sheet and cash flow: unbilled revenue, customer advances and cash from operations are the numbers to read.',
    'First sales figures for The Estate One (₹2,180 cr), cleared for launch in August 2026, and the licence for Group Housing 3 (₹2,886 cr).',
    `Data-centre capacity handed over and earning: ₹${n0(q1.dcRevenue)} cr of revenue in Q1FY27 against management's ${DC.fy27TargetMw} MW by March 2027.`,
    'The demerger of data centres into Ashok Cloud: stock-exchange, SEBI, shareholder and tribunal approvals, all pending.',
    'Any order, notice or closure following the Enforcement Directorate search of April 2026, and the resolution of the Infomerics rating watch.',
    'Whether the company begins to publish bookings and collections. That alone would change how the accounts can be read.',
    'Funding of the ₹3,000 cr data-centre plan: management says no new equity or debt; a fifth share sale would say otherwise.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: real assets and a real opportunity, at a price that leaves no room for the cash to be late or the data centres to be slow',
  blocks: [
    { callout: `**What you are buying:** ₹${ps(exists)} a share of things that exist today (money owed by buyers for work done ₹${ps(NB.owed.v)}, buildings earning rent ₹${ps(NB.rentOp.v)}, net cash ₹${ps(NB.cash.v)}), plus a future we value at ₹${n0(navPs - exists / SH)}: homes still to be built and sold in the township ₹${ps(homesFuture)}, new rented buildings ₹${ps(NB.rentNew.v)}, data centres ₹${ps(NB.dc.v)}.` },
    { callout: `**What you are paying:** ₹${n0(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own history and its peers, and ${n0((price / navPs - 1) * 100)}% above our asset value of ₹${n0(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock is worth more)', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Data centres fill as fast as they are built', 'Medium', `On management's numbers our asset value is ₹${n0(sMgmt.t)} (${sMgmt.rating}); at Motilal Oswal's value for the business, ₹${n0(sMosl.t)} (${sMosl.rating}). Needs handover to catch up with construction and cloud to sell at the stated price`],
      ['The market does not mark Anant Raj down with other developers', 'Medium to high', `With no sector adjustment the multiple is ${n2(sNoSec.m)}x and the value ₹${n0(sNoSec.t)} (${sNoSec.rating}); with the peers' five-year move, ₹${n0(s5y.t)} (${s5y.rating}). A stock seen as a data-centre company may not follow realty`],
      ['The multiple of the last twelve months holds', 'Medium', `₹${n0(sL12.t)} (${sL12.rating})`],
      ['The demerged data-centre company lists at a high value', 'Medium', 'Not a cash flow, so not in our numbers; it could keep the combined price above our target for some time'],
      ['Collections catch up', 'Medium', `If The Estate Residences is handed over on time from ${R.gh1.completion} and FY27 cash flow is close to profit, the accounting flag turns green and the discount we apply in our own minds to the book goes away. It does not change the target`],
      ['Land in Delhi gets a plan or a buyer', 'Low to medium', `Not in our asset value. At ₹10 cr an acre it adds about ₹${n0(find('Delhi land').t - SENS_NAV[0].t)} a share`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Buyers pay late, or unbilled revenue has to be written down', 'Low to medium', `₹${n0(owedG)} cr is owed, net of advances: ₹${ps(owedG)} a share of a book of ₹${n0(A.bvps[b])}. A 10% shortfall is ₹${n0(owedG * 0.1 / SH)} a share`],
      ['Data-centre handover stays slow or cloud prices fall', 'Medium', `25% less revenue at a 60% margin: asset value ₹${n0(sDcLow.t)}. At the money put in so far: ₹${n0(sBook.t)}`],
      ['The window of the rule as first written is the right one', 'Medium', `Median since April 2021 with peers' five-year move: ${n2(MULT_RULE.base)}x, ₹${n0(sRule.t)} (${chg(sRule.up)})`],
      ['Gurugram luxury demand turns', 'Medium', `Sales in the Delhi region were already falling in number in mid-2026. Prices 10% lower: asset value ₹${n0(sPx.t)}. The unnamed part of the township at nil: ₹${n0(sLand0.t)}`],
      ['Another share sale', 'Medium', `Four in under two years. The ₹${n0(DC.capexPlanFy27Fy28)} cr data-centre plan relies on ₹2,000 cr of cash from a homes business whose operations used ₹${n0(-f26.cf.cfo)} cr in FY26`],
      ['An adverse outcome of the Enforcement Directorate search', 'Unknown', 'The company said the officials sought information on the past sale of investments in an associate company. No finding had been published by 30 September 2026. We cannot size this'],
      ['The tax rate returns to normal faster than we assume', 'Medium', `FY26 16.4%; we assume 21-23%; the standard rate is 25.17%. Each point is about ₹${n0(F.pbt[1] / 100)} cr of FY28E profit`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** The stock needs ${n2(pbForHold)} times September 2028 book to be a HOLD on our rule and ${n2(pbForBuy)} times to be a BUY; our derived multiple is ${n2(MULT.base)} and the price pays ${n2(pbImplied)}. Four of the ten alternative multiples we show give a HOLD.`,
      `**What would change the rating:** on our target, the stock becomes a HOLD below ₹${n0(sellAbove)} and a BUY below ₹${n0(buyBelow)}.`,
      '**This is a view on price and on evidence, not a claim that anything is wrong.** The land is real, the homes sell, and the data centres are earning more each quarter. Our point is that the price needs the buyers\' money to arrive, the data centres to fill and the market to keep paying a multiple its peers have lost, and the company gives outside investors fewer numbers to check these than the other developers we cover.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Profit and cash, FY24-FY26', v: `₹${n0(pat3)} cr`, d: `of net profit; cash from operations minus ₹${n0(-cfo3)} cr` }, { k: 'Owed by buyers, net', v: `₹${n0(owedG)} cr`, d: `${n0(owedG / B26.equityOwners * 100)}% of equity at March 2026` }, { k: 'Data-centre revenue, Q1FY27', v: `₹${n0(q1.dcRevenue)} cr`, d: `₹${n0(SQ[0].dcRev)} cr a year earlier; ${DC.operationalMw} MW built` }, { k: 'Forward P/B', v: `${n2(pbNowFwd)}x`, d: `median since Apr-2023 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Revenue booked over time', 'Revenue and cost of a home are booked in step with construction, not when the buyer pays or when the home is handed over.'], ['Unbilled revenue', 'Revenue already booked for work done that has not yet been billed to the buyer under the payment plan.'], ['Customer advances', 'Money buyers have paid ahead of the work booked.'],
  ['Bookings (pre-sales)', 'The value of homes buyers agreed to buy in a period. Anant Raj does not publish it.'], ['Collections', 'Cash received from buyers in a period. Anant Raj does not publish it.'], ['Cash flow from operations', 'Cash the business brought in or used in a year, before investment and financing; from the audited cash-flow statement.'],
  ['MW of IT load', 'The electrical power a data centre can supply to customers\' computers; the usual measure of its size.'], ['Colocation', 'The customer puts its own servers in the data centre and pays rent for space, power and cooling.'], ['Cloud (IaaS)', 'The operator owns the servers and sells computing and storage by use.'], ['Operational / handed over', '"Operational" capacity is built and powered. It earns revenue only once handed over to a paying customer.'],
  ['Sum of parts (NAV)', 'Net asset value: each business valued separately on its own cash flows or rent, added up, less debt.'], ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'],
  ['Cap rate', 'Capitalisation rate: a year\'s rental profit divided by the value of the building. A lower rate means a higher value.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['QIP', 'Qualified institutional placement: a sale of new shares to institutions.'], ['Warrants', 'Rights to buy new shares at a fixed price; here issued to a promoter entity and converted in March 2025.'],
  ['Demerger', 'Splitting a business into a separate company whose shares are given to the existing shareholders.'], ['Enforcement Directorate (ED)', 'The central agency that investigates foreign-exchange and money-laundering offences.'], ['Rating watch', 'A credit-rating agency\'s notice that a rating may change once an event becomes clearer.'], ['Crisil, Infomerics, ICRA', 'Indian credit-rating agencies.'],
  ['RERA', 'The real-estate regulator; a project must be registered with it before homes can be sold.'], ['Sector 63A', 'The part of Gurugram, on the Golf Course Extension Road, where Anant Raj Estate is.'], ['EBITDA', 'Profit before interest, tax and depreciation. The company\'s own figure includes other income; ours does not.'], ['MoU', 'Memorandum of understanding: a statement of intent, not a contract.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.datacentres, P4.land, P4.rent, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY26': `Booked as homes are built. Data centres ₹${n0(f26.dc.revenue)} cr of it.`, 'pat@FY26': `Tax only ${n1((f26.currentTax + f26.deferredTax) / f26.pbt * 100)}% of profit. Cash from operations was minus ₹${n0(-f26.cf.cfo)} cr.`, 'pat@FY21': 'Near zero: 0.4% on equity. Our valuation window starts after the recovery.',
    'netWorth@FY26': `Includes ₹${n0(C.shareIssues[3].amount)} cr of new shares sold in October 2025.`, 'netWorth@FY24': 'Includes ₹525 cr of new shares sold in January and March 2024.',
    'sales@Q1FY27': `Real estate ₹${n0(SQ[4].reRev)} cr (${n0((1 - SQ[4].reRev / SQ[0].reRev) * 100)}% lower on a year earlier); data centres ₹${n0(q1.dcRevenue)} cr.`, 'pat@Q1FY27': `Tax rate ${n1(q1.taxRatePct)}%.`,
    'sales@FY28E': 'Data centres ₹800 cr of it; management\'s own figure is higher.', 'pat@FY29E': 'Data centres provide more than half of operating profit; depends on capacity being handed over.',
  } };

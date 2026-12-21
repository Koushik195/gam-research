// IRB report, part B: merges IRB.part2-6.js (built on IRB.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note (street SOTP -> house P/B, peer set): top of IRB.ctx.js.
const X = require('./IRB.ctx');
const P2 = require('./IRB.part2'), P3 = require('./IRB.part3'), P4 = require('./IRB.part4'), P5 = require('./IRB.part5'), P6 = require('./IRB.part6');
const { C, D, N, F, V, SC, SG, n0, n1, n2, chg, price, SH, mcap, rating, buyBelow, sellAbove, ruleText, HPB, PB5, PB5_CONS, MULT, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForHold, pbForBuy, medTp, nBuy, ST, cashPbt26, nowFwd } = X;
const q1 = C.q1fy27, f26 = C.fy26, f25 = C.fy25, B = C.balance26, T = C.tolls, P = C.portfolio, NB = N.now.by, navPs = N.now.navPs, SA = SG.annual;
const sCons = SENS_PB[1], sAdj = SENS_PB[4], sNoF = SENS_PB.find(s => s.name.startsWith('No sector')), sL12 = SENS_PB.find(s => s.name.startsWith('Last twelve')), find = k => SENS_NAV.find(s => s.name.includes(k)), sT20 = find('20% below'), sRecv = find('receivable'), sRoll = find('rolled');
const mpShare = T.mumbaiPune[3] / (T.mumbaiPune[3] + T.ahmedabadVadodara[3]) * 100, trustPlus = NB.trust.gross + NB.pub.gross + NB.recv.gross;

const cover = {
  headline: 'India\'s largest toll-road group at about book value; the book is mostly a valuer\'s estimate, so the margin of safety is thin',
  lead: `IRB owns two toll roads outright, 51% of a private road trust with GIC and Cintra, about 17% of a listed one, and the contract to build and maintain all ${n0(P.laneKm.total)} lane-km of them. Group toll collection grew ${q1.tollGrowthGroup}% in Q1FY27 and cash from the trusts trebled. But ₹${n0(f26.fvGain)} cr of FY26 revenue was an unrealised rise in the trust's estimated value, and the larger of the two owned roads reverts in April 2030. The market has paid a median ${n2(HPB.med)} times forward book for IRB since April 2021; a widened peer set of construction and power companies now trades ${n1(-PB5.f)}% below its own five-year norm. Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr1}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Our own count of the assets gives ₹${n1(navPs)}. The rating depends on the choice of peers, which we flag: bull {{scen.bull.tp|inr1}}, bear {{scen.bear.tp|inr1}}.`,
  arguments: [
    { h: 'The roads are doing well', p: `Group gross toll was ₹${n0(q1.tollTotal)} cr in Q1FY27 against ₹${n0(q1.tollTotalQ1fy26)} cr, and ₹${n0(T.aug2026.group)} cr in August 2026 (+${T.aug2026.growthPct}%), helped by new roads. Every road in both trusts is now operating. Distributions to IRB were ₹${n0(q1.distTotalIrb)} cr in the quarter against ₹${n0(SG.quarterly[0].distIrb)} cr a year earlier.` },
    { h: 'Reported profit is mostly a valuation', p: `FY26 profit before tax and exceptional items was ₹${n0(f26.pbtBeforeExc)} cr; without the fair-value gain it was ₹${n0(cashPbt26)} cr. Current tax was ₹${n0(f26.currentTax)} cr of a ₹${n0(f26.tax)} cr charge. This is why we value the stock on book value and check the assets, not on earnings.` },
    { h: 'You are buying the trusts, with debt on top', p: `The trust units at our values and the ₹${n0(B.receivableFromTrust)} cr the Private InvIT owes IRB come to ₹${n0(trustPlus)} cr, more than the market value of ₹${n0(mcap)} cr. Mumbai-Pune, ${n0(mpShare)}% of toll on the owned roads, ends in April 2030. Net debt is ₹${n0(q1.netDebt)} cr, with ₹${n0(B.deferredPremium + B.interestOnDeferredPremium)} cr more owed to NHAI.` },
    { h: 'A BUY by rule, a HOLD on narrower peers', p: `Judged against construction peers alone, the same method gives ₹${n1(sCons.t)} (${sCons.rating}). With the pre-2024 books restated for the revaluation it gives ₹${n1(sAdj.t)} (${sAdj.rating}). All ${ST.length} broker targets we found are higher than ours (median ₹${n0(medTp)}), on discounted cash flows we could not rebuild.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): distributions from the two trusts, the Private InvIT\'s net asset value per unit, and net debt.',
    'Monthly toll collection updates: whether growth on Mumbai-Pune and Ahmedabad-Vadodara holds above 10%.',
    'Outcome of the TOT-20, 21 and 22 bids, postponed to late August 2026; no dated outcome found by our as-of date.',
    'Completion of the sale of Solapur-Yedeshi and Chittorgarh-Gulabpura to the Public InvIT (enterprise value ₹4,605 cr): the price tests the Private InvIT\'s carrying values.',
    'The toll tariff revision on 1 April 2027, which management expects to be higher than the 2.5% of April 2026.',
    'Any decision by the Maharashtra authorities on the Mumbai-Pune concession after April 2030.',
    'Collection of the receivable from the Private InvIT, and the merger of nine subsidiaries into the parent approved by the board in August 2026.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good roads, a price close to book, and a book value that has to be taken partly on trust',
  blocks: [
    { callout: `**What you are buying:** book value of ₹${n2(B.equity / SH)} a share. Inside it: trust units worth ₹${n1((NB.trust.gross + NB.pub.gross) / SH)} a share at our values, a receivable from the trust of ₹${n1(NB.recv.gross / SH)}, a service business we value at ₹${n1(NB.cons.gross / SH)}, and two toll roads and all the company's debt, which together are a net liability in book terms.` },
    { callout: `**What you are paying:** ₹${n2(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own history and its peers, and ${n0((1 - price / navPs) * 100)}% below our adjusted book of ₹${n1(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock is worth less)', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market judges IRB as a contractor', 'Medium', `Construction peers alone: ₹${n1(sCons.t)} (${sCons.rating}). The last twelve months of trading alone: ₹${n1(sL12.t)} (${sL12.rating})`],
      ['The Private InvIT is worth less than the valuer says', 'Medium', `NAV 20% lower takes our adjusted book to ₹${n1(sT20.t)} (${sT20.rating}), and would bring fair-value losses through reported profit`],
      ['Claims are not paid', 'Medium', `Half the receivable lost: adjusted book ₹${n1(sRecv.t)} (${sRecv.rating})`],
      ['Mumbai-Pune is not renewed and nothing replaces its cash', 'High that it ends; unknown what follows', 'Outside our forecast period. Toll revenue on the owned roads would fall by about two-thirds in FY31 and the path to nil net debt would depend on the trusts alone'],
      ['Aggressive bidding', 'Medium', 'A TOT won at too high a price lowers the trust\'s value over time; IRB bears 51% of it'],
      ['Interest rates or the rupee', 'Low to medium', `A higher discount rate cuts the trust's NAV; US$${B.usdNotesUsdMn} million of notes are hedged but must be refinanced or repaid from ${B.usdNotesFirstRepayment}`],
      ['The multiple returns to FY22-FY23 levels', 'Low to medium', `Bear case: ${n2(MULT.bear)}x, ₹${n1(SC.bear.tp)} (${chg(SC.bear.upside)})`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it better', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Distributions keep rising and the market pays its own median multiple again', 'Medium', `At its own median multiple with no sector adjustment: ₹${n1(sNoF.t)} (${sNoF.rating}). Bull case: ${n2(MULT.bull)}x, ₹${n1(SC.bull.tp)} (${chg(SC.bull.upside)})`],
      ['Trust NAV keeps compounding', 'Medium to high', `One more year at 6%: adjusted book ₹${n1(sRoll.t)}. Management says mature roads gain 6-8% a year`],
      ['New TOT wins', 'Medium', 'More O&M revenue for IRB and a larger trust; not in our forecasts'],
      ['Mumbai-Pune is won again on fair terms', 'Unknown', 'Would extend the main cash source beyond 2030; we give it no value'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr1}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** It needs ${n2(pbForBuy)} times September 2028 book to be a BUY on our rule; our derived multiple is ${n2(MULT.base)}. On construction peers alone, or with the old books restated, it is a HOLD.`,
      `**What would change the rating:** on our target, the stock is a BUY below ₹${n1(buyBelow)}, a HOLD up to ₹${n1(sellAbove)} and a SELL above that.`,
      '**What we would watch instead of EPS:** group toll growth each month, cash received from the trusts each quarter, the Private InvIT\'s NAV per unit, and net debt.',
      '**Who this suits.** An investor who is comfortable owning road assets through a leveraged holding company, and who accepts that the return for now comes as rising book value more than as cash.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Group toll, Q1FY27', v: `₹${n0(q1.tollTotal)} cr`, d: `+${q1.tollGrowthGroup}% on a year earlier` }, { k: 'FY26 pre-tax profit', v: `₹${n0(f26.pbtBeforeExc)} cr`, d: `₹${n0(cashPbt26)} cr without the fair-value gain` }, { k: 'Forward P/B', v: `${n2(nowFwd)}x`, d: `median since Apr-2021 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Adjusted book', v: `₹${n1(navPs)}`, d: `Private InvIT ₹${n1(NB.trust.gross / SH)} a share of assets` }, { k: 'Target', v: '{{dcf.tp|inr1}}', d: 'bull {{scen.bull.tp|inr1}} · bear {{scen.bear.tp|inr1}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['InvIT', 'Infrastructure investment trust: a vehicle that owns operating assets such as roads and pays most of its cash to unit holders.'], ['Private InvIT', 'IRB Infrastructure Trust, unlisted: IRB 51%, GIC and Cintra the rest.'], ['Public InvIT', 'IRB InvIT Fund, listed on the exchanges; IRB holds about 17%.'],
  ['TOT', 'Toll-operate-transfer: the company pays a lump sum for the right to toll a finished road for a fixed period.'], ['BOT', 'Build-operate-transfer: the company builds the road and collects toll for the concession period.'], ['HAM', 'Hybrid annuity model: the government pays for the road in instalments; the company takes no traffic risk.'],
  ['Concession', 'The contract giving the right to toll a road for a set number of years, after which the road returns to the authority.'], ['Premium (to NHAI)', 'A yearly payment a concession holder agreed to make to the highways authority. Ahmedabad-Vadodara\'s was partly deferred, with interest.'], ['NHAI', 'National Highways Authority of India.'],
  ['Lane-km', 'Length of road multiplied by the number of lanes.'], ['O&M', 'Operation and maintenance of a road, including toll collection.'], ['EPC', 'Engineering, procurement and construction: building for a fixed price.'],
  ['Fair-value gain', 'A rise in the estimated value of an asset, booked as income though no cash is received.'], ['NAV per unit', 'Net asset value per trust unit: the valuer\'s estimate of the roads\' value less the trust\'s debt, divided by units.'], ['Distribution', 'Cash paid by a trust to its unit holders: interest, dividend or return of capital.'],
  ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'], ['Adjusted book', 'Reported book value with the trust units, the construction arm and the listed stake restated at our values.'],
  ['Net debt (company definition)', 'Bank and bond debt less cash and hedge assets; excludes premium owed to NHAI.'], ['EBITDA', 'Profit before interest, tax and depreciation.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.roads, P3.trusts, P4.construction, P4.moat, p.financials, P4.quality, p.balance, P4.allocation, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY25': `Includes ₹${n0(f25.fvGain)} cr of unrealised fair-value gain (from December 2024).`, 'sales@FY26': `Includes ₹${n0(f26.fvGain)} cr of unrealised fair-value gain; contract revenue fell ${n0((1 - f26.contractRevenue / f25.contractRevenue) * 100)}%.`,
    'otherIncome@FY25': `Includes the one-off ₹${n0(f25.exceptional)} cr gain on moving the trust stake to fair value.`, 'pat@FY25': `₹${n0(f25.pat - f25.exceptional)} cr before the one-off gain.`, 'pat@FY26': `Profit before tax without the fair-value gain: ₹${n0(cashPbt26)} cr.`,
    'netWorth@FY22': '₹5,347 cr of new shares issued to Cintra and GIC.', 'netWorth@FY25': 'Raised by the December 2024 revaluation of the trust stake.',
    'sales@Q1FY27': `InvIT segment ₹${n0(q1.seg.invit[0])} cr booked; ₹${n0(q1.distTotalIrb)} cr of cash received from the trusts.`, 'interest@Q1FY27': `Includes a one-off ₹${n0(q1.financeOneOff)} cr refinancing cost.`,
    'sales@FY27E': 'Construction falls; toll and InvIT income rise.', 'pat@FY27E': 'Lower interest after refinancing and repayments.', 'dep@FY27E': 'Engine applies one flat rate; see Our forecasts.',
  } };

// Godrej Properties report, part B: merges GODREJPROP.part2-6.js (built on GODREJPROP.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Consolidated.
const X = require('./GODREJPROP.ctx');
const P2 = require('./GODREJPROP.part2'), P3 = require('./GODREJPROP.part3'), P4 = require('./GODREJPROP.part4'), P5 = require('./GODREJPROP.part5'), P6 = require('./GODREJPROP.part6');
const { C, D, A, F, V, n0, n1, n2, pc1, price, b, rating, buyBelow, sellAbove, ruleText, HPB, HPB_NEU, MULT, PB5, pbNowFwd, pbTrail, bvSep28, NAV, NAV_MOSL, medTp, LIVE, pbForBuy, pbForSell, up, BOB } = X;
const q1 = C.q1fy27, f26 = C.fy26, G = C.guidance, H = C.history6y, O = D.ownership, gain = f26.otherIncomeSplit.fairValueGainOnAcquiringControl;
const find = k => P6.ROWS.find(s => s.k.includes(k)), sRule = find('rule with no adjustment'), sL12 = find('Last twelve months'), sPost = find('Since the share issue'), sNow = find('no change in multiple'), sLow = find('20% below'), sNav = find('NAV at 1.0x'), sBob = find('BOB Capital');
const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

const cover = {
  headline: 'India\'s largest seller of homes near its lowest multiple of book in five years: a BUY, with the profit still to be proven',
  lead: `Godrej Properties sold homes worth ₹${n0(H.bookingValue[5])} cr in FY26, five times the FY21 figure, and has ₹${n0(f26.unrecognisedRevenue)} cr of sold homes still to be booked as revenue. Its reported profit says little yet: of ₹${n0(f26.pbtBeforeExceptional)} cr before tax in FY26, ₹${n0(gain[0])} cr was a non-cash gain on buying out partners, and audited operating cash flow has been negative for seven years. Brokers value the company on its assets with a premium; we cannot rebuild a history of that, so we use the market's own record: a median ${n2(HPB_NEU.med)} times forward book since 2021 once the December 2024 share issue is put on a like-for-like basis, ${n2(MULT.base)} times after the sector adjustment. On Sep-28E book of ₹${n0(bvSep28)} that gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock fell 20% in the eight weeks to 30 September. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The sales are real and spread across five cities', p: `Booking value grew ${n0((Math.pow(H.bookingValue[5] / H.bookingValue[0], 0.2) - 1) * 100)}% a year from FY21 to FY26 and ${q1.bookingValueYoYPct}% in Q1FY27. The largest region is 30% of sales. Management guides to ₹${n0(G.fy27.bookingValue)} cr in FY27 and collected ₹${n0(H.collections.FY26)} cr from customers in FY26.` },
    { h: 'The profit is not yet real', p: `Before other income the business made an operating loss of ₹${n0(-A.ebitda[b])} cr in FY26. ${n0(gain[0] / f26.pbtBeforeExceptional * 100)}% of profit before tax was a re-measurement gain; ${n0(f26.financeCostToInventory / f26.financeCostGross * 100)}% of finance cost went into inventory. We score accounting RED for the quality of profit, not for honesty: the audit is clean.` },
    { h: 'FY28 is the test', p: `The accounts say ₹${f26.unrecognisedNext1to2y} cr of sold homes will be booked within two years. We forecast ₹28,000 cr over FY27-FY28 and net profit of ₹${n0(F.pat[1])} cr in FY28E, a ${n1(F.roe[1])}% return on equity against management's target of 20%. Net debt has risen to ₹${n0(q1.netDebt)} cr.` },
    { h: 'The price already assumes little', p: `At ₹${n0(price)} the stock is at ${n2(pbNowFwd)} times next year's book, ${n2(price / NAV.navPs)} times our no-premium NAV of ₹${n0(NAV.navPs)}, and ${n0((1 - price / 2595) * 100)}% below the price institutions paid in December 2024. The promoters bought 5% in FY26. Every reading of the stock's own multiple gives BUY; NAV alone does not.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Operating profit before other income (₹ cr)', 'ebitda', 'num'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'RED' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 results (due by mid-November 2026): booking value against the ₹${n0(G.fy27.bookingValue)} cr guided for FY27 (₹${n0(q1.bookingValue)} cr done in Q1), and whether other income again carries the profit.`,
    `Deliveries: ${G.fy27.deliveriesMsf} million square feet guided for FY27, ${q1.deliveriesMsf} million delivered in Q1. Most of the year's revenue will again fall in the March 2027 quarter.`,
    `Spending on new projects: ₹${n0(q1.businessDev.value)} cr of booking value was added in Q1 against ₹${n0(G.fy27.businessDev)} cr guided for the year. A second year far above guidance would mean more debt.`,
    'Net debt at each quarter-end, and any sign of a new share sale.',
    'The result of the shareholder vote on the executive chairperson\'s FY26 pay, which we have not seen.',
    'FY28 handovers: the first full year in which the large company-owned projects sold since FY24 reach the accounts.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong franchise at a low price, bought on trust that sales will become profit',
  blocks: [
    { callout: `**What you are buying:** the largest seller of new homes in India, with ₹${n0(f26.unrecognisedRevenue)} cr of homes sold and not yet booked, an AA+ rating and owners who are adding to their stake. Reported profit of ₹${n0(A.pat[b])} cr in FY26 was mostly accounting gains; we expect ₹${n0(F.pat[0])} cr in FY27E and ₹${n0(F.pat[2])} cr by FY29E from handing over homes.` },
    { callout: `**What you are paying:** ₹${n0(price)}, which is ${n2(pbTrail)} times March 2026 book, ${n2(pbNowFwd)} times FY28E book, ${n1(price / F.eps[1])} times FY28E earnings and ${n2(NAV.pnav)} times our NAV.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market keeps paying today\'s multiple of book', 'Medium', `At ${n2(pbNowFwd)} times, Sep-28E book is worth ₹${n0(sNow.t)} (${sNow.rating}). The return would then be only the growth in book`],
      ['Handovers slip or margins disappoint in FY28', 'Medium', `Profit 20% below our forecast gives ₹${n0(sLow.t)} (${sLow.rating}) at the base multiple, because most of Sep-28E book already exists. The larger damage would be to the multiple: our bear case is {{scen.bear.tp|inr}}`],
      ['The market values the company on what it has in hand', 'Medium', `Our NAV with no premium is ₹${n0(sNav.t)} (${sNav.rating}); with a broker's discount rate and 15% premium ₹${n0(NAV_MOSL.navPs)}`],
      ['More land, more debt, another share sale', 'Medium', `Net debt rose ₹${n0(q1.netDebt - f26.netDebtFy25)} cr in fifteen months. A new issue below ₹2,595 would dilute holders at a lower multiple of book than the last one`],
      ['Housing demand weakens', 'Low to medium', 'Buyers are mostly salaried professionals; brokers flag job worries and interest rates. Prices are already rising only in low single digits'],
      ['Book value contains gains that do not turn into cash', 'Low to medium', `₹${n0(gain[0] + gain[1])} cr of re-measurement gains in two years sit in inventory. If those projects sell for less than the fair values used, book would be written down`],
      ['Governance slips', 'Low', 'No independent chair; pay above the statutory limit in FY26; the chairperson is taking on the group as well'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Handovers arrive on management\'s schedule', 'Medium', `About ₹40,000 cr of booking value in FY27-FY28 against our ₹28,000 cr of revenue. Consensus EPS for FY28E is ₹${BOB.consensusEps.FY28E}; ours is ₹${n1(F.eps[1])}`],
      ['Reported return on equity reaches 20% in FY28', 'Low to medium', `We forecast ${n1(F.roe[1])}%. On BOB Capital's higher book value our multiple gives ₹${n0(sBob.t)}`],
      ['The market goes back to the unadjusted multiple', 'Low', `The rule with no adjustment for the share issue gives ₹${n0(sRule.t)}`],
      ['Operating cash flow covers land spending', 'Medium', 'Management guides to positive free cash flow by FY28. It would end the need for new capital'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**How robust:** ${P6.flips} of ${P6.ROWS.length - 1} alternative calculations give a different rating, and none of them is a different reading of the stock's own multiple history. BUY needs the market to pay ${n2(pbForBuy)} times Sep-28E book or more; below ${n2(pbForSell)} times it is a SELL. Our figure is ${n2(MULT.base)} times; today's is ${n2(pbNowFwd)}.`,
      `**What would change the rating:** on our target, the stock is a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}. At ₹${n0(price)} it is ₹${n0(buyBelow - price)} inside BUY.`,
      `**Against the street:** the median of ${LIVE.length} broker targets after the June quarter is ₹${n0(medTp)}, set when the stock was at ₹2,034. Ours is ${n0((V.tp / medTp - 1) * 100)}% higher. Our forecasts are below consensus; the difference is the multiple, which we take from five years of history and brokers have been cutting.`,
      '**Size the position for the accounting.** A BUY with a RED accounting flag is a bet that sold homes become reported profit in FY28. Watch audited cash flow, deliveries and other income each quarter; if other income is still most of profit a year from now, the case is failing.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Booking value, FY26', v: `₹${n0(H.bookingValue[5])} cr`, d: `guidance ₹${n0(G.fy27.bookingValue)} cr for FY27` }, { k: 'Sold, not yet booked', v: `₹${n0(f26.unrecognisedRevenue)} cr`, d: 'fifteen times FY26 revenue' }, { k: 'Buy-out gains in FY26 profit', v: `${n0(gain[0] / f26.pbtBeforeExceptional * 100)}%`, d: `₹${n0(gain[0])} cr of ₹${n0(f26.pbtBeforeExceptional)} cr before tax` },
      { k: 'Forward P/B', v: `${n2(pbNowFwd)}x`, d: `like-for-like median ${n2(HPB_NEU.med)}x since 2021` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Booking value (pre-sales)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages and revenue is booked at handover.'], ['Collections', 'Cash received from buyers in a period.'], ['Economic interest', 'The share of a project\'s sales that belongs to the company after partners\' and landowners\' shares.'],
  ['Joint venture / joint development', 'A project shared with a landowner or investor. The partner provides land or money and takes a share of sales or profit.'], ['Development management', 'Building and selling a project on someone else\'s land for a fee.'], ['Gain on taking control', 'When the company buys a partner out of a joint venture, the whole project is re-valued at fair value and the uplift is booked as income. No cash is received.'],
  ['Imputed profit', 'Management\'s estimate of what the homes sold in a year will earn once built. Not audited.'], ['Operating cash flow (company definition)', 'Collections less construction and project costs, before interest, tax and land for new projects.'], ['Cash flow from operations (audited)', 'The figure in the cash-flow statement; it treats land and approval payments as operating spending.'],
  ['Interest added to project cost', 'Interest on money borrowed for a project is added to inventory and charged to profit only when the homes are handed over.'], ['NAV', 'Net asset value: the present value of what the projects should earn, less debt.'], ['P/B', 'Share price divided by book value per share.'],
  ['Forward P/B', 'Share price divided by the book value per share expected at the end of the next full fiscal year.'], ['Like-for-like (adjusted) P/B', 'Forward P/B with the ₹6,000 cr raised in December 2024 added to market value and book for earlier dates, so all dates are on the same capital base.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'],
  ['Book value', 'Shareholders\' equity in the balance sheet. Land and unfinished homes are in it at cost; projects bought out from partners at fair value.'], ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors.'], ['Occupancy certificate', 'The local authority\'s permission to occupy a finished building; revenue is booked after it.'],
  ['MMR / NCR', 'Mumbai Metropolitan Region; National Capital Region (Delhi, Gurugram, Noida and nearby).'], ['msf', 'Million square feet.'], ['RERA', 'The 2016 law regulating home builders; it ring-fences buyers\' money in each project.'], ['AA+ (Stable)', 'A credit rating one step below the highest, with no change expected.'], ['Section 197', 'The part of the Companies Act that caps directors\' pay as a share of profit unless shareholders approve more.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.conversion, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY21': 'Loss in the pandemic year; booking value was ₹6,725 cr.', 'otherIncome@FY25': `Includes ₹${n0(gain[1])} cr of gains on taking control of joint ventures.`, 'netWorth@FY25': '₹6,000 cr of new shares sold to institutions in December 2024.',
    'sales@FY26': `Homes handed over ₹${n0(f26.revSplit.saleOfRealEstate[0])} cr. Booking value was ₹${n0(H.bookingValue[5])} cr.`, 'otherIncome@FY26': `Includes ₹${n0(gain[0])} cr of gains on taking control of joint ventures; no cash received.`, 'ebitda@FY26': 'After ₹2,599 cr of employee, selling and other costs charged as spent.',
    'pat@FY26': `Audited cash flow from operations was −₹${n0(-f26.cfo)} cr.`, 'pat@Q1FY27': `Down 42%; other income was ₹${n0(q1.otherIncome)} cr against an operating loss.`, 'sales@Q4FY26': 'Two-thirds of the year\'s revenue: handovers bunch in the last quarter.',
    'pat@FY27E': 'We assume no buy-out gains after the first quarter.', 'sales@FY28E': 'Management expects the "major bump" in handovers in FY28; we take about 25% less than the accounts indicate for FY27-FY28.', 'bvps@FY28E': 'Sep-28E book, the base for our target, is the average of FY28E and FY29E.',
  } };

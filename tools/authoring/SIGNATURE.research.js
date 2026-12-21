// Signatureglobal report, part B: merges SIGNATURE.part2-6.js (built on SIGNATURE.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Consolidated.
const X = require('./SIGNATURE.ctx');
const P2 = require('./SIGNATURE.part2'), P3 = require('./SIGNATURE.part3'), P4 = require('./SIGNATURE.part4'), P5 = require('./SIGNATURE.part5'), P6 = require('./SIGNATURE.part6');
const { C, D, N, n0, n1, n2, chg, price, rating, buyBelow, sellAbove, ruleText, MULT, OWN, PBF, PS, eeSep28, psSep28, mForBuy, mForHold, mImplied, medTp, ndNow, mcap, tpOf, rnd5 } = X;
const Q = C.q1fy27, G = C.guidance, f26 = C.fy26, DB = C.debt, H = D.evHistory, now = N.now;
const find = k => P6.S.find(s => s.name.includes(k));
const sToday = find('Today\'s multiple'), s12 = find('Last 12 months'), sFlat = find('Pre-sales flat'), sM30 = find('Embedded margin 30%'), sNav = find('Our NAV at 1.0x'), sNoFwd = find('NAV without'), sLq = find('Lower quartile'), sGuid = find('management guidance'), sExIss = find('Godrej');

const cover = {
  headline: 'Sales have stalled and guidance has been missed, but the price now pays for less than the company already sells',
  lead: `Signatureglobal builds homes in Gurugram. It sold ₹${n0(f26.preSales)} cr of them in FY26, down 20%, after promising ₹${n0(G.fy26PreSalesGuidanceOriginal)} cr; the share price has more than halved from its 2024 peak. Reported profit is no guide: revenue is booked three to four years after the sale. Like the brokers, we value the profit embedded in a year of sales. The market has paid a median ${n2(OWN.med)} times that since January 2024 and pays ${n2(OWN.now)} times now. Adjusted for the fall in other developers' valuations, ${n1(MULT.base)} times our Sep-28E figure, less debt, gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The price asks for very little', p: `Market value plus net debt is about ₹${n0(Math.round((mcap + ndNow) / 100) * 100)} cr. That is ${n2(OWN.now)} times the EBITDA embedded in our FY27 pre-sales forecast, the lowest since January 2024, and our forecast is 10% below guidance. Even with pre-sales flat at the FY26 level for good, the rule gives ₹${n0(sFlat.t)}.` },
    { h: 'A large sold book stands behind it', p: `Buyers still owe about ₹${n0(DB.committedReceivables)} cr on homes already sold (CARE Ratings), against gross debt of about ₹${n0(DB.grossAug26)} cr. Net debt is ₹${n0(ndNow)} cr after RMZ paid ₹${n0(f26.rmzProceeds)} cr for half of an office site.` },
    { h: 'What can go wrong is specific', p: `One city, one road: more than half the value still to launch is in Sector 71. Homes now cost about ₹5 crore. Launches have run below plan for two years and no tower has yet been handed over, so the 35% margin is a forecast.` },
    { h: 'The rating depends on a re-rating', p: `At today's multiple with no change the value is ₹${n0(sToday.t)}, a ${sToday.rating}. Our own NAV, which counts only land in hand, is ₹${n0(now.navPs)}. The BUY needs the market to pay at least ${n2(mForBuy)}x Sep-28E embedded EBITDA; the price implies ${n2(mImplied)}x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    `Q2FY27 pre-sales and collections (results due by mid-November 2026). Q1 was ₹${n0(Q.preSales)} cr and ₹${n0(Q.collections)} cr against full-year targets of ₹${n0(G.fy27PreSales)} cr and ₹${n0(G.fy27Collections)} cr.`,
    'Two launches planned for the second half of FY27, around Diwali and in the fourth quarter, most likely both on the Southern Peripheral Road.',
    `Whether management keeps or cuts its FY27 guidance. We already assume ₹${n0(PS.FY27E)} cr of pre-sales.`,
    'First handovers from the township projects in FY28, and from the towers in FY28-29: the first test of the 35% margin.',
    `Land buying (₹${G.fy27LandSpend} cr planned for FY27) and what it does to net debt.`,
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap price on a business that has disappointed, with one-city risk',
  blocks: [
    { callout: `**What you are buying:** a Gurugram builder selling about ₹${n0(PS.FY27E)} cr of homes a year, with ₹${n0(DB.committedReceivables)} cr still due from buyers on homes already sold, land for about three more years of launches, and half of an office project with RMZ. On our numbers, book value plus the profit not yet booked on all of that is ₹${n0(now.navPs)} a share.` },
    { callout: `**What you are paying:** ₹${n1(price)} a share; about ₹${n0(Math.round((mcap + ndNow) / 100) * 100)} cr including debt. That is ${n2(OWN.now)} times the EBITDA embedded in this year's sales (median since January 2024: ${n2(OWN.med)}x) and ${n2(now.pnav)} times our NAV.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market keeps paying today\'s multiple', 'Medium', `No re-rating: value ₹${n0(sToday.t)} (${chg(sToday.up)}), a ${sToday.rating}. On the last twelve months' median the value is ₹${n0(s12.t)}`],
      ['Gurugram demand falls', 'Medium', `Bear case: pre-sales of ₹7,000 cr a year and a 32% margin at the lower-quartile multiple give {{scen.bear.tp|inr}}`],
      ['Launches slip again', 'Medium to high', `Launches were 63% of plan in FY26. Pre-sales flat at ₹${n0(H.preSales.FY26)} cr gives ₹${n0(sFlat.t)}`],
      ['Margins fall short of 35%', 'Medium', `At 30% the value is ₹${n0(sM30.t)}. No tower has been handed over yet, so the margin is untested`],
      ['Building stays slow', 'Medium', 'Collections follow construction. Slow building delays cash and revenue and raises debt while land spending doubles'],
      ['One location', 'Low to medium', 'More than half the unlaunched value is in Sector 71. A local glut or a rule change in Haryana hits the whole company'],
      ['The forecast margin is management\'s own', 'Always present', 'Embedded EBITDA is unaudited. If it proves optimistic, both the method and the brokers\' targets are too high'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['FY27 guidance is met', 'Low to medium', `On the guidance path the value is ₹${n0(sGuid.t)}; with the upper-quartile multiple, {{scen.bull.tp|inr}}`],
      ['Peers re-rate', 'Medium', `The peer factor takes a fifth off the multiple. Without Godrej Properties and Brigade, which raised equity, it is ${chg(PBF.exIss)} and the value ₹${n0(sExIss.t)}`],
      ['The RMZ project is valued separately', 'Low', `We keep the stake inside the multiple. Counted on top at book it adds ₹${n0(N.JV / X.SH)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**What would change the rating:** on our target, the stock stays a BUY below ₹${n0(buyBelow)} and becomes a SELL above ₹${n0(sellAbove)}. On the multiple, it is a BUY above ${n2(mForBuy)}x Sep-28E embedded EBITDA and a SELL below ${n2(mForHold)}x.`,
      `**Be honest about the cross-check.** Our NAV of ₹${n0(now.navPs)} and Motilal Oswal's of ₹1,000 are both below our target. The target pays for a continuing business, as the market has done since listing; the NAV does not. An investor who will pay only for land in hand has ${chg(sNav.up)} of upside, a ${sNav.rating}, and nothing if the unlaunched homes are left out (₹${n0(sNoFwd.t)}).`,
      '**Watch three numbers each quarter:** pre-sales (above ₹2,250 cr a quarter is our base), collections (the best sign that building is on time) and net debt.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EV / embedded EBITDA now', v: `${n2(OWN.now)}x`, d: `median ${n2(OWN.med)}x; base ${n1(MULT.base)}x` }, { k: 'Pre-sales, FY26', v: `₹${n0(f26.preSales)} cr`, d: `FY27E ₹${n0(PS.FY27E)} cr; guidance ₹${n0(G.fy27PreSales)} cr` }, { k: 'Still due from buyers', v: `₹${n0(DB.committedReceivables)} cr`, d: `net debt ₹${n0(ndNow)} cr` },
      { k: 'Our NAV per share', v: `₹${n0(now.navPs)}`, d: `price is ${n2(now.pnav)}x` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research; CARE Ratings' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (bookings)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['Handover accounting', 'Revenue and cost are booked only when the home is completed and handed to the buyer, often three to five years after the sale.'],
  ['Embedded EBITDA', 'The company\'s estimate of the operating profit it will eventually earn on the homes sold in a period: pre-sales times the expected project margin (35%). Unaudited.'], ['EV (enterprise value)', 'Market value of the shares plus net debt.'], ['Realisation', 'Average selling price per square foot.'],
  ['GDV', 'Gross development value: the total sales value of a project at planned prices.'], ['NAV', 'Net asset value. Here: book value plus the present value of after-tax profit not yet booked on projects and land in hand.'], ['Operating surplus', 'The company\'s term for collections less construction, selling, overhead and tax payments, before land and interest.'],
  ['Net debt (company definition)', 'Borrowings less all cash and bank balances, including money held in project escrow accounts.'], ['RERA account', 'A bank account required by the property regulator; 70% of buyers\' payments must be kept there and used only for that project.'], ['Affordable Housing Policy / DDJAY', 'Haryana state schemes for price-capped flats and for small plots and floors.'],
  ['P/B', 'Share price divided by book value per share.'], ['Sep-28E', 'Half of our FY28 and half of our FY29 estimate: the year a buyer twelve months from now would look ahead to.'], ['Half-turn', 'We round valuation multiples to the nearest 0.5x.'],
  ['Upper / lower quartile', 'The level that a quarter of past observations were above / below.'], ['JV', 'Joint venture: a company owned with a partner. Here, the 50:50 office project with RMZ.'], ['CARE A+', 'A credit rating from CARE Ratings; "A" means adequate safety, below AA and AAA.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.pipeline, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY24': 'First profit; IPO in September 2023 raised ₹603 cr of new money.', 'sales@FY25': 'Handovers double; pre-sales were ₹10,290 cr.',
    'sales@FY26': 'Handovers only. Pre-sales were ₹8,250 cr.', 'pat@FY26': 'Includes a ₹1,267 cr pre-tax gain on the RMZ joint venture; before it, profit before tax was ₹43 cr.', 'netWorth@FY26': 'Tripled by the same gain.',
    'sales@Q1FY27': 'Revenue ₹552 cr against pre-sales of ₹1,970 cr.', 'pat@Q1FY27': 'Loss of ₹17 cr: affordable homes sold below ₹6,000 a sq ft were handed over.', 'sales@FY27E': 'Below the ₹5,000 cr management guides to.', 'pat@FY29E': 'First towers reach handover.',
  } };

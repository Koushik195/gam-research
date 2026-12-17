// Embassy Developments report, part B: merges EMBDL.part2-6.js (built on EMBDL.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./EMBDL.ctx');
const P2 = require('./EMBDL.part2'), P3 = require('./EMBDL.part3'), P4 = require('./EMBDL.part4'), P5 = require('./EMBDL.part5'), P6 = require('./EMBDL.part6');
const { C, D, n0, n1, n2, price, sh, rating, buyBelow, sellAbove, ruleText, now, cur, mult, pnMed, facWin, tpAt, up, chg, multBull, navOf } = X;
const debt = cur.netDebt + cur.shDebt, Q = C.q1fy27, G = C.guidance, O = D.ownership;
const S = Object.fromEntries(P6.S.map(s => [s.name.replace(/\*/g, ''), s])), find = k => P6.S.find(s => s.name.includes(k));
const sNav = find('no premium'), sGdv = find('10% below'), sR15 = find('15%'), sR106 = find('10.6%'), sOh11 = find('11%'), sLand = find('Land bank'), sNoPlan = find('Planned');
const beMultHold = price * 0.95 / now.navPs, beMultBuy = price * 1.15 / now.navPs;

const cover = {
  headline: 'Good land and record sales, but the cash has not arrived and the price already pays for it',
  lead: `Embassy Developments is the old Indiabulls Real Estate, taken over by Bengaluru's Embassy group through a merger in January 2025. It sold ₹${n0(C.fy26.preSales)} cr of homes in FY26, its best year, and still lost ₹872 cr, because revenue is booked only at handover and debt of ₹${n0(debt)} cr costs about ${C.debt.avgCostPct}%. We value the projects at **₹${n1(now.navPs)} a share** after debt. Over the past year the market has paid a median ${n2(pnMed)} times that; adjusted for how other developers have moved, ${n2(mult)} times gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The range around this is wide: bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Sales are real; cash is late', p: `Pre-sales were ₹${n0(Q.preSales)} cr in Q1FY27 against ₹198 cr a year earlier. Collections were ₹${n0(Q.collections)} cr. Most new sales are in projects just started, where buyers pay as floors are built. Management wants collections at 50% of pre-sales in FY27; the industry runs near 70%.` },
    { h: 'Debt is expensive and still rising', p: `Net debt including shareholder loans rose from ₹3,640 cr to ₹${n0(debt)} cr in nine months. Interest is about ₹480 cr a year against gross profit of ₹125 cr in FY26. Management expects to refinance around March-April 2027. Until that happens the company borrows to build.` },
    { h: 'The price is above what we can count', p: `The stock trades at ${n2(now.pnav)} times our NAV. We count the land bank at nil and discount at 13.5%, so our NAV is cautious; at the 10.6% brokers use for large developers the stock would be worth ₹${n0(sR106.t)}. But more than half of our project value is in schemes not yet launched.` },
    { h: 'Owners are committed, and stretched', p: `The Embassy promoters bought at ₹111.51 and proposed ₹363 cr more at the same price in August 2026. They have also pledged ${O.pledgedPctOfPromoter}% of their holding. Blackstone is owed ₹${n0(C.debt.blackstone)} cr at ${C.debt.blackstoneRatePct}%, with interest added to the loan.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): pre-sales, collections and net debt. Four of the eleven FY27 launches were planned for the quarter.',
    `FY27 guidance: ₹${n0(G.fy27PreSalesOwn)} cr of own pre-sales and ₹${n0(G.fy27Collections)} cr of collections. Q1 delivered ₹${n0(Q.preSales)} cr and ₹${n0(Q.collections)} cr.`,
    'Refinancing of the debt, which management expects around March-April 2027. A lower rate is the fastest way to a higher NAV.',
    'Allotment and conversion of the promoter warrants (₹363 cr at ₹111.51), which were not allotted by 30 September 2026.',
    'Court rulings on the 78 acres at Kadugodi (KIADB) and any SEBI order on the 2023 notice.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a real turnaround in sales, not yet in cash, at a price that leaves little room',
  blocks: [
    { callout: `**What you are buying:** projects we value at ₹${n0(now.gross)} cr (₹${n1(now.gross / sh)} a share), of which the unlaunched FY28+ schemes are ₹${n0(now.parts.find(x => x.k === 'planned').pv)} cr; less ₹${n0(debt)} cr of debt (₹${n1(debt / sh)} a share). Plus a land bank and office assets we count at nil.` },
    { callout: `**What you are paying:** ₹${n1(price)}, or ${n2(now.pnav)} times our NAV of ₹${n1(now.navPs)}. The median over the past year is ${n2(pnMed)}x.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market stops paying a premium to NAV', 'Medium', `At 1.0x the value is ₹${n0(sNav.t)} (${chg(sNav.up)})`],
      ['Home prices fall 10% below plan', 'Low to medium', `Value ₹${n0(sGdv.t)} at the base multiple: costs are fixed, so the surplus falls much faster than prices`],
      ['The FY28+ projects slip or are not built', 'Medium', `Without them the value is ₹${n0(sNoPlan.t)}. They are about 27% of our project value, but debt is fixed, so the loss to equity is much larger`],
      ['Refinancing fails or comes late', 'Medium', `Debt keeps compounding at 14-18%. At a 15% discount rate the value is ₹${n0(sR15.t)} (${sR15.rating})`],
      ['Costs stay high as sales grow', 'Medium', `Selling and overhead cost at 11% of sales value gives ₹${n0(sOh11.t)} (${sOh11.rating})`],
      ['A pledged promoter holding is sold by lenders', 'Low', `${O.pledgedPctOfPromoter}% of the promoter stake is pledged; a forced sale would hit the price, not the NAV`],
      ['The Kadugodi land is taken back', 'Low to medium', 'KIADB\'s order alleges lease breaches on 78 acres; the matter is in court. We count this land at nil'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Debt refinanced at 10-11%', 'Medium', `At a 12% discount rate the value is ₹${n0(tpAt({ r: 12 }))}; at 10.6%, ₹${n0(sR106.t)} (BUY)`],
      ['Land bank sold or launched at a disclosed value', 'Low to medium', `₹1,000 cr of land value takes the target to ₹${n0(sLand.t)} (BUY)`],
      ['Collections catch up with pre-sales', 'Medium', 'Would cut borrowing and show the surplus is real'],
      ['The stock returns to its pre-December 2025 multiple', 'Low', `About 2.1x our NAV then; ₹${n0(find('Before the insolvency').t)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** It holds between ${n2(beMultHold)}x and ${n2(beMultBuy)}x our NAV. Below that range it is a SELL, above it a BUY. Treat the target as the middle of a wide band.`,
      `**What would change the rating:** on our target, the stock becomes a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}.`,
      '**Watch cash, not profit.** Reported profit will stay negative until FY29 on our numbers because of handover accounting. Collections and net debt each quarter say more.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'NAV per share', v: `₹${n1(now.navPs)}`, d: `price is ${n2(now.pnav)}x; median ${n2(pnMed)}x` }, { k: 'Pre-sales, FY26', v: `₹${n0(C.fy26.preSales)} cr`, d: `collections ₹${n0(C.fy26.collections)} cr` }, { k: 'Net debt incl. shareholder loans', v: `₹${n0(debt)} cr`, d: `about ${C.debt.avgCostPct}% cost` }, { k: 'Promoter shares pledged', v: `${O.pledgedPctOfPromoter}%`, d: 'of promoter holding, June 2026' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Pre-sales (bookings)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['Handover accounting', 'Revenue and cost are booked only when the home is completed and handed to the buyer, often three to five years after the sale.'],
  ['GDV', 'Gross development value: the total sales value of a project at planned prices.'], ['Project surplus', 'Management\'s estimate of cash a project will release: sales still to collect, less cost still to spend. Before overheads, interest and tax.'], ['NAV', 'Net asset value: the present value of project surplus after costs and tax, less debt.'],
  ['P/NAV', 'Share price divided by NAV per share.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['OC', 'Occupancy certificate: the authority\'s permission to hand over a finished building.'],
  ['DM', 'Development management: building and selling a project on someone else\'s land for a fee.'], ['Net institutional debt', 'Loans from banks and funds less cash. Excludes loans from shareholders.'], ['Shareholder debt', 'Loans from Blackstone entities and the promoters, which management hopes to convert to shares.'],
  ['Warrant', 'A right to buy new shares at a fixed price within a set time.'], ['Pledge', 'Shares given to a lender as security. If the loan is not repaid the lender can sell them.'], ['NCLT / NCLAT', 'India\'s company-law tribunal and its appeal body; they hear insolvency cases.'],
  ['KIADB / MIDC', 'The Karnataka and Maharashtra state industrial land agencies.'], ['P/B', 'Share price divided by book value per share.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.land, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY25': 'First year after the merger (effective 24-Jan-2025); earlier years are the old Indiabulls Real Estate on a different basis.', 'sales@FY26': 'Handovers only. Pre-sales were ₹4,631 cr.',
    'pat@FY26': 'Loss of ₹872 cr: interest and overheads on a business selling nearly three times what it hands over.', 'sales@Q1FY27': 'Revenue ₹217 cr against pre-sales of ₹868 cr.', 'pat@Q1FY27': 'Loss of ₹234 cr.',
    'sales@FY27E': 'Few handovers due; revenue falls though sales rise.', 'pat@FY29E': 'Near break-even as the 2025-26 launches start to hand over.',
  } };

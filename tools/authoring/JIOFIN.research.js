// Jio Financial Services report, part B: merges JIOFIN.part2-6.js (built on JIOFIN.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./JIOFIN.ctx');
const P2 = require('./JIOFIN.part2'), P3 = require('./JIOFIN.part3'), P4 = require('./JIOFIN.part4'), P5 = require('./JIOFIN.part5'), P6 = require('./JIOFIN.part6');
const { C, n0, n1, price, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medPre, medPost, wkMed, pRil, kAsOf, tpAt, up, chg, beHold, beBuy, X0, BD, dilGain } = X;
const rilPct = Math.round(pRil.value / ltv * 100), atPost = tpAt({ p: medPost }), JC = C.jioCredit;

const cover = {
  headline: 'RIL shares, a young lender and a premium that has fallen too far: BUY, if the premium recovers',
  lead: `Jio Financial Services owns 6.1% of Reliance Industries, a fast-growing lender (Jio Credit, AUM ₹${n0(JC.aum.Q1FY27)} cr), a payments bank, payment and insurance-broking businesses and JVs with BlackRock and Allianz. On 30-Sep-2026 prices the RIL shares and the book value of everything else come to ₹${n0(ltv)} cr, or ₹${n1(ps(ltv))} a share. The stock trades at ₹${X.n2(price)}, a **${n1(now.prem)}% premium**. Since 2024 the premium has ranged from 10% to 63%; we use its median, ${derived.base}%, as our holdco rule requires. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street median is ₹273. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}. **Regime-break flag:** since March 2025 the median premium is ${n1(medPost)}%, which would make the stock a HOLD at ₹${n0(atPost)}.`,
  arguments: [
    { h: 'The premium is at the bottom of its range', p: `At ${n1(now.prem)}% it is a third of the ${derived.base}% median and a fifth of the ${n1(medPre)}% of 2024, though Jio Credit's AUM is 2.6x a year ago and Q1FY27 fee income was six times a year earlier. The market has stopped paying for the businesses; we think it is early to conclude it never will.` },
    { h: 'Bank of America put a price on Jio Credit', p: `It agreed on 12-Aug-2026 to pay up to ₹${n0(BD.total)} cr for up to ${BD.maxStake}% of Jio Credit, about 2.6x its March book. If completed, JFS's share of Jio Credit's book rises by about ₹${n0(dilGain)} cr; the deal still needed approvals on 30-Sep-2026.` },
    { h: 'Promoters are paying more than the market', p: `The promoter group subscribed to 50 crore warrants at ₹316.50 (₹15,825 cr), and converted half in Q1FY27, taking its stake to 49.13%. The price is 46% above the 30-Sep-2026 close.` },
    { h: 'But most of the value is RIL, and the businesses barely earn', p: `The RIL shares are ${rilPct}% of the look-through value; consolidated ROE is about 1-2% and we expect about 2% in FY28E. Without a premium the stock is worth ₹${n0(tpAt({ p: 0 }))}; at a typical holdco discount of 20%, ₹${n0(tpAt({ p: -20 }))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Jio Credit\'s AUM and credit costs, and the first half-year balance sheet with RSHL consolidated.',
    'Regulatory approvals for Bank of America\'s investment in Jio Credit, pending on 30-Sep-2026.',
    'Conversion of the remaining 25 crore promoter warrants (₹5,934 cr due by 3-Mar-2027); if they lapse, the ₹1,978 cr already paid is forfeited to JFS.',
    'RIL\'s share price: every 10% moves our target by about ₹20.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap call option on the businesses, if the premium comes back',
  blocks: [
    { callout: `**What you are buying:** for each JFS share, ₹${n1(ps(pRil.value))} of RIL shares and ₹${n1(ps(kAsOf))} of other book value: Jio Credit, the payments and broking businesses, the JVs, and cash and investments. The Reliance promoter group owns 49.13%.` },
    { callout: `**What you are paying:** ₹${X.n2(price)}, or ${n1(100 + now.prem)}% of that value. The median since 2024 is ${100 + derived.base}%; in 2024 it was about ${Math.round(100 + medPre)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The premium stays where it has been since March 2025', 'Medium to high', `Value ₹${n0(atPost)} (${chg(up(atPost))}): HOLD. The regime-break risk to our view`],
      ['The market prices JFS like other holdcos, at a discount', 'Low to medium', `At 0% premium ₹${n0(tpAt({ p: 0 }))}; at 20% discount ₹${n0(tpAt({ p: -20 }))}`],
      ['Credit losses at Jio Credit as the book triples in two years', 'Medium', 'The loan book is young: most of it has not been through a credit cycle'],
      ['RIL falls', 'Medium', `RIL −10% gives ₹${n0(tpAt({ ril: X0.RELIANCE * 0.9 }))}; our RELIANCE rating is HOLD`],
      ['The Bank of America deal fails approval', 'Low', 'Loses the outside price for Jio Credit and up to ₹18,268 cr of growth capital'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us right', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Jio Credit compounds AUM with low credit costs', 'Medium', 'The lending business would start to earn on the capital it holds'],
      ['The Bank of America deal completes', 'Medium to high', `Adds about ₹${n0(dilGain)} cr to JFS's share of book; target ₹${n0(tpAt({ x: dilGain }))}`],
      ['Promoters convert the last warrants', 'Medium', 'A further ₹5,934 cr at ₹316.50, a signal of confidence'],
      ['The premium returns to the weekly median', 'Not a forecast', `${n1(wkMed)}% gives ₹${n0(tpAt({ p: wkMed }))}: still BUY`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      '**This BUY depends on the premium, not on RIL.** It needs the market to pay again what it paid on average since 2024. If the post-March 2025 window is the right guide, the stock is a HOLD.',
      '**The downside to look-through value is about 10%.** At today\'s premium the stock is close to what its RIL shares and book are worth; the risk is that it goes to a discount like other holdcos.',
      `**What would change the rating:** on our target, HOLD if the price rises above ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. At today's price, HOLD if the premium settles below ${n1(beBuy)}%, SELL below ${n1(beHold)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Premium to look-through value', v: `${n1(now.prem)}%`, d: `${derived.base}% median since 2024` }, { k: 'RIL share of value', v: `${rilPct}%`, d: 'at the 30-Sep-2026 close' }, { k: 'Jio Credit AUM', v: `₹${n0(JC.aum.Q1FY27)} cr`, d: '30-Jun-2026; 2.6x a year earlier' }, { k: 'Promoter warrant price', v: '₹316.50', d: 'half converted in Q1FY27' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company (holdco)', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'Here: the RIL shares at market plus the book value of everything else.'], ['Premium / discount', 'Market value ÷ look-through value − 1. JFS has traded at a premium; most Indian holdcos trade at a discount.'],
  ['Sum of the parts', 'Valuing each holding separately and adding them up.'], ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that does not take deposits from the public.'], ['AUM', 'Assets under management: for a lender, the loan book.'],
  ['Core investment company (CIC)', 'An RBI category for companies that mainly hold shares in their own group.'], ['Warrant', 'A right to buy new shares at a set price within a set time; part is paid up front.'], ['Payment aggregator', 'A firm that lets merchants accept card and UPI payments.'],
  ['Joint venture (JV)', 'A company owned with a partner; its profit share is added below operating profit.'], ['Cost of funds', 'The average interest rate a lender pays on its borrowings.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.ril, P3.lending, P3.others, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY25': 'Fees still small; interest income lower than FY24 as treasury money moved into Jio Credit loans.', 'sales@FY26': 'Interest income more than doubled as Jio Credit\'s AUM grew to ₹25,622 cr; payment-solution fees started.',
    'otherIncome@FY26': 'Mostly share of associates (₹323 cr), largely RSHL\'s RIL dividend.', 'interest@FY26': 'Jio Credit\'s borrowings rose to ₹21,768 cr.', 'pat@FY26': 'Includes a ₹29 cr exceptional gain.',
    'pat@Q1FY27': 'Includes ₹509 cr of RIL dividend now in revenue (RSHL consolidated); profit before dividend ₹461 cr before tax.', 'otherIncome@FY27E': 'Share of JVs, in loss while they incubate; RSHL no longer an associate.',
    'sales@FY27E': 'All RIL dividend now in revenue; Jio Credit AUM about ₹47,000 cr by March 2027 on our estimate.',
  } };

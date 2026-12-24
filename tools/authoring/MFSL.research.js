// Max Financial Services report, part B: merges MFSL.part2-6.js (built on MFSL.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./MFSL.ctx');
const P2 = require('./MFSL.part2'), P3 = require('./MFSL.part3'), P4 = require('./MFSL.part4'), P5 = require('./MFSL.part5'), P6 = require('./MFSL.part6');
const { n0, n1, n2, price, sh, rating, buyBelow, sellAbove, ruleText, derived, now, medPre, medPost, tpAt, up, chg, beDisc, beBuy, sNow, evJun26, evJun27, ST, peerMed, med, sectorMove } = X;
const at0 = tpAt({ d: 0 }), atPost = tpAt({ d: medPost }), aevPs = sNow * evJun26 / sh;

const cover = {
  headline: 'A good insurer in a costly wrapper: the market already prices MFSL above its listed peers. SELL on our rule; we would underwrite HOLD',
  lead: `Max Financial owns 80.01% of Axis Max Life. Its share of the insurer\'s embedded value is ₹${n0(aevPs)} a share, and the stock trades at ₹${n0(price)}, ${n2(price / aevPs)}x that. The three listed private insurers trade at ${n2(now.ppm)}x (median), against about ${n1(med(peerMed))}x on average since 2021, so **MFSL sits at a ${n1(-now.disc)}% premium to its look-through value**, against a ${derived.base}% median discount since 2021. Our holdco rule takes that median: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** Since December 2024 the stock has traded close to or above look-through value; on that window it is worth ₹${n0(atPost)}, and with no discount (the approved-in-principle merger) ₹${n0(at0)}: both HOLD. **That ₹${n0(at0)}-${n0(atPost)} range is the value we would underwrite.** Every one of ${ST.brokers.length} brokers is higher (median ₹${n0(ST.median)}): they pay about 2x EV 18 months out. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The listed life insurers de-rated; brokers have not', p: `HDFC Life, SBI Life and ICICI Pru Life trade a median ${n1(-sectorMove * 100)}% below their own P/EV medians since 2021 after the GST change and the expense-cap draft. Brokers still value Axis Max Life at about 2.0x March-2028 EV.` },
    { h: 'The holdco discount has already gone', p: `MFSL traded 17-38% below look-through value in 2022-24; today it is at a ${n1(-now.disc)}% premium. The merger approved in principle in January 2026 could make that permanent, but the scheme is not yet filed and needs IRDAI and NCLT approval.` },
    { h: 'The insurer itself is doing well', p: 'VNB rose 26% in FY26 and 33% in Q1FY27 (margin 23.2%); EV has grown about 18% a year before new capital. We roll EV forward 17% to June 2027. Part of the latest margin gain was the yield curve.' },
    { h: 'MFSL is slowly diluted and returns no cash', p: 'Axis has twice put new capital into the insurer (₹1,612 cr in 2024, ₹381 cr in 2026) and wants 30%; MFSL pays no dividend. A SEBI notice about past dealings in the insurer\'s shares is pending (alleged; the company says it complied).' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Filing of the scheme to merge MFSL into Axis Max Life, and the swap ratio. Management expects 6-12 months from filing to completion.',
    'Q2FY27 results (due by mid-November 2026): whether the margin holds as the yield-curve gain reverses, and the September EV.',
    'IRDAI\'s final rules on commissions and expenses of management; risk-based capital and Ind AS 117 (from April 2027).',
    'Axis Bank\'s decision on going to 30%, and any use of the ₹1,600 cr QIP approval.',
    'The outcome of SEBI\'s show-cause notice.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good insurer, a wrapper that may disappear, and a price that already assumes it has',
  blocks: [
    { callout: `**What you are buying:** for each MFSL share, ₹${n0(aevPs)} of Axis Max Life\'s embedded value (80.01%), growing at 15-20% a year, and nothing else of note. At the listed insurers\' ${n2(now.ppm)}x that is ₹${n0(aevPs * now.ppm)} today.` },
    { callout: `**What you are paying:** ₹${n0(price)}, a ${n1(-now.disc)}% premium to that. In 2022-24 the stock traded at a 17-38% discount; the median since 2021 is ${derived.base}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The merger stalls and the discount returns to its 2021-24 median', 'Medium', `Value ₹${n0(tpAt({ d: derived.bear }))} (${chg(up(tpAt({ d: derived.bear })))})`],
      ['The listed insurers fall to ICICI Pru Life\'s 1.21x', 'Low to medium', `Value ₹${n0(tpAt({ pev: now.pp[2] }))}`],
      ['Expense caps cut margins; the yield-curve gain reverses', 'Medium', 'Lower VNB and EV growth; each 3 points less EV growth costs about ₹30 a share'],
      ['Axis renegotiates distribution, or goes to 30% at a low price', 'Low to medium', 'Axis Bank is the main channel and the minority owner'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The merger closes on look-through terms', 'Medium to high over 12-18 months', `No discount: ₹${n0(at0)}, HOLD. The regime-break risk to our rule`],
      ['MFSL keeps its post-2024 premium', 'Medium', `₹${n0(atPost)}: HOLD`],
      ['The listed insurers re-rate halfway back', 'Low to medium', `₹${n0(tpAt({ pev: (now.ppm + med(peerMed)) / 2 }))}: BUY`],
      ['VNB keeps growing 25-30%', 'Medium', 'Faster EV growth; each 3 points adds about ₹30 a share'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would underwrite HOLD, ₹${n0(at0)}-${n0(atPost)}.** The rule weighs the 2022-24 discount that the merger is likely to end; we flag this as a regime break.`,
      '**For life-insurance exposure, the listed insurers are cheaper today:** MFSL already trades above their P/EV, and its merger upside is a discount that has mostly closed.',
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${n0(sellAbove)}, BUY below ₹${n0(buyBelow)}. At today\'s price, HOLD if the discount is below ${n1(beDisc)}%, BUY at a premium above ${n1(-beBuy)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Price ÷ attributable EV', v: `${n2(price / aevPs)}x`, d: `listed insurers ${n2(now.ppm)}x` }, { k: 'Premium to look-through', v: `${n1(-now.disc)}%`, d: `${derived.base}% median discount since 2021` }, { k: 'EV, Jun-2026', v: `₹${n0(evJun26)} cr`, d: `₹${n0(evJun27)} cr Jun-27E` }, { k: 'VNB growth', v: '+33%', d: 'Q1FY27; +26% FY26' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Embedded value (EV)', 'A life insurer\'s net worth plus the present value of future profit on policies already sold, less the cost of the capital they tie up. Axis Max Life reports a market-consistent EV.'], ['P/EV', 'Market value ÷ embedded value.'],
  ['APE', 'Annualised premium equivalent: regular premiums plus a tenth of single premiums; the industry\'s measure of new business.'], ['VNB, VNB margin', 'Value of new business: the EV added by policies sold in the period; as a % of APE, the margin.'],
  ['Operating return on EV', 'EV growth from operations (VNB, unwinding, experience) as a % of opening EV.'], ['Appraisal value', 'EV plus a multiple of next year\'s VNB.'], ['Persistency (13-month)', 'Share of policies still paying premiums after 13 months.'],
  ['Solvency ratio', 'Available capital ÷ required capital; the regulator\'s minimum is 150%.'], ['Holding company (holdco), look-through value', 'A company whose main asset is shares in another; what those shares and its cash are worth.'], ['Holding-company discount', '1 − market value ÷ look-through value; negative means a premium.'],
  ['Amalgamation', 'A merger in which one company is absorbed into another; here MFSL into Axis Max Life.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Jun-27E EV', 'Embedded value at 30-Jun-2027 on our 17% growth; the EV the market will know at our 12-month target date.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.insurer, P3.structure, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY26': 'GST input-tax-credit loss and labour codes; ₹327 cr in FY25.', 'pat@FY21': 'Before Axis took 12% (minorities smaller).', 'sales@FY24': 'Revenue +48%: it includes investment income on policyholders\' funds, which swings with markets.',
    'pat@Q4FY26': 'Loss in the quarter: GST and labour-code costs.', 'pat@Q1FY27': '₹118 cr before minorities; VNB +33%.', 'otherIncome@FY27E': 'About ₹20 cr less Axis\'s ~20% minority share of the insurer\'s profit.',
  } };

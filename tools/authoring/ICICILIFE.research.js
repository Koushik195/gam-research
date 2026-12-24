// ICICI Prudential Life report, part B: merges ICICILIFE.part2-6.js (built on ICICILIFE.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./ICICILIFE.ctx');
const P2 = require('./ICICILIFE.part2'), P3 = require('./ICICILIFE.part3'), P4 = require('./ICICILIFE.part4'), P5 = require('./ICICILIFE.part5'), P6 = require('./ICICILIFE.part6');
const { n0, n1, n2, price, rating, buyBelow, sellAbove, ruleText, ownMed, ownNow, factor, mult, multPost, multNow, peerMove, tpAt, up, chg, beMult, beBuyMult, evMar26, evMar27, ST, Q1, F6, pevNow, evps, C } = X;

const cover = {
  headline: `The cheapest of the listed private life insurers, with margins rising: BUY, but only just`,
  lead: `ICICI Pru Life trades at ${n2(ownNow)}x its March-2026 embedded value (₹${n0(evps)} a share), against a ${n2(ownMed)}x median since 2021. HDFC Life and SBI Life have de-rated by a median ${n1(-factor * 100)}% against their own histories; applying that to ICICI Pru\'s median gives **${n2(mult)}x**, and on March-2027 EV (₹${n0(evMar27)} cr, +12.5%) **{{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** The BUY is thin: it needs ${n2(beBuyMult)}x, and at today\'s ${n2(multNow)}x the stock is a HOLD. Protection-led growth lifted VNB ${chg(Q1.vnbYoY)} and the margin to ${n1(Q1.vnbMargin)}% in Q1FY27; against that, Prudential must sell about 12% of the company. All ${ST.brokers.length} brokers are higher (median ₹${n1(ST.median)}): they pay 1.3-1.5x for EV 18 months out. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The whole sector has de-rated; ICICI Pru most of all', p: `ICICI Pru is ${chg(peerMove[X.SELF] * 100)} against its own P/EV median, HDFC Life ${chg(peerMove.HDFCLIFE * 100)}, SBI Life ${chg(peerMove.SBILIFE * 100)}. Our rule assumes no recovery of the sector; it values ICICI Pru only a little above where it trades.` },
    { h: 'Margins are rising on protection', p: `Retail protection grew ${chg(Q1.retailProtectionYoY)} in Q1FY27 after the GST exemption; protection is now ${n1(Q1.apeMix.protection)}% of new business. The VNB margin rose from ${n1(Q1.vnbMarginPrev)}% to ${n1(Q1.vnbMargin)}% despite losing GST input-tax credit, "largely" on product mix (CFO).` },
    { h: 'EV compounds at 12-13%', p: `EV has grown from ₹29,106 cr (Mar-21) to ₹${n0(evMar26)} cr (Mar-26), 12.7% a year after dividends. We roll it forward at 12.5%, close to the brokers\' FY27E forecasts.` },
    { h: 'The overhang: Prudential is leaving', p: `Prudential (${n1(C.ownershipJun26.prudential)}%) must go below 10% after agreeing to buy 75% of Bharti Life. ICICI Bank can buy 2%; the rest has to find buyers. Persistency (${n1(Q1.persist13)}% at 13 months) and a flat agency channel are the operating risks.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results and the September-2026 EV (expected in October 2026): whether the margin gain and protection growth hold.',
    'Prudential\'s sell-down: size, price and timing; ICICI Bank\'s use of its 2% approval.',
    'Regulatory approval of Prudential\'s reclassification as investor and of the new name.',
    'IRDAI\'s final rules on commissions and intermediary disclosure.',
    'Persistency: whether 13-month persistency recovers from 84%.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap insurer with improving margins, a thin BUY, and a large seller in the wings',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(evps)} of embedded value a share, growing about 12.5% a year, in an insurer whose margin is rising on protection. At ₹${n1(price)} you pay ${n2(pevNow)}x it.` },
    { callout: `**What you are paying for:** a little more than today\'s multiple (${n2(mult)}x against ${n2(multNow)}x) one year out. No sector recovery is assumed: on ICICI Pru\'s own median with no sector factor it would be worth ₹${n0(tpAt({ m: X.multNoF }))}.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Prudential sells at a discount, or in pieces over a long time', 'Medium to high', `Caps the multiple; at ${n2(X.AS.multBear)}x and EV +10%, {{scen.bear.tp|inr}}`],
      ['The sector keeps de-rating', 'Medium', `At today\'s ${n2(multNow)}x, ₹${n0(tpAt({ m: multNow }))} (${chg(up(tpAt({ m: multNow })))}): HOLD`],
      ['Persistency keeps falling', 'Medium', 'More negative variances; EV growth nearer 10% (₹' + n0(tpAt({ ev: X.evAt(1, 0.10) })) + ')'],
      ['Commission or expense rules tighten', 'Medium', 'Slower growth, then lower margins'],
      ['Equity markets fall', 'Medium', 'Unit-linked sales (43% of APE) slow; a 10% fall cuts EV 1.5%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The sell-down clears the overhang', 'Medium over 12 months', `Back to SBI Life\'s de-rating: {{scen.bull.tp|inr}}`],
      ['The market keeps the post-2024 pricing', 'Medium', `${n2(multPost)}x: ₹${n0(tpAt({ m: multPost }))}`],
      ['The market values EV 18 months out, as brokers do', 'Medium', `${n2(mult)}x on Mar-28E EV: ₹${n0(tpAt({ ev: X.evMar28 }))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**A thin BUY.** It needs ${n2(beBuyMult)}x March-2027 EV; it would be SELL only below ${n2(beMult)}x. Most of the upside is EV growth, not re-rating.`,
      `**What would change the rating:** on our target, HOLD if the price rises above ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}.`,
      '**The cheapest of the three listed private insurers on P/EV**, and the one with the largest share overhang. The overhang is a timing risk, not a change in value.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Price ÷ EV', v: `${n2(pevNow)}x`, d: `own median ${n2(ownMed)}x` }, { k: 'Our multiple', v: `${n2(mult)}x`, d: `peers\' move ${chg(factor * 100)}` }, { k: 'EV, Mar-2026', v: `₹${n0(evMar26)} cr`, d: `₹${n0(evMar27)} cr Mar-27E` }, { k: 'VNB growth', v: chg(Q1.vnbYoY), d: `Q1FY27; margin ${n1(Q1.vnbMargin)}%` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Embedded value (EV)', 'A life insurer\'s net worth plus the present value of future profit on policies already sold, less the cost of the capital they tie up. ICICI Pru reports Indian Embedded Value (APS 10), for March and September only.'], ['P/EV', 'Market value ÷ embedded value.'],
  ['APE', 'Annualised premium equivalent: regular premiums plus a tenth of single premiums; the industry\'s measure of new business.'], ['VNB, VNB margin', 'Value of new business: the EV added by policies sold in the period; as a % of APE, the margin.'],
  ['Operating return on EV (RoEV)', 'EV growth from operations (VNB, unwinding, experience) as a % of opening EV.'], ['Appraisal value', 'EV plus a multiple of next year\'s VNB.'], ['Persistency (13-month)', 'Share of policies still paying premiums after 13 months.'],
  ['ULIP (unit-linked)', 'A policy whose savings sit in market funds chosen by the customer, who bears the market risk.'], ['Solvency ratio', 'Available capital ÷ required capital; the regulator\'s minimum is 150%.'],
  ['Promoter reclassification', 'Moving a shareholder out of the "promoter" category in the shareholding pattern; needs exchange and regulatory approval.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'],
  ['Mar-27E EV', 'Embedded value at 31-Mar-2027 on our 12.5% growth; the latest EV the market will know at our 12-month target date.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.insurer, P3.structure, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY26': 'Tax credit in the year (Screener tax rate −3%); VNB +10.9%.', 'pat@FY24': 'VNB margin reset to 24.6% from 32.0%.', 'pat@FY27E': '15% tax assumed, against a credit in FY26.',
    'pat@Q1FY27': `VNB ${chg(Q1.vnbYoY)}; margin ${n1(Q1.vnbMargin)}%.`, 'sales@FY26': 'Revenue includes investment income on policyholders\' funds, which swings with markets.',
  } };

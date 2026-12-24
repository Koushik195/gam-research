// SBI Life report, part B: merges SBILIFE.part2-6.js (built on SBILIFE.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./SBILIFE.ctx');
const P2 = require('./SBILIFE.part2'), P3 = require('./SBILIFE.part3'), P4 = require('./SBILIFE.part4'), P5 = require('./SBILIFE.part5'), P6 = require('./SBILIFE.part6');
const { n0, n1, n2, price, rating, buyBelow, sellAbove, ruleText, ownMed, ownNow, factor, mult, peerMove, multPost, multWide, tpAt, evJun26, evJun27, evMar28, ST, chg, up, beMult, Q1, pevNow, impliedVnbX } = X;
const atMar28 = tpAt({ ev: evMar28 }), atWide = tpAt({ m: multWide });

const cover = {
  headline: 'The best of the life insurers, priced by a rule that applies the sector\'s de-rating to it in full: SELL on our rule, though the call is close',
  lead: `SBI Life trades at ${n2(pevNow)}x its June-2026 embedded value (EV), against a ${n2(ownMed)}x median since 2021. The other two listed private life insurers have fallen further against their own history (HDFC Life ${chg(peerMove.HDFCLIFE * 100)}, ICICI Pru Life ${chg(peerMove.ICICIPRULI * 100)}; SBI Life ${chg(peerMove.SBILIFE * 100)}). Our house rule moves SBI Life\'s median by the peers\' ${chg(factor * 100)}: **${mult}x on June-2027 EV of ₹${n0(evJun27)} cr gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** The call is not firm: ${n2(beMult)}x would make it HOLD, the street\'s EV year (March 2028) gives ₹${n0(atMar28)} (HOLD), and a peer set widened to LIC and Max Financial gives ₹${n0(atWide)} (BUY). All five brokers are higher (median ₹${n0(ST.median)}): they pay 1.9-2.0x EV 18 months out. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A franchise that keeps compounding', p: `EV +15% in FY26 and in Q1FY27 (₹${n0(evJun26)} cr); operating return on EV 19.7%; private-market leader in individual business; no debt, solvency ${Q1.solvency}%.` },
    { h: 'But value per policy has peaked', p: `VNB margin 30.1% (FY23) → 27.5% (FY26) → ${Q1.vnbMargin}% (Q1FY27); GST, labour codes and group business; total cost ratio 12.0% in Q1. Guidance 26-28%.` },
    { h: 'The sector has re-rated down, and regulation is the reason', p: 'Expense-of-management rules, GST and scrutiny of bank-led selling: the market now pays 1.2-2.0x EV for the listed private insurers, against 2.0-3.1x medians since 2021. Our target implies only about seven years of new-business value on top of EV.' },
    { h: 'SBI\'s branches: the moat and the risk', p: 'Banca is 47-60% of APE and the source of its low costs; anything that loosens the bank-insurer tie would hit SBI Life first. ICICI Direct cut to HOLD on this in July.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'GREEN' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the margin moves to the upper half of 26-28% as the GST drag fades, and September EV.',
    'IRDAI\'s final rules on commissions and expenses of management, and any rule on bank-led distribution.',
    'Group protection normalising: Q1FY27 APE +36% was lumpy; individual guidance is 14-15%.',
    'Launch of the regular deferred annuity product (delayed into Q2FY27, per management).',
    'Ind AS 117 accounting and risk-based capital for insurers (expected).',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the best insurer of the three, a sector the market no longer trusts, and a rule that does not reward relative strength',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(evJun26 / X.C.shares.crore)} of embedded value a share (June 2026), growing about 17% a year, run by the private-sector leader with the lowest costs and no debt.` },
    { callout: `**What you are paying:** ₹${n0(price)}, ${n2(pevNow)}x that EV: below its own ${n2(ownMed)}x median, but the highest P/EV of the three listed private insurers. At our target the market would be paying ${n1(impliedVnbX)} years of future new-business value.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['SBI Life de-rates as far as HDFC Life, EV growth 12%', 'Low to medium', 'Bear {{scen.bear.tp|inr}} ({{scen.bear.upside|chg}})'],
      ['Rules loosen the SBI tie (open architecture, curbs on bank selling)', 'Low', 'Volume and margin; the largest single risk to the franchise'],
      ['Expense caps squeeze commissions and costs', 'Medium', 'Lower VNB margin; each point of margin is about ₹275 cr of VNB a year (FY27E APE)'],
      ['Markets and rates', 'Medium', 'Economic variances cost ₹2,570 cr of EV in FY26'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The market keeps SBI Life\'s premium to the peers (its own move only)', 'Medium to high', `${n2(ownNow)}x held: bull {{scen.bull.tp|inr}}, BUY`],
      ['The street\'s year: P/EV applied to March-2028 EV', 'n/a (a method choice)', `₹${n0(atMar28)}, HOLD`],
      ['Final expense rules milder than feared', 'Medium', 'The sector re-rates; each 0.1x on Jun-27E EV is about ₹100 a share'],
      ['Margin back to 28% with 15% growth', 'Medium', 'EV growth nearer 19%: about ₹30 a share more'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The SELL is a product of the rule, not of a weak business.** The rule moves SBI Life\'s own median by the peers\' de-rating (${chg(factor * 100)}) although SBI Life de-rated less (${chg(peerMove.SBILIFE * 100)}). On the street\'s EV year it is a HOLD (₹${n0(atMar28)}); the value we would underwrite is ₹${n0(X.V.tp)}-${n0(atMar28)} (SELL at the bottom, HOLD at the top), and we flag the call as close.`,
      '**Of the three listed private insurers, SBI Life is the one we would own for quality;** it is not cheap against them.',
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${n0(sellAbove)}, BUY below ₹${n0(buyBelow)}. At today\'s price, HOLD at ${n2(beMult)}x Jun-27E EV or more.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'P/EV today', v: `${n2(pevNow)}x`, d: `own median ${n2(ownMed)}x` }, { k: 'Peers\' move', v: chg(factor * 100), d: `SBI Life ${chg(peerMove.SBILIFE * 100)}` }, { k: 'EV, Jun-2026', v: `₹${n0(evJun26)} cr`, d: `₹${n0(evJun27)} cr Jun-27E` }, { k: 'VNB margin', v: `${Q1.vnbMargin}%`, d: 'Q1FY27; 30.1% in FY23' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Embedded value (EV, IEV)', 'Net worth plus the present value of future profit on policies already sold, less the cost of the capital they tie up. SBI Life reports Indian EV under the actuaries\' APS 10.'], ['P/EV', 'Market value ÷ embedded value; here, price ÷ EV per share published before the date.'],
  ['APE', 'Annualised premium equivalent: regular premiums plus a tenth of single premiums; the industry\'s measure of new business.'], ['VNB, VNB margin', 'Value of new business: the EV added by policies sold in the period; as a % of APE, the margin.'],
  ['Operating return on EV (RoEV)', 'EV growth from operations (VNB, unwinding, experience) as a % of opening EV.'], ['Unwinding', 'The expected return on the in-force book as one year of discounting rolls off.'], ['Appraisal value', 'EV plus a multiple of next year\'s VNB.'],
  ['Bancassurance (banca)', 'Selling insurance through a bank\'s branches.'], ['ULIP, par, non-par', 'Unit-linked (market-linked) policies; participating policies (bonuses); non-participating policies (guaranteed benefits).'],
  ['Persistency (13-month, 61-month)', 'Share of policies still paying premiums after 13 or 61 months.'], ['Solvency ratio', 'Available capital ÷ required capital; the regulator\'s minimum is 150%.'], ['Expenses of management (EOM)', 'The regulator\'s cap on commissions and operating costs as a share of premium.'],
  ['Sector move', 'The median change in the peers\' P/EV, now against their own median since 2021; we apply it to SBI Life\'s own median.'], ['Regime break', 'A lasting change in how the market prices a stock or sector, which makes old history a poor guide.'], ['Jun-27E EV', 'EV at 30-Jun-2027 on our 17% growth: the EV the market will know at our 12-month target date.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.products, P3.distribution, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY26': 'GST input-tax credit lost and labour codes; +2%.', 'pat@FY25': '+27%: lower new-business strain, higher shareholders\' income.', 'sales@FY24': 'Revenue +64%: investment income on policyholders\' funds in a strong equity year.', 'sales@FY25': 'Revenue −11%: lower mark-to-market gains.',
    'sales@Q4FY26': 'Revenue ₹4,071 cr: mark-to-market losses on policyholders\' funds as markets fell.', 'pat@Q1FY27': '₹725 cr (+22%); VNB +29%.', 'otherIncome@FY27E': 'Shareholders\' account income growing with net worth.',
  } };

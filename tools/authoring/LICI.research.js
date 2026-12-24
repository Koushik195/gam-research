// LIC report, part B: merges LICI.part2-6.js (built on LICI.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./LICI.ctx');
const P2 = require('./LICI.part2'), P3 = require('./LICI.part3'), P4 = require('./LICI.part4'), P5 = require('./LICI.part5'), P6 = require('./LICI.part6');
const { n0, n1, n2, price, rating, buyBelow, sellAbove, ruleText, ownMed, ownNow, factor, mult, multPost, multNow, multNoF, peerMove, tpAt, up, chg, beMult, beBuyMult, evMar26, evMar27, ST, Q1, F6, pevNow, evps, C, L12 } = X;
const noF = tpAt({ m: multNoF });

const cover = {
  headline: 'The rule says the sector\'s de-rating has not reached LIC yet: SELL on our rule, BUY without the sector move',
  lead: `LIC trades at ${n2(ownNow)}x its March-2026 embedded value (₹${n0(evps)} a share), close to its ${n2(ownMed)}x median since listing. Over the same points the private life insurers have de-rated by a median ${n1(-factor * 100)}%; applying that to LIC\'s median gives **${n2(mult)}x**, and on March-2027 EV (₹${n0(evMar27)} cr, +10.5%) **{{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** The SELL rests entirely on the sector move: at today\'s ${n2(multNow)}x LIC is a HOLD, and on its own median (${n2(multNoF)}x) it is worth ₹${n0(noF)}, a BUY. VNB rose ${chg(Q1.vnbYoY)} in Q1FY27 at a ${n1(Q1.vnbMargin)}% margin as the mix moves to non-par; the government sold 6.5% in August and must sell about 15% more by 2032. All ${ST.brokers.length} brokers are far higher (median ₹${n1(ST.median)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The private insurers de-rated; LIC did not', p: `Since June 2022 HDFC Life is ${chg(peerMove.HDFCLIFE * 100)} against its own P/EV median, ICICI Pru ${chg(peerMove.ICICIPRULI * 100)}, SBI Life ${chg(peerMove.SBILIFE * 100)}; LIC only ${chg(peerMove[X.SELF] * 100)}. Our rule applies the sector\'s fall to LIC; brokers assume LIC\'s discount narrows instead.` },
    { h: 'Margins are rising on non-par', p: `Non-par rose to ${n1(F6.nonParShareInd)}% of individual new business in FY26 and the VNB margin from 16.2% (FY23) to ${F6.vnbMargin}% (FY26) and ${n1(Q1.vnbMargin)}% (Q1FY27); management guides to the mid-20s.` },
    { h: 'EV grows slowly and swings with markets', p: `EV rose only ${n1(F6.evYoY)}% in FY26 after a ₹${n0(-X.W.economic)} cr economic variance; operating RoEV is 11-12%, and a 10% fall in equities cuts EV 6.2%. We roll EV forward at 10.5%.` },
    { h: 'A long state sell-down', p: `The government sold up to 6.5% at a ₹${C.ofs.floor} floor in August 2026 (about 90% after it) and must reach 75% by May-2032: about 15% of the company still to be sold, each sale likely at a discount.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results and the September-2026 EV (expected in November 2026): whether the margin holds near 23% and how markets moved EV.',
    'Further government sales towards 25% public float (deadline May-2032): size, discount and timing.',
    'Private insurers\' multiples: a re-rating of the sector would lift our multiple directly.',
    'Interest rates and equity markets: EV is far more sensitive to them than the private insurers\'.',
    'Regulation: expense limits, commissions, GST input-tax credit.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an improving insurer, a rule that says it has not de-rated with its sector, and a SELL that is not firm',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(evps)} of embedded value a share, growing about 10.5% a year, in an insurer whose margin is rising as it sells more non-par. At ₹${n1(price)} you pay ${n2(pevNow)}x it.` },
    { callout: `**Why we say SELL anyway:** our rule values LIC at its own median less the sector\'s de-rating (${n2(mult)}x). If you think LIC deserves no sector discount, it is worth ₹${n0(noF)}; if it simply holds today\'s ${n2(multNow)}x, ₹${n0(tpAt({ m: multNow }))} (HOLD).` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Government sells more at a discount', 'High over 5 years', `Caps the multiple; at ${n2(X.AS.multBear)}x and EV +8%, {{scen.bear.tp|inr}}`],
      ['Equity markets fall', 'Medium', 'A 10% fall cuts EV 6.2% (FY26 sensitivity)'],
      ['Rates fall', 'Medium', 'A 100 bp fall cuts the VNB margin 7.1 points (FY26 sensitivity)'],
      ['Tax on life insurers rises to 25%', 'Low', 'EV −9.6%'],
    ], source: 'LIC FY26 deck p. 19; GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The market keeps pricing LIC on its own history', 'Medium to high', `${n2(multNoF)}x: ₹${n0(noF)} (BUY); bull {{scen.bull.tp|inr}}`],
      ['The margin reaches the mid-20s', 'Medium', 'Faster VNB and EV growth; the discount to private peers narrows'],
      ['The private insurers re-rate', 'Medium', 'Our multiple rises with them'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Not a firm SELL.** HOLD needs ${n2(beMult)}x March-2027 EV, BUY ${n2(beBuyMult)}x; today\'s multiple is ${n2(multNow)}x. On our target the rating would be BUY below ₹${n0(buyBelow)} and SELL above ₹${n0(sellAbove)}.`,
      `**The value we would underwrite** sits between the rule and LIC\'s own median: the last-12-month window gives ${n2(L12.mult)}x (₹${n0(tpAt({ m: L12.mult }))}, HOLD).`,
      '**Cheap for a reason:** a mostly participating book, state control and a long sell-down. The non-par shift is the one thing that could change the multiple.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Price ÷ EV', v: `${n2(pevNow)}x`, d: `own median ${n2(ownMed)}x` }, { k: 'Our multiple', v: `${n2(mult)}x`, d: `peers\' move ${chg(factor * 100)}` }, { k: 'EV, Mar-2026', v: `₹${n0(evMar26)} cr`, d: `₹${n0(evMar27)} cr Mar-27E` }, { k: 'VNB growth', v: chg(Q1.vnbYoY), d: `Q1FY27; margin ${n1(Q1.vnbMargin)}%` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Embedded value (EV)', 'A life insurer\'s adjusted net worth plus the present value of future profit on policies already sold. LIC reports Indian Embedded Value, for March and September only.'], ['P/EV', 'Market value ÷ embedded value.'],
  ['APE', 'Annualised premium equivalent: regular premiums plus a tenth of single premiums; the industry\'s measure of new business.'], ['VNB, VNB margin', 'Value of new business: the EV added by policies sold in the period; as a % of APE, the margin. LIC reports it net.'],
  ['Participating (par) / non-participating (non-par)', 'Par policies share their surplus with policyholders as bonuses; non-par policies carry fixed or market-linked benefits, and the margin goes to shareholders.'],
  ['Operating return on EV (RoEV)', 'EV growth from operations (VNB, unwinding, experience) as a % of opening EV.'], ['Economic variance', 'The change in EV from equity markets and interest rates.'], ['Persistency (13-month)', 'Share of premium (or policies) still being paid after 13 months.'],
  ['Solvency ratio', 'Available capital ÷ required capital; the regulator\'s minimum is 150%.'], ['OFS', 'Offer for sale: a promoter sells shares through the exchange.'], ['Minimum public shareholding', 'The listing rule that at least 25% of a company be held by the public; LIC has until May-2032.'],
  ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Mar-27E EV', 'Embedded value at 31-Mar-2027 on our 10.5% growth; the latest EV the market will know at our 12-month target date.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.insurer, P3.structure, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY26': 'Deferred-tax credit in Q4 (Screener tax rate −7% for the year); VNB +41.6%.', 'pat@FY23': 'Non-par surplus transferred to shareholders from Sep-2022 (accounting change).', 'pat@FY27E': '12% tax assumed, against a credit in FY26.',
    'pat@Q1FY27': `VNB ${chg(Q1.vnbYoY)}; margin ${n1(Q1.vnbMargin)}%.`, 'eps@FY26': 'Restated for the 1:1 bonus (record date 29-May-2026).',
  } };

// New India Assurance report, part B: merges NIACL.part2-6.js (built on NIACL.ctx.js) and adds the cover, summary, glossary and
// statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./NIACL.ctx');
const P2 = require('./NIACL.part2'), P3 = require('./NIACL.part3'), P4 = require('./NIACL.part4'), P5 = require('./NIACL.part5'), P6 = require('./NIACL.part6');
const { n0, n1, n2, price, sh, rating, buyBelow, sellAbove, ruleText, V, SC, F, K6, Q1, MU, S5, mult, bookT, stMed, bvJun26, adjJun26, nsePs, up, chg } = X;

const cover = {
  headline: 'A big balance sheet that earns too little: SELL on book value, with the sector\'s de-rating doing the damage',
  lead: `New India Assurance is India's largest general insurer and loses money on its insurance every year (combined ratio ${n1(K6.combinedRatio)}% in FY26, ${n1(Q1.combinedRatio)}% in Q1FY27); its profit is the income on a ₹1 lakh crore investment book. At ₹${n0(price)} it trades at ${n2(price / bvJun26)}x June-2026 book, about where it has traded since 2021 (median ${n2(MU.HPB.med)}x forward). But listed insurers have de-rated ${n1(-MU.PB.f)}% against their own history, and our rule passes that on: **${mult}x Sep-28E book of ₹${n1(bookT)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** The street is thin (three brokers, median ₹${stMed}); without the sector cut the stock is worth ₹${S5[4].tp}, a HOLD, and that is where the risk to our call lies. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Underwriting loses ₹6,000-9,000 cr a year', p: `Claims took ${n1(Q1.lossRatio)}% of earned premium in Q1FY27, with motor third-party at 122% and no tariff rise; health runs near 100%. We forecast combined ratios of ${n1(F.combinedRatio[0])}-${n1(F.combinedRatio[2])}% and ROE of ${n1(F.roe[0])}-${n1(F.roe[2])}%, far below an ${n1(V.ke)}% cost of equity.` },
    { h: 'Profit depends on selling shares', p: `Realised gains were ₹5,477 cr in FY26, four times profit before tax. The unrealised-gains reserve that feeds them fell from ₹23,416 cr to ₹16,054 cr in the year to June 2026. Q1FY27 was a ₹${n0(-Q1.pat)} cr loss.` },
    { h: 'Book value is real, but the market pays less for insurers now', p: `Our multiple is New India's own ${n2(MU.HPB.med)}x median cut by the ${n1(-MU.PB.f)}% that ICICI Lombard, GIC Re and the life insurers have fallen against their history. The stock went the other way (+${n1(MU.OWN.move)}%).` },
    { h: 'Two things could prove us wrong', p: `The NSE stake (1.42% of NSE, carried at cost; about ₹${n0(nsePs[0])} a share before tax at the press valuation) and a motor TP tariff rise. Against that: a qualified audit and a government that must sell at least 10.44% of the company.` },
  ],
  keyRows: [['Gross written premium (₹ cr)', 'kpi.gwp', 'num'], ['Combined ratio', 'kpi.combinedRatio', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'RED' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Completion and pricing of NSE\'s IPO: the gain on the 1.05 crore NSE shares New India offered, and the value of the rest of its stake.',
    'Q2FY27 results (due by mid-November 2026): whether the Q1 motor and health claims spike persists.',
    'A MoRTH notification raising motor third-party premiums.',
    'A government offer for sale to meet the 25% public-shareholding rule (at least 10.44% to sell).',
    'Appointment of a full-time Chairman-cum-Managing Director (additional charge from 1-Aug-2026).',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: you buy a balance sheet at about book, run by an underwriter that loses money',
  blocks: [
    { callout: `**What you are buying:** ₹${n1(bvJun26)} of book value a share (₹${n1(adjJun26)} with unrealised gains after tax), an NSE stake carried at cost, and the largest general-insurance franchise in India, which has not made an underwriting profit in any year we studied and earns 4-6% on equity.` },
    { callout: `**What you are paying:** ₹${n0(price)}, ${n2(price / bvJun26)}x book: the stock's own median, at a time when every other listed insurer trades well below its own.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Equity markets fall', 'Medium', 'Smaller realised gains and FVCA; in our bear case value {{scen.bear.tp|inr}}'],
      ['Motor TP and health claims stay at Q1FY27 levels', 'Medium', 'Each 2 points on the combined ratio costs about ₹800 cr before tax, more than half of FY28E profit'],
      ['Government OFS at a discount', 'Medium to high over 1-2 years', 'At least 10.44% of the company, about ₹2,900 cr at the as-of price'],
      ['Audit qualification leads to write-downs', 'Low to medium', 'Unreconciled inter-office and reinsurance balances; a ₹802 cr provision was needed in FY25'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Insurers re-rate back to their history', 'Low to medium', `No sector move: ₹${S5[4].tp}, HOLD`],
      ['NSE IPO prices at or above the press valuation', 'Medium', `Adds about ₹${n0(X.nseAfterTax[0])} a share after tax if valued in full`],
      ['MoRTH raises motor TP premiums', 'Medium', 'Several points off the combined ratio; bull case {{scen.bull.tp|inr}}'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${sellAbove}, BUY below ₹${buyBelow}.`,
      `**The honest caveat:** the rule's sector cut (${n1(MU.PB.f)}%) is what makes this a SELL; New India's own history alone says ₹${S5[4].tp}. We publish on the rule; we would not short a 0.8x-adjusted-book PSU with an NSE stake ahead of the IPO, but we would not buy it either.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Combined ratio', v: `${n1(Q1.combinedRatio)}%`, d: `Q1FY27; ${n1(K6.combinedRatio)}% FY26` }, { k: 'ROE FY28E', v: `${n1(F.roe[1])}%`, d: `cost of equity ${n1(V.ke)}%` }, { k: 'P/B', v: `${n2(price / bvJun26)}x`, d: `own median ${n2(MU.HPB.med)}x (forward)` }, { k: 'Sector move', v: `${n1(MU.PB.f)}%`, d: 'insurers vs own P/B median' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Gross written premium (GWP)', 'Premium on policies written in the period, before reinsurance.'], ['Net written / earned premium (NWP, NEP)', 'Premium kept after reinsurance; the part of it that relates to cover already given in the period.'],
  ['Claims (loss) ratio, ICR', 'Net incurred claims ÷ net earned premium.'], ['Expense ratio', '(Commission + operating expenses) ÷ net written premium.'], ['Combined ratio', 'Claims ratio + expense ratio; above 100% means the insurance itself loses money.'],
  ['Underwriting result', 'Earned premium less claims, commission and operating expenses.'], ['Float', 'Premiums held before claims are paid; invested for the insurer\'s benefit.'],
  ['Fair value change account (FVCA)', 'Unrealised gains on equity and fund investments, kept outside profit and outside net worth until the shares are sold.'], ['Adjusted book', 'Net worth plus the FVCA after tax.'],
  ['Motor OD / TP', 'Own damage (cover for the insured vehicle; priced freely) / third party (liability to others; premium set by the government, MoRTH).'],
  ['Solvency ratio', 'Available capital ÷ capital required by IRDAI; the minimum is 1.5x.'], ['P/B', 'Price ÷ book value per share. Forward P/B uses the next fiscal year-end\'s book.'],
  ['Residual income', 'Book value plus the present value of future profit above the cost of equity (negative when ROE is below it).'], ['OFS, MPS', 'Offer for sale of existing shares; minimum public shareholding (25% for listed companies).'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.lines, P4.moat, p.financials, p.balance, p.capital, P4.quality, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY22': 'Profit collapsed to ₹164 cr (EPS ₹1.0).', 'pat@FY25': 'Includes a one-time ₹802 cr provision for legacy reinsurance balances.', 'pat@FY26': 'After ₹3,525 cr of wage and pension revision; ₹5,477 cr of gains realised.',
    'combinedRatio@FY26': '116.7% without the wage revision.', 'investmentIncome@FY26': 'Realised gains ₹5,477 cr (FY25 ₹2,820 cr).', 'pat@FY27E': 'Q1FY27 loss ₹257 cr; claims ratio near 100%.',
    'pat@Q1FY27': 'Loss: motor TP claims 122% of premium; fire premium −13%.', 'pat@Q2FY24': 'Loss in the quarter.', 'gwp@FY26': 'Health +12.6%, fire +10.8%, crop −72.5%.',
  } };

// Tata Investment report, part B: merges TATAINVEST.part2-6.js (built on TATAINVEST.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./TATAINVEST.ctx');
const P2 = require('./TATAINVEST.part2'), P3 = require('./TATAINVEST.part3'), P4 = require('./TATAINVEST.part4'), P5 = require('./TATAINVEST.part5'), P6 = require('./TATAINVEST.part6');
const { C, n0, n1, price, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medPre, medPost, pTitan, pRest, pNonT, tataListed, tpAt, up, chg, beDisc, tgtDelta, amcExtra, tsExtra, tsAt } = X;
const tata = Math.round(tataListed / ltv * 100), atPost = tpAt({ d: medPost }), atAmc = tpAt({ x: amcExtra });

const cover = {
  headline: 'A good portfolio priced as if the Tata Sons listing were worth more than 326 shares: SELL',
  lead: `Tata Investment owns a ₹${n0(ltv)} cr basket (before tax), ${tata}% of it listed Tata companies led by Titan, Tata Consumer, Trent and Tata Capital: ₹${n0(ps(ltv))} a share. The stock trades at ₹${n1(price)}, only **${n1(now.disc)}% below**. Since 2021 its discount has ranged from a 47% premium to 67%; we use its median, ${derived.base}%, as our holdco rule requires. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The rule's answer hangs on whether the 2021-23 history still counts; since March 2024 the median is ${n1(medPost)}%, which would be a HOLD. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount closed on a story, not on the company', p: `Before 2023 the stock traded 46-67% below its holdings. It closed the gap as the market bet on a Tata Sons listing. The portfolio, payout and management did not change. At ${n1(now.disc)}% it sits far inside its ${derived.base}% median.` },
    { h: 'The Tata Sons stake is tiny', p: `326 shares, carried at ₹1.9 cr. Even at ₹10.5 lakh crore for all of Tata Sons they are worth about ₹${n0(tsAt(10.5))} cr, ${n1(tsAt(10.5) / ltv * 100)}% of the value. The RBI's 12-Sep-2026 rejection and the board's listing plan give them a price, not size.` },
    { h: 'You are buying expensive Tata consumer stocks through a wrapper', p: `Titan alone is ${Math.round(pTitan.value / ltv * 100)}% of the value. We rate Titan, Trent and Indian Hotels SELL; at our targets for the seven Tata stocks we cover, Tata Investment is worth ₹${n0(tpAt({ x: tgtDelta }))}.` },
    { h: 'A clean, well-run holdco, which is why the discount is "only" 22%', p: `No debt, quarterly disclosure of its value, a 40% payout, a record of beating the BSE 200. Tata AMC is worth more than the books say (₹${n0(atAmc)} at listed-AMC multiples). That is the case for a narrower discount than other holdcos, not for none.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'GREEN' }],
  catalysts: [
    'Tata Sons\' listing plan: timing, size and price. A listing gives the 326 shares a price; it may also end the story that re-rated the stock.',
    'Tata Investment\'s Q2FY27 results (due by mid-November 2026): total equity at 30-Sep and any split of the Q1 fair-value gain.',
    'Results and prices of Titan, Tata Consumer, Trent and Tata Capital, two-thirds of the listed book.',
    'A Tata AMC listing or stake sale, which would put a market price on the associate.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a fine portfolio, a clean company, and a price that assumes the 2024 re-rating is permanent',
  blocks: [
    { callout: `**What you are buying:** for each share, ₹${n0(ps(tataListed))} of listed Tata companies, ₹${n0(ps(pNonT.value))} of other listed shares and ₹${n0(ps(pRest.value))} of unlisted holdings, funds and other assets (before tax), with Tata Sons controlling 73.4%.` },
    { callout: `**What you are paying:** ₹${n1(price)}, or ${n1(100 - now.disc)}% of that value. The median since 2021 is ${100 - derived.base}%; before 2024 it was about ${Math.round(100 - medPre)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The discount returns to its 2021-23 median', 'Low to medium', `Value ₹${n0(tpAt({ d: medPre }))} (${chg(up(tpAt({ d: medPre })))})`],
      ['Tata Sons lists and the "proxy" premium goes', 'Medium', 'The reason to pay near full value disappears once Tata Sons can be bought directly'],
      ['Titan, Trent and the hotels de-rate to our targets', 'Medium', `Value ₹${n0(tpAt({ x: tgtDelta }))} at the base discount`],
      ['The unexplained Q1FY27 gain reverses', 'Low', 'About ₹2,500 cr, ₹38 a share after the discount'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The post-2024 pricing lasts', 'Medium', `At the post-2024 median of ${n1(medPost)}% the stock is worth ₹${n0(atPost)}: HOLD. This is the regime-break risk to our view`],
      ['Tata AMC is valued like listed AMCs', 'Medium', `+₹${n0(amcExtra)} cr gives ₹${n0(atAmc)}: HOLD at the edge`],
      ['Tata Sons lists at a high value', 'Medium', `Each ₹1 lakh crore of Tata Sons value adds only about ₹${n1(tsAt(1) * (1 - derived.base / 100) / X.sh)} a share`],
      ['A 10% market rise', 'Medium', `Holdings +10% gives ₹${n0(tpAt({ f: 1.1 }))}: HOLD`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      '**Do not buy it as a Tata Sons proxy.** The stake is 326 shares; a listing helps the story more than the value.',
      '**For the Tata consumer names, buy them directly.** You avoid paying full price for a wrapper that history says deserves a discount.',
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${n0(sellAbove)}, BUY below ₹${n0(buyBelow)}. At today's price, HOLD if the discount settles below ${n1(beDisc)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since 2021` }, { k: 'Listed Tata share of value', v: `${tata}%`, d: 'at 30-Sep-2026 closes' }, { k: 'Tata Sons shares owned', v: '326', d: `~₹${n0(tsAt(10.5))} cr at ₹10.5 lakh crore` }, { k: 'Dividend, FY26', v: '₹3.40', d: '40% of EPS' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company (holdco)', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and other assets are worth, less what the holding company owes. Here: before tax on any sale.'], ['Holding-company discount', '1 − market value ÷ look-through value. Negative means a premium.'],
  ['Total equity (post-tax)', 'The company\'s own published value: investments at market or estimated value, less deferred tax and other liabilities.'], ['Deferred tax', 'Tax that would be due on unrealised gains if the shares were sold.'], ['Sum of the parts', 'Valuing each holding separately and adding them up.'],
  ['Associate', 'A company in which the holding company has significant influence (usually 20-50%); its profit share is added to consolidated profit.'], ['Other comprehensive income (OCI)', 'Gains and losses, such as changes in the value of shares held, that go to reserves rather than profit.'], ['Fair value (level 3)', 'A value estimated by the company when there is no market price.'],
  ['Upper-layer NBFC', 'An RBI category for the largest non-bank finance companies; they must list their shares within three years.'], ['Cross-holding', 'Two companies owning shares in each other.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.stakes, P3.others, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY24': 'Consolidated revenue +39%. Standalone (AR FY25): dividends ₹226 cr vs ₹188 cr, interest ₹54 cr, fund gains ₹42 cr.', 'sales@FY25': 'Consolidated revenue −21% (Screener). Standalone dividends still rose to ₹272 cr (AR FY25); the consolidated fall is not explained in the filings we read.', 'sales@FY26': 'Dividends ₹291 cr (standalone) and ₹87 cr of fund gains.',
    'otherIncome@FY26': 'Share of associates ₹117 cr, almost all Tata Asset Management.', 'pat@FY26': 'Excludes ₹345 cr of after-tax gains on selling shares, which went to reserves.', 'pat@FY25': 'Excludes ₹388 cr of after-tax gains on selling shares.',
    'netWorth@FY26': 'Fell as the portfolio lost value in Jan-Mar 2026 (other comprehensive income −₹2,169 cr standalone).', 'pat@Q1FY27': 'Standalone dividends +51%; fund gains turned negative. The portfolio gained ₹5,115 cr before tax in OCI.',
    'sales@FY27E': 'Dividend growth on the current portfolio.', 'otherIncome@FY27E': 'Share of associates growing with Tata AMC.',
  } };

// Authum report, part B: merges AIIL.part2-6.js (built on AIIL.ctx.js) and adds the cover, summary, glossary and statement
// notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./AIIL.ctx');
const P2 = require('./AIIL.part2'), P3 = require('./AIIL.part3'), P4 = require('./AIIL.part4'), P5 = require('./AIIL.part5'), P6 = require('./AIIL.part6');
const { F6, Q1, n0, n1, n2, price, ps, rating, buyBelow, sellAbove, ruleText, book, bps, derived, now, medPre, medPost, pInv, tpAt, up, chg, beHold, listedInv } = X;
const at2 = tpAt({ m: 100 }), atPost = tpAt({ m: medPost });

const cover = {
  headline: `A fund with a ticker, priced at ${n1(now.pb)}x its book: SELL`,
  lead: `Authum owns a ₹${n0(book)} cr book (30-Jun-2026): mostly listed and unlisted shares at fair value, plus a ₹${n0(X.pLend.value)} cr credit book built from the Reliance finance companies. That is ₹${n1(bps)} a share. The stock trades at ₹${n1(price)}, a **${n0(now.prem)}% premium**. No broker covers it, so we apply our holding-company rule: book adjusted by the stock's own median since 2021, a ${derived.base}% premium (${n2(1 + derived.base / 100)}x book). That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The answer hangs on the window: since mid-2024 the median is ${n0(medPost)}% (₹${n0(atPost)}, a HOLD). The value we would underwrite is about 2.0x book, ₹${n0(at2)}: still a SELL. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The premium is new and rests on one family', p: `From 2021 to early 2024 the stock traded near book (median premium ${n1(medPre)}%). Since mid-2024 the market has paid 1.8-3.1x for the promoter family's record. The book did compound more than ten-fold, but nothing guarantees the next five years.` },
    { h: 'The profit that built the book is running out', p: `FY24-FY26 profit leaned on recoveries from the Reliance books (₹${n0(F6.revMix.recoveries)} cr in FY26 alone); the acquired book is down to ₹${n0(F6.acquired)} cr. FY26 total comprehensive income was ₹${n0(F6.tci)} cr. From here the book grows only with markets and new lending.` },
    { h: 'Promoter-group concentration, as the filings word it', p: 'The promoter holds 65.3% directly and her company Mentor Capital 3.5%; Mentor Capital lent ₹3,047 cr in FY26, holds ₹2,050 cr of preference shares and may lend up to ₹5,000 cr more. A family director is interim CFO. The Enforcement Directorate "has initiated inquiry" into pre-acquisition transactions of the Reliance entities.' },
    { h: 'A good book is not a cheap stock', p: `The investment book (₹${n0(ps(pInv.value))} a share) is real and marked to market. Paying ${n1(now.pb)}x for it means paying ₹${n0(price - bps)} a share for future skill. A 10% fall in the listed holdings takes about ₹${n0(listedInv / 10)} cr off book.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'RED' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): book value at 30-Sep after the Jul-Sep market move.',
    'The 28-Sep-2026 AGM vote on borrowing up to ₹5,000 cr from Mentor Capital and on the independent directors.',
    'Appointment of a permanent CFO; any progress in the Enforcement Directorate inquiry or the SAT appeal against the SEBI order on OEDL.',
    'Broader coverage and index inclusion after the NSE listing, which could sustain the premium.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an exceptional record, a family-run book, and a price that assumes the record continues',
  blocks: [
    { callout: `**What you are buying:** for each share, ₹${n0(ps(pInv.value))} of investments (78% listed at Mar-26), ₹${n0(ps(X.pLend.value))} of loans and ₹${n0(ps(X.pArc.value + X.pRent.value))} of ARC and property, at 30-Jun-2026 book, controlled 68.8% by one family.` },
    { callout: `**What you are paying:** ₹${n1(price)}, or ${n2(now.pb)}x that book. The median since 2021 is ${n2(1 + derived.base / 100)}x; before mid-2024 it was about ${n2(1 + medPre / 100)}x.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The premium returns to the 2021-24 level', 'Medium', `Value ₹${n0(tpAt({ m: medPre }))} (${chg(up(tpAt({ m: medPre })))})`],
      ['A 20% fall in mid-cap prices', 'Medium', `Book −₹${n0(listedInv * 0.2)} cr; at today's premium ₹${n0(tpAt({ m: now.prem, f: 0.8 }))}`],
      ['A governance or regulatory event (ED inquiry, related-party terms)', 'Low to medium', 'The market priced Authum near book when trust was lower; a premium can vanish fast'],
      ['Credit losses on the new book', 'Medium', `Q1FY27 impairment ₹${n0(Q1.impairment)} cr against ₹${n0(X.SQ[4].lend)} cr of lending income`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The post-2024 premium lasts', 'Medium', `At ${n0(medPost)}% the stock is worth ₹${n0(atPost)}: HOLD. This is the regime-break risk to our view`],
      ['Another ₹2,500 cr quarter like Q1FY27', 'Medium', `Book +15%: at the base premium ₹${n0(tpAt({ x: 2594 }))}; at the post-2024 premium ₹${n0(tpAt({ m: medPost, x: 2594 }))}`],
      ['A large exit or distressed deal at a big gain', 'Medium', 'The company has done this before (FY25 exits ₹1,797 cr)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The value we would underwrite is ₹${n0(at2)} (2.0x book).** Even on the floor of the post-2024 range, the stock is a SELL.`,
      '**If you want the family\'s record, size it as a high-risk position.** It is a one-family fund with no independent CFO and no dividend.',
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${n0(sellAbove)}, BUY below ₹${n0(buyBelow)}. At today's price, HOLD needs a premium above ${n0(beHold)}% to be the norm.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Price to book', v: `${n2(now.pb)}x`, d: `${n2(1 + derived.base / 100)}x median since 2021` }, { k: 'Book per share', v: `₹${n1(bps)}`, d: '30-Jun-2026' }, { k: 'Promoter group', v: '68.8%', d: 'plus the main lender' }, { k: 'FY26 total comprehensive income', v: `₹${n0(F6.tci)} cr`, d: 'profit ₹1,931 cr, OCI −₹1,985 cr' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['NBFC', 'Non-banking financial company: a lender or investment company registered with the RBI that does not take public deposits.'], ['Book value (net worth)', 'What the company owns less what it owes, here with investments at market or estimated value.'], ['Price to book (P/B)', 'Market value ÷ book value. 1.0x = the market pays exactly book.'],
  ['Premium / discount to book', 'P/B − 1. Holding companies usually trade at a discount; Authum trades at a premium.'], ['Other comprehensive income (OCI)', 'Gains and losses, such as changes in the value of shares held, that go to reserves rather than profit.'], ['Total comprehensive income (TCI)', 'Profit plus OCI: the change in book value before dividends and capital moves.'],
  ['Fair value (level 3)', 'A value estimated by the company when there is no market price.'], ['Stage 3 / ECL', 'Loans in default and the expected credit loss provided against them.'], ['ARC', 'Asset reconstruction company: buys bad loans from banks and NBFCs to recover them.'],
  ['MOIC', 'Multiple of invested capital: what an investment returned ÷ what it cost.'], ['Bargain-purchase gain', 'A gain booked when assets are bought for less than their fair value (here, RCFL in FY23).'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.investments, P3.credit, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'otherIncome@FY23': 'Mostly the ₹4,286 cr exceptional (bargain-purchase) gain on acquiring Reliance Commercial Finance.', 'pat@FY23': 'Almost all one-off: the RCFL bargain-purchase gain.',
    'sales@FY24': 'Recoveries and write-backs ₹2,051 cr on the acquired books; investment income ₹1,803 cr.', 'pat@FY24': 'Expenses were negative (provision write-backs).',
    'sales@FY25': 'Investment income ₹2,663 cr (exits realised ₹1,797 cr of profit); recoveries ₹1,145 cr.', 'sales@FY26': 'Investment income fell to ₹164 cr; recoveries ₹1,779 cr; interest ₹552 cr.',
    'pat@FY26': 'Profit to owners ₹1,931 cr, but OCI −₹1,985 cr: total comprehensive income −₹54 cr.', 'netWorth@FY26': 'Flat: profit offset by the fall in shares held through OCI.',
    'pat@Q1FY27': 'Investment segment income ₹1,249 cr; OCI +₹1,483 cr; book +₹2,594 cr.', 'sales@FY27E': 'Q1 actual plus an average quarter; recoveries fade.',
  } };

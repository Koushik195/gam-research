// KEC report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./KEC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, price, OWN, OWN26, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, medTp, Q1, FY26, A26, stMult, tpAt, ND, sepNow, DCFALT, trailPe } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100;
const eps1pp = y => F.sales[y] * 0.01 * tx / F.shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const epsDebt = 1000 * AS._interestRate / 100 * tx / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a low-return contractor at a low price; the rating is robust, the target is not',
  blocks: [
    { callout: `**What you are buying:** one of the world's larger power-transmission contractors, with its own tower plants on four continents, a ₹${n0(Q1.orderBook)} cr order book (${n1(Q1.orderBook / A26.rev)} years of revenue) and a market that is growing in India, the Gulf and the US. Also: an EBITDA margin of 7%, a return on equity of 10%, ₹${n0(Q1.netDebtAcc)} cr of net debt including acceptances against ₹${n0(FY26.netWorth)} cr of net worth, finance costs that take 40% of EBITDA, and guidance that has been missed in most recent years.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x trailing earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, on forecasts that are already below the street's. For five years the market paid about 30x next-year earnings; since April 2026 it has paid ${n1(OWN26.med)}x. Our rule-based target of {{dcf.tp|inr}} assumes the old multiple (less a small sector move) returns; brokers assume ${stMult}x and get ₹${n1(medTp)}. Even at ${ALT.w26}x, the multiple of the last six months, our EPS gives ₹${n0(altTp.w26)}, ${Math.round((altTp.w26 / price - 1) * 100)}% above the price. The DCF disagrees (₹${n0(DCFALT.engine)}-${n0(DCFALT.d110)}): on cash, not earnings, the stock is not cheap until working capital falls.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margin stays at 6-6.5%: the West Asia disruption lasts, or fixed-price contracts absorb more freight, metal and labour cost', 'Medium-High', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%). Our bear case (margin 5.5-6.6%, ${MULT.bear}x) gives {{scen.bear.tp|inr}}`],
      ['Debt keeps rising: working capital stays above 130 days', 'Medium-High', `Each ₹1,000 cr of extra net debt costs ~₹${n1(epsDebt)} of EPS; at ₹${n0(ND[3])} cr (our Mar-29E) debt would be ${n1(ND[3] / F.ebitda[2])}x EBITDA`],
      ['Stuck receivables need provisions: Jal Jeevan Mission (₹800-900 cr, half overdue), Afghanistan (~₹300 cr), railway and metro claims', 'Medium', 'A ₹300 cr write-off is about half of one year\'s net profit'],
      ['The multiple does not recover: the market keeps valuing KEC as a low-return contractor', 'Medium-High', `At ${ALT.w26}x our target would be ₹${n0(altTp.w26)}; at Geojit's 11x, ₹${n0(tpAt(11))} (HOLD)`],
      ['Another equity issue to repair the balance sheet', 'Low-Medium', 'The 2024 QIP was at ₹955; one near today\'s price would dilute far more per rupee raised'],
      ['Gulf concentration (~25% of book plus L1) and 10-35% retention on those contracts', 'Medium', 'Revenue slips and cash is held back, as in Q4FY26-Q1FY27'],
      ['Commodity and currency swings on fixed-price orders; Brazil and Mexico operations (SAE)', 'Medium', 'FY22-23 showed the scale: margin fell to 4.6%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back above 7% for two quarters', 'Medium', 'Q2 and Q3FY27 results (Q2 due by mid-November 2026)'],
      ['Net debt incl. acceptances falls towards ₹5,500 cr', 'Low-Medium', 'September 2026 and March 2027 balance sheets; Afghanistan and water collections'],
      ['T&D margin disclosed, or civil and railway closures completed', 'Medium', 'Presentation disclosure; transportation revenue stabilising'],
      ['Large T&D wins at stated margins (HVDC, Gulf)', 'Medium', 'Order intake against the ₹30,000 cr aim'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change only far above today's price:** HOLD above ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n1(medTp)}; all of the gap to ours is the multiple (${peMult}x against ${stMult}x), partly offset by our lower EPS.`,
      `**Treat the target as the top of a range.** The same EPS at the post-April-2026 multiple (${ALT.w26}x) gives ₹${n0(altTp.w26)} and at the street's ${stMult}x ₹${n0(tpAt(stMult))}; both are BUYs on our rule. The first evidence either way is the margin in the next two quarters.`,
      `**Biggest swing factors:** margin (1pp = ~₹${n1(eps1ppSep)} of EPS = ₹${n0(Math.round(eps1ppSep * peMult / 5) * 5)} a share at ${peMult}x, ₹${n0(Math.round(eps1ppSep * ALT.w26 / 5) * 5)} at ${ALT.w26}x) and debt (₹1,000 cr = ~₹${n1(epsDebt)} of EPS).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Aug-2026', v: `₹${n0(Q1.orderBook)} cr`, d: `${n1(Q1.orderBook / A26.rev)}x FY26 revenue` },
      { k: 'EBITDA margin, FY26 / Q1FY27', v: `${n1(FY26.ebitdaMargin)}% / ${n1(Q1.ebitdaMargin)}%`, d: '10%+ in FY18-20' },
      { k: 'Net debt incl. acceptances', v: `₹${n0(Q1.netDebtAcc)} cr`, d: `₹${n0(X.A25.netDebtAcc)} cr at Mar-2025` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `five-year forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price.'],
      ['T&D', 'Transmission and distribution: high-voltage lines, towers and substations that carry power from plants to users.'],
      ['765 kV / HVDC', 'The highest-voltage alternating-current lines used in India; high-voltage direct-current lines for very long distances.'],
      ['L1', 'Lowest bidder in a tender: the order is likely but not yet awarded.'],
      ['Order book / order intake', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Contract assets', 'Work done and counted as revenue but not yet billed, plus money held back by the client.'],
      ['Retention', 'Part of each bill (10-35%) that the client keeps until the project is complete.'],
      ['Acceptances', 'Supplier bills that a bank pays on KEC\'s behalf; KEC repays the bank later with interest. KEC and we count them as debt.'],
      ['Net working capital days', 'Receivables, contract assets and inventory less payables and advances, in days of revenue (company definition).'],
      ['Expected credit loss (ECL)', 'A provision for receivables that may not be collected.'],
      ['QIP', 'Qualified institutional placement: new shares sold to institutions.'],
      ['Kavach', 'Indian Railways\' automatic train-protection system.'],
      ['Jal Jeevan Mission', 'The government programme for piped water to rural homes; states pay the contractors.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to KEC\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY16': 'SAE turnaround, better T&D profitability and faster closure of old projects (AR FY16).',
  'pat@FY17': 'Doubled: margin up again, to 9.7%.',
  'pat@FY18': 'Revenue +17% with a 10% margin; railways scaling up (AR FY18).',
  'ebitdaMargin@FY21': '8.7% from 10.3%: the first year of a decline that ended at 4.6% in FY23.',
  'ebitdaMargin@FY22': 'An unprecedented rise in commodity prices and losses in the Brazil subsidiary (AR FY22).',
  'sales@FY23': '+26%: execution catches up across T&D, civil and railways.',
  'ebitdaMargin@FY23': '4.6%, the low: orders priced before the commodity spike still being executed.',
  'pat@FY23': 'Halved: margin low and finance costs up 71% as rates and debt rose.',
  'pat@FY24': 'Doubled from a low base: margin 6.1%.',
  'pat@FY25': '+65%: margin 6.9%; QIP money cut debt in the second half.',
  'pat@FY26': '+6% only: includes a ₹58.8 cr labour-code provision (shown net in other income).',
  'cfo@FY26': 'Negative: receivables +₹1,423 cr, contract assets +₹1,084 cr.',
  'sales@Q2FY26': '+19%: T&D execution in India and the Gulf at its peak.',
  'sales@Q4FY26': '−7%: West Asia conflict delays shipments and sites.',
  'opm@Q1FY27': '5.8%: freight and insurance surcharges, labour shortages, ~₹300 cr of revenue deferred.',
  'pat@Q1FY27': '−42% on a year earlier.',
  'sales@FY27E': 'GAM: +7% against guidance of 12-15%.',
  'ebitdaMargin@FY27E': 'GAM: 6.5% after 5.8% in Q1.',
  'interest@FY28E': 'GAM: 9.5% on rising net debt incl. acceptances.',
};

module.exports = { risks, glossary, statementNotes };

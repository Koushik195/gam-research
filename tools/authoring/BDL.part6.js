// BDL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./BDL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, epsSep, tpAt, rating, buyBelow, sellAbove, b, medTp, epsCagr, mcap, SG, byFY } = X;
const RPO = SG.rpo;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a nominated monopoly with a full order book, a weak delivery record and a price that already assumes the turn',
  blocks: [
    { callout: `**What you are buying:** India's missile production house, with an order book of ₹${n0(RPO.total)} cr (10.7 years of FY26 revenue), ~₹128 a share of cash, no debt, a FY26 EBITDA margin of 9% and a ${n1(A.roe[b])}% ROE, owned 74.93% by its main customer. Ten years of flat profit; the recovery we model is from the company's own delivery schedule, not yet from results.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS (₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}}), for EPS growth of ~${Math.round(epsCagr)}% a year to FY29E from a depressed base. Before the 2023-24 re-rating the stock traded at ${n1(byFY(2022).med)}-${n1(byFY(2023).med)}x forward earnings; since April 2024 at ${n1(OWNB.min)}-${n1(OWNB.max)}x. On the house rule we pay ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The DCF (₹${n0(X.mv('dcf').value)}) says the price is about fair; the street's median target is ₹${n0(medTp)} at ~40x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['QRSAM signed (~₹10,000-12,000 cr for BDL) and MRSAM/VSHORADS/MPATGM contracts after the Jul-2026 DAC approvals', 'Medium-high', 'Cabinet Committee on Security approval; BSE order filings'],
      ['Held inventory clears: H2FY27 revenue of ~₹3,500 cr+', 'Medium', 'Q2/Q3 revenue; finished goods and inventory in the half-year balance sheet'],
      ['Margin back to 16%+ as volume absorbs fixed cost', 'Medium', 'Quarterly EBITDA margin; import content; liquidated damages'],
      ['A permanent CMD and a full board', 'Medium', 'Ministry appointments; independent directors'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another year of slipped deliveries (clearances, vendor radars and seekers)', 'Medium-high', 'FY27E revenue near ₹3,800 cr (our bear); liquidated damages on ₹514 cr of exposure'],
      ['Defence de-rating toward pre-2024 multiples', 'Medium', `At the bear multiple (${MULT.bear}x, where it traded in FY22-23) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
      ['Private-sector missile makers win next-generation programmes', 'Medium', 'Lower long-run share; pressure on nomination-based pricing'],
      ['Government offer for sale from its 74.93%', 'Low-medium', 'A few weeks of supply at a small discount; no change to value'],
      ['Lower deposit rates or advances lagging deliveries', 'Medium', 'Each 1pp on ~₹5,000 cr of cash is ~₹50 cr of pre-tax profit (~₹1.0 of EPS)'],
      ['Margin stays at FY25-26 levels', 'Medium', `Each 1pp of margin is ~₹${n1(F.sales[1] * 0.01 * 0.745 / F.shares)} of FY28E EPS`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule we would stay buyers below ~₹${n0(buyBelow)}** and turn sellers above ~₹${n0(sellAbove)} on today's numbers. Our conviction is lower than the upside suggests: the target rests on a multiple from a re-rated history, and the DCF and the pre-2024 window are both below today's price.`,
      `**Biggest swing factor:** the window. The post-2024 window gives ~₹${n0(tpAt(ALT.postBreak))}, the pre-2024 window ~₹${n0(tpAt(ALT.preBreak))}; each 5x on Sep-28E EPS of ₹${n1(epsSep.base)} is ~₹${n0(Math.round(5 * epsSep.base / 10) * 10)} a share.`,
      '**What would change our mind on the business:** two quarters of deliveries near the company\'s schedule (₹4,650 cr in FY27), with margin at 14-15%, would lift our FY28-29 numbers toward the street; another slip would cut them toward the bear case.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Mar-2026', v: `₹${n0(RPO.total)} cr`, d: '10.7x FY26 revenue' },
      { k: 'Due within a year (company)', v: `₹${n0(RPO.y1)} cr`, d: '1.9x FY26 revenue' },
      { k: 'Other income ÷ pre-tax profit, FY26', v: '75%', d: 'interest on customers\' advances' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['SAM / AAM / ATGM', 'Surface-to-air missile; air-to-air missile; anti-tank guided missile.'],
      ['Akash, MRSAM, QRSAM, VSHORAD', 'Indian air-defence missiles: Akash (medium range), MRSAM (medium range, developed with Israel), QRSAM (quick-reaction, short range), VSHORAD (very short range, shoulder-fired or vehicle-mounted).'],
      ['Astra', 'India\'s beyond-visual-range air-to-air missile, carried by fighter jets.'],
      ['Milan 2T, Konkurs-M, Invar, Nag, Helina', 'Anti-tank missiles: the first three built by BDL under licence; Nag and its helicopter-launched version Helina designed by DRDO.'],
      ['DRDO', 'Defence Research and Development Organisation: the government\'s defence design laboratories; BDL produces many of its missiles.'],
      ['DPSU', 'Defence public sector undertaking: a state-owned defence company (BDL, HAL, BEL and others).'],
      ['Order book', 'Value of signed contracts not yet delivered and billed.'],
      ['Value of production', 'Revenue plus the change in finished goods and work in progress: what the factories made in the year, delivered or not.'],
      ['Contract liabilities (advances)', 'Money received from customers before delivery; a liability until the missiles are delivered.'],
      ['Liquidated damages (LD)', 'Contractual penalties for late delivery, deducted from what the customer pays.'],
      ['Onerous contract', 'A contract expected to cost more than it earns; the expected loss is provided for at once.'],
      ['OFS', 'Offer for sale: the government sells shares on the exchange, usually at a small discount.'],
      ['DIPAM', 'Department of Investment and Public Asset Management: sets dividend and disinvestment policy for state-owned companies.'],
      ['DAC / AoN', 'Defence Acquisition Council and its Acceptance of Necessity: the first approval step for a defence purchase.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow: future free cash flows discounted at the cost of capital (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY17': '₹4,887 cr: the decade\'s peak (company "turnover" peak ₹4,588 cr in FY18).',
  'sales@FY21': '−38%: Covid; supply chains disrupted and deliveries delayed (AR).',
  'cfo@FY23': '₹2,130 cr: large customer advances on new orders.',
  'ebitdaMargin@FY24': '22.6%: favourable mix; PAT a record ₹613 cr on revenue of ₹2,369 cr.',
  'sales@FY25': '+41%: exports ₹1,270 cr (+689%); 53% of the year in Q4.',
  'ebitdaMargin@FY25': '14.1%: ₹141 cr onerous-contract provision and ₹91 cr of receivable impairment.',
  'sales@FY26': '−27%: Akash batches awaiting clearance and Astra seekers late (~₹2,000 cr slipped); inventory ₹2,645 → ₹4,626 cr.',
  'ebitdaMargin@FY26': '9.2%: fixed costs on lower revenue; ₹113 cr of liquidated damages deducted from revenue.',
  'otherIncome@FY26': '₹424 cr: interest on deposits ₹298 cr, LD recovered from suppliers ₹46 cr, FX gain ₹57 cr.',
  'sales@Q4FY26': '₹480 cr: deliveries deferred into FY27.',
  'sales@Q1FY27': '+131%: Akash deliveries resumed; margin 14.5%.',
  'sales@FY27E': 'GAM: ₹4,500 cr, inside the company\'s ₹4,650 cr within-a-year schedule; back-ended.',
  'sales@FY28E': 'GAM: +31%, the 1-2 year slice of the book (₹5,600 cr) plus new orders.',
  'ebitdaMargin@FY28E': 'GAM: 16% as volume absorbs fixed employee cost; import content caps it.',
};

module.exports = { risks, glossary, statementNotes };

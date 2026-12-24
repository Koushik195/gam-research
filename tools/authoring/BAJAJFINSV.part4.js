// Bajaj Finserv report, part B-4: competitive advantage and earnings quality.
const X = require('./BAJAJFINSV.ctx');
const { C, n0, n1, GEN100, LIFE100 } = X;
const F6 = C.fy26, Q1 = C.q1fy27;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: Bajaj Finance has a real moat; the insurers a modest one; the holdco itself none',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Bajaj Finance', 'The insurers', 'Bajaj Finserv itself'], wide: [1, 2, 3], rows: [
      ['Scale and cost', `Strong: India\'s largest consumer lender, AUM ₹${n0(Q1.baf.aum)} cr, 1.61 crore new loans in Q1FY27`, 'Mid-sized: Bajaj General among the larger private general insurers; Bajaj Life growing faster than the industry', 'Not relevant: a holding company'],
      ['Distribution and data', 'Strong: point-of-sale finance across consumer-durable stores, a large customer base to cross-sell to', 'Good: bank, broker and agency channels; group cross-sell', 'Group brand and the "one Finserv" cross-sell'],
      ['Pricing power', 'Moderate: competes with banks; sets prices on risk', 'Low in motor and fire (soft pricing), better in retail health and protection', 'None'],
      ['Returns', `High: ROE ${Q1.baf.roe}% in Q1FY27`, 'Bajaj General ROE ~17% on capital at 200% solvency (company); Bajaj Life\'s accounting profit is small', 'Consolidated ROE ~13%; on the market value of its holdings much lower'],
      ['**Verdict**', '**Real, durable advantages**', '**Modest**', '**No moat.** It is the vehicle through which the family controls the financial businesses'],
    ], source: 'Q1FY27 presentation and call; FY26 annual report; our published Bajaj Finance report' } },
    { callout: '**Honest verdict:** what you buy in Bajaj Finserv is half of a very good lender and three-quarters of two decent insurers. The holding company adds coordination and capital, not a competitive edge of its own.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but consolidated profit hides how little cash reaches the holdco',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Minorities', `Consolidated profit ₹${n0(F6.patConsolidated)} cr in FY26; ₹${n0(F6.patAttrib)} cr belongs to Bajaj Finserv. Ratios on the before-minorities line (as some data sites show) overstate earnings by half.`, 'Watch'],
      ['Mark-to-market gains', 'The insurers\' equity gains run through profit (Q1FY27 ₹182 cr unrealised) or other comprehensive income; the company says attributable profit grew 5% in Q1FY27 without them, against 12% reported.', 'AMBER'],
      ['One-offs', 'FY26: ₹1,406 cr accelerated provision at Bajaj Finance (Q3FY26) and a labour-code charge (₹261 cr after tax at Bajaj Finserv, Screener).', 'Watch'],
      ['Insurer values', `Carried at cost in Bajaj Finserv\'s own books (₹${n0(C.stakes.insurers.cost.general + C.stakes.insurers.cost.life)} cr). The ₹${n0(Math.round((GEN100 + LIFE100) / 1000) * 1000)} cr fair value we use comes from Bajaj Holdings\' level-3 valuation, not from Bajaj Finserv.`, 'AMBER'],
      ['Life-insurance profit', `Bajaj Life\'s accounting profit (₹${n0(F6.lifePat)} cr in FY26) says little about its value; value of new business (₹${Q1.life.vnb} cr in Q1FY27) and embedded value are the measures brokers use.`, 'Watch'],
      ['Auditor', 'KKC & Associates; unmodified opinion on the FY26 accounts.', 'GREEN'],
    ], source: 'FY26 annual report; Q1FY27 presentation p4; Screener.in' } },
    { callout: '**Overall: GREEN to AMBER.** We found nothing wrong in the accounts. Reported profit is mostly Bajaj Finance\'s, and the value of the insurers is an estimate made by a group company.' },
  ],
};
module.exports = { moat, quality };

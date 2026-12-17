// JSW Holdings report, part B-4: competitive advantage and earnings quality.
const X = require('./JSWHL.ctx');
const { C, n0, n1 } = X;
const F6 = C.fy26;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: JSW Steel has scale; JSW Holdings has none of its own',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'JSW Steel (the main holding)', 'JSW Holdings itself'], wide: [1, 2], rows: [
      ['Scale and cost', 'Strong: India\'s largest steelmaker by volume, with captive iron ore growing', 'Not relevant: three employees, ₹14 cr of costs'],
      ['Pricing power', 'Low: steel prices are set by the cycle and trade policy', 'None'],
      ['Customer lock-in', 'Low', 'Its "customers" are group companies that borrow from it'],
      ['Returns', 'Cyclical; good at today\'s spreads', `0.4% on book in FY26 (₹${n1(F6.patCons)} cr on ₹33,011 cr)`],
      ['**Verdict**', '**A real edge in scale and growth**', '**No moat.** It has a permanent block of JSW Steel shares, not an advantage'],
    ], source: 'Our published JSW Steel report; FY26 annual report' } },
    { callout: '**Honest verdict:** JSW Holdings has no competitive advantage. It is a vehicle that keeps 7.42% of JSW Steel in the promoter group\'s hands. That is worth a great deal to the family and much less to a minority shareholder, which is what the discount measures.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but most of the value sits in a line the market cannot check',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Valuation of private holdings', '₹13,818 cr of unquoted shares and preference shares (37% of assets) at "adjusted net value", a level-2 estimate. The auditor lists it as a key audit matter.', 'AMBER'],
      ['Gains outside profit', `Fair-value gains go to other comprehensive income (₹${n0(F6.oci)} cr after tax in FY26). Profit shows only dividends and interest, so P/E says little.`, 'Watch'],
      ['Related parties', 'All loans, pledge fees and advisory fees are with promoter-group companies; the auditor\'s second key audit matter is the completeness of related-party disclosure.', 'AMBER'],
      ['Loan quality', `₹${n0(C.loans.mar26)} cr unsecured; no loss allowance; interest receivable fell from ₹22 cr to ₹3 cr in FY26.`, 'Watch'],
      ['One-offs', `₹${n1(F6.exceptional)} cr exceptional charge in FY26 (past-service gratuity under the new Labour Codes).`, 'GREEN'],
      ['Cash conversion', 'Operating cash flow tracks profit (FY26 ₹140 cr); capex is negligible (office equipment) and there is no debt.', 'GREEN'],
      ['Auditor', 'H P V S & Associates. Unmodified opinion for FY26.', 'GREEN'],
    ], source: 'FY26 annual report (independent auditor\'s report, notes 7, 8, 29 and 31)' } },
    { callout: '**Overall: AMBER.** We found no sign that the accounts are wrong. But more than a third of the assets are valued by management from the accounts of private family companies, and every source of income comes from the same group.' },
  ],
};
module.exports = { moat, quality };

// Bajaj Holdings report, part B-4: competitive advantage and earnings quality.
const X = require('./BAJAJHLDNG.ctx');
const { C, n0, n1 } = X;
const F6 = C.fy26;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: the companies it owns have moats; BHIL itself has none',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Bajaj Auto and Bajaj Finserv (the holdings)', 'BHIL itself'], wide: [1, 2], rows: [
      ['Scale and cost', 'Strong: India\'s largest two- and three-wheeler exporter; India\'s largest consumer lender (via Bajaj Finance)', 'Not relevant: a holding company with a small staff'],
      ['Brand and distribution', 'Strong in both', 'None of its own'],
      ['Pricing power', 'Moderate (motorcycles); low in lending, set by funding costs and competition', 'None'],
      ['Returns', 'High: Bajaj Auto and Bajaj Finance earn ROE near or above 20%', `Consolidated ROE ~12%; on market value of its holdings, about 4%`],
      ['**Verdict**', '**Real, durable advantages**', '**No moat.** It owns a permanent block of two strong companies; that is an asset, not an advantage'],
    ], source: 'Our published Bajaj Auto and Bajaj Finance reports; FY26 annual report' } },
    { callout: '**Honest verdict:** BHIL has no competitive advantage of its own. It is the vehicle through which the Bajaj family controls its two listed groups. That is worth a lot to the family; to a minority shareholder it is worth the holdings less a discount.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; profit is mostly non-cash, and the insurance stakes are marked by the company',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Share of associates', `₹${n0(F6.shareOfAssociates)} cr of FY26 profit (79%) is BHIL\'s share of Bajaj Auto\'s and Bajaj Finserv\'s profit. Only their dividends (₹2,068 cr) arrived as cash.`, 'Watch'],
      ['One-offs', `FY26: ₹1,522 cr consolidated gain on the Bajaj Finserv block sale (₹1,983 cr standalone), shown as exceptional. FY24: ₹1,153 cr standalone profit on the Bajaj Auto buyback, inside revenue.`, 'AMBER'],
      ['Insurance stakes', `Bought for ₹${n0(C.stakes.insurance.cost)} cr in January 2026; carried at ₹${n0(C.stakes.insurance.fvMar26.total)} cr in March (level 3). The gain goes to other comprehensive income, not profit.`, 'AMBER'],
      ['Related parties', 'The insurance purchase was made alongside Bajaj Finserv and Jamnalal Sons; group companies pay BHIL for business support (₹31 cr from Bajaj Auto in FY26).', 'Watch'],
      ['Cash conversion', 'Standalone profit before the sale was ₹2,866 cr; dividends and interest are cash. No capex, no debt.', 'GREEN'],
      ['Auditor', 'Joint auditors; unmodified opinion; no key audit matters on the standalone accounts for FY26.', 'GREEN'],
    ], source: 'FY26 annual report (MD&A, standalone and consolidated statements, notes 5, 23 and 31); FY24 annual report' } },
    { callout: '**Overall: GREEN to AMBER.** We found nothing wrong in the accounts. Reported profit overstates the cash that reaches BHIL, and the new insurance stakes are valued by the company, but both are clearly disclosed.' },
  ],
};
module.exports = { moat, quality };

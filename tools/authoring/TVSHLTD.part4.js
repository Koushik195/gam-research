// TVS Holdings report, part B-4: competitive advantage and earnings quality.
const X = require('./TVSHLTD.ctx');
const { C, A26, n0, n1, SG } = X;
const E = SG.entitiesFy26, H = C.holdco, cfo = X.A.cfo;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: TVS Motor has one; TVS Holdings does not',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'TVS Motor', 'Home Credit India and TVS Credit', 'TVS Holdings itself'], wide: [1, 2, 3], rows: [
      ['Brand', 'Strong: Apache, Jupiter, iQube. Share up for two years running', 'Moderate: known at the shop counter, not by name', 'Collects a royalty for the TVS brand from group companies'],
      ['Scale and cost', 'Good, but margins (12.8%) are below Hero and well below Bajaj', 'Small next to bank-backed rivals', 'Tiny cost base: 60 people'],
      ['Customer lock-in', 'Low to moderate: service network and resale value', 'Low: borrowers switch easily', 'Not relevant'],
      ['Returns', 'High on the core business; Norton and e-bikes lose over ₹1,100 cr a year', 'TVS Credit earns good returns; Home Credit India has just turned profitable', 'Dividends and fees of ₹509 cr on assets worth ~₹1 lakh crore'],
      ['**Verdict**', '**A real edge** in product and speed', '**Not proven**', '**No moat.** It has control, not an advantage'],
    ], source: 'FY26 annual report; TVS Motor Q1FY27 results; our published TVS Motor report' } },
    { callout: '**Honest verdict:** TVS Holdings has no competitive advantage of its own. It has something different: permanent control of a very good company. Control is valuable to the family. It is worth much less to a minority shareholder, and that is what the discount measures.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the numbers look clean, but they are easy to misread',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Minorities', `Profit before minorities was ₹${n0(A26.consPatPreMi)} cr in FY26; only ₹${n0(A26.patAttr)} cr belongs to shareholders. Screener\'s "Net Profit" row shows the larger figure.`, 'AMBER: easy to overstate'],
      ['Asset not on the balance sheet', 'The ₹955 cr of TVS Motor preference shares was carried at nil cost and mentioned only in a note. Book value did not show it. The cash arrived in September 2026.', 'AMBER: understated, not overstated'],
      ['Changing segment figures', 'FY26 profit from financial services is ₹1,511 cr in the annual report and ₹1,424 cr in the Q1FY27 filing. FY25 was also changed between reports.', 'AMBER'],
      ['EBITDA includes lending income', `₹${n0(A26.fsEbitda)} cr of the ₹${n0(A26.consEbitda)} cr EBITDA is the lenders\' income before their own interest cost. EV/EBITDA is meaningless here.`, 'Watch'],
      ['Operating cash flow', `₹${n0(cfo[cfo.length - 1])} cr in FY26 against ₹3,390 cr of profit: loans given count as an operating outflow.`, 'AMBER: normal for lenders'],
      ['Losses inside the group', `Norton −₹${n0(-E.norton)} cr, Swiss e-bike unit −₹${n0(-E.ebike)} cr, DriveX −₹${n0(-E.driveX)} cr in FY26.`, 'Watch'],
      ['Auditor', 'N C Rajagopal & Co. No qualification for FY26. One key audit matter: the Home Credit India purchases.', 'GREEN'],
      ['Contingent liabilities', `₹${n1(H.contingent)} cr at the holding company.`, 'GREEN'],
    ], source: 'FY26 annual report (standalone and consolidated); Q1FY27 results filing (21-Jul-2026)' } },
    { p: 'About 5% of Q1FY27 revenue (₹877 cr) came from smaller subsidiaries whose numbers were certified by management, not reviewed by auditors. Together they lost ₹307 cr in the quarter. We think these are mostly the overseas units. This is allowed and disclosed, but the weakest part of the group is also the least checked.' },
    { callout: '**Overall: AMBER.** We found no sign that the accounts are wrong. They are hard to read because the parent owns half of a manufacturer and most of two lenders, and the line that matters (cash to the holding company) is not in the consolidated accounts at all.' },
  ],
};
module.exports = { moat, quality };

// Prime Focus report, part 6: glossary and statement notes.
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['VFX', 'Visual effects: images made or changed by computer and added to filmed scenes.'],
    ['DNEG', 'The London-based group, formed in 2014 from Prime Focus\'s effects business and Double Negative, that holds almost all of the operations. Prime Focus owns 88.3% after options.'],
    ['Outside holders (minorities)', 'Owners of the part of DNEG that Prime Focus does not own: United Al Saqer Group (7.5%) and holders of DNEG options (4.3%).'],
    ['Brahma AI', 'The group\'s software and AI arm (CLEAR, Metaphysic and DNEG tools), held through a Jersey company.'],
    ['Unbilled revenue', 'Work already counted as revenue, on the company\'s estimate of progress, but not yet invoiced to the customer.'],
    ['Line production', 'Running a film shoot (crew, locations, equipment) for a producer and recovering the cost with a fee.'],
    ['Government incentives', 'Tax credits paid by countries such as Canada, the UK and Australia for film work done there; the group books its share as revenue.'],
    ['Order book', 'Work under signed contracts that has not yet been done. "Pipeline" is work the company expects but has not signed.'],
    ['EBITDA', 'Operating profit before depreciation, interest and tax. Here it excludes other income, foreign-exchange gains and exceptional items. Screener\'s rounded figures give a FY26 margin of 30.5%; the company reports 30.4%.'],
    ['EV/EBITDA', 'Enterprise value (market value of the shares, plus the outside holders\' share, plus net debt) ÷ EBITDA.'],
    ['Net debt incl. leases', 'Borrowings and lease liabilities less cash and investments. The company\'s own figure leaves out leases.'],
    ['Sep-28E', 'Half of FY28E plus half of FY29E: the year the market will look at in September 2027.'],
    ['Sector move', 'How far the peers\' trailing multiples on 30-Sep-2026 sat from their own five-year medians (here a median 30% below).'],
    ['Trough year', 'A year whose EBITDA is below half the best of the previous three (FY24 here). Our rule leaves such years out of the history.'],
    ['Preferential issue / share swap', 'New shares sold to chosen investors. In September 2025 most were paid for with DNEG shares, not cash.'],
    ['Insolvency process (CIRP)', 'A court-supervised process a lender can start against a company that has not paid. Here it was admitted on 6-May-2026 and set aside on 10-Jul-2026 after a settlement.'],
    ['Exceptional items', 'Gains or losses the company shows separately as unusual.'],
    ['CCPS', 'Compulsorily convertible preference shares: shares that must turn into ordinary shares later; the form of the Brahma AI investment.'],
    ['Associate', 'A company in which the group has influence but not control; only its share of profit appears in the accounts.'],
    ['QIP', 'Qualified institutional placement: new shares sold to institutions.'], ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended required return on debt and equity (12.8% here).'],
  ], source: 'GAM Research; company definitions' } }],
};
const old = 'Before the period this report covers in detail; we have not researched the cause.';
const statementNotes = {
  'sales@FY16': 'A nine-month period (July 2015 to March 2016), so not comparable.', 'pat@FY16': old, 'sales@FY17': old, 'ebitdaMargin@FY17': old, 'pat@FY17': 'Other income of ₹121 cr, including exceptional gains; not researched further.', 'pat@FY18': old, 'pat@FY19': old, 'ebitdaMargin@FY19': old,
  'pat@FY20': 'Exceptional charges of ₹71 cr; finance costs ₹231 cr on EBITDA of ₹404 cr.', 'ebitdaMargin@FY21': 'Covid year: revenue fell 13% but costs fell faster; not researched further.', 'pat@FY21': 'Smaller loss on a higher margin.',
  'sales@FY22': 'Film production resumed after Covid.', 'pat@FY22': 'Exceptional charges of ₹180 cr; finance costs rose to ₹373 cr.', 'sales@FY23': 'The pre-strike peak.', 'pat@FY23': 'First profit since FY17: EBITDA ₹975 cr and other income of ₹219 cr.',
  'ebitdaMargin@FY24': 'Hollywood strikes: work stopped, staff costs did not (73% of revenue).', 'pat@FY24': 'Strike year loss.', 'ebitdaMargin@FY25': 'Staff cut to about 9,200; work resumed in the second half.', 'pat@FY25': 'Exceptional charges of ₹372 cr, including write-offs of older software and financial assets.',
  'sales@FY26': 'Large projects returned: VFX revenue +34%. Ramayana and Dune 3 named by the company.', 'ebitdaMargin@FY26': 'Record: 23.9% in Q1 rising to 35.3% in Q4. Company figure 30.4% (₹1,423 cr).', 'pat@FY26': 'Profit to owners; ₹301 cr before the outside holders\' ₹83 cr. Includes a ₹75 cr foreign-exchange gain.', 'eps@FY26': 'On 77.88 cr shares in issue at 30-Sep-2026; the audited figure is ₹3.94 on a weighted 55.5 cr shares.',
  'sales@FY27E': 'Q1 +24%; harder comparisons in the second half.', 'ebitdaMargin@FY27E': 'Q1FY27 23.8%; staff costs growing faster than revenue.', 'pat@FY27E': 'After the ₹65 cr of exceptional items booked in Q1FY27.', 'pat@FY28E': 'No exceptional items assumed; finance costs fall only slightly.', 'pat@FY29E': 'EBITDA +8%; debt broadly unchanged.',
  'sales@Q1FY26': 'Recovery from the strike-hit base.', 'sales@Q3FY26': 'Large projects at their busiest.', 'sales@Q4FY26': 'Seasonally the largest quarter; +41%.', 'sales@Q1FY27': '+24% on a year earlier; below Q4 as usual.',
  'otherIncome@Q4FY25': 'Exceptional charges (₹377 cr after tax on Screener\'s schedule).', 'otherIncome@Q1FY26': 'Other income of ₹167 cr; nature not checked.', 'otherIncome@Q1FY27': 'Other income ₹12 cr and foreign-exchange gain ₹25 cr, less ₹65 cr of exceptional items (insolvency settlement).', 'pat@Q1FY27': 'Loss after the settlement charge; ₹24 cr profit before exceptional items.', 'pat@Q4FY25': 'Exceptional charges.',
};
module.exports = { glossary, statementNotes };

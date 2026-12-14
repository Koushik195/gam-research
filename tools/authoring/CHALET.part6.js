// Chalet report, part 6: glossary and statement notes.
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['Keys / rooms', 'Hotel rooms. Operating rooms are open; pipeline rooms are being built or planned.'],
    ['Occupancy', 'Rooms sold ÷ rooms available.'], ['ADR / room rate', 'Average daily rate: room revenue ÷ rooms sold.'], ['RevPAR', 'Revenue per available room = occupancy × room rate.'],
    ['Management contract', 'A brand such as Marriott runs the hotel for the owner and takes a fee; the owner keeps the profit and the risk.'],
    ['MMR', 'Mumbai Metropolitan Region.'], ['Core business', 'Hotels and offices after corporate costs, without the Koramangala flats (our term).'],
    ['Office EBITDA', 'Rent and recoveries less running costs of the office buildings ("rental / annuity" or "commercial real estate" in the filings).'],
    ['Cap rate', 'Capitalisation rate: yearly office income ÷ value of the building. 8.3% is the same as 12 times income.'],
    ['Corporate costs', 'Head-office costs the company does not charge to any segment: segment EBITDA less consolidated EBITDA.'],
    ['SOTP', 'Sum of the parts: each business valued separately, then added up less net debt.'],
    ['EV/EBITDA, P/E', 'Enterprise value (market value plus net debt) ÷ operating profit before depreciation; share price ÷ earnings per share.'],
    ['Sep-28E', 'Half of FY28E plus half of FY29E: the year the market will look at in September 2027.'],
    ['Sector move (de-rating)', 'How far the hotel peers\' trailing multiples on 30-Sep-2026 sat below their own medians over the same window.'],
    ['Turnaround window', 'Our rule for companies that came out of losses: their own history starts on 1 April after the first full recovery year (here 1-Apr-2023).'],
    ['Emphasis of matter', 'A paragraph in which the auditor draws attention to something important without qualifying the accounts.'],
    ['Pledge', 'Shares given to a lender as security for a loan; the lender can sell them if the loan is not repaid.'],
    ['MAT credit', 'Minimum alternate tax paid in earlier years that can be set off against later tax.'],
    ['Preference shares (NCRPS)', 'Non-convertible redeemable shares; here zero-coupon money from the Raheja promoters for the Koramangala project, repaid in FY26.'],
    ['QIP', 'Qualified institutional placement: new shares sold to institutions.'], ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended required return on debt and equity (11.6% here).'],
  ], source: 'GAM Research; company definitions' } }],
};
const pre = 'Before the February 2019 listing; we have not researched the cause.';
const statementNotes = {
  'sales@FY16': pre, 'sales@FY17': pre, 'sales@FY19': 'The listing year; we have not researched the cause.', 'ebitdaMargin@FY16': pre, 'ebitdaMargin@FY17': pre, 'ebitdaMargin@FY18': pre,
  'pat@FY17': 'Other income of ₹311 cr against ₹13 cr in FY16; nature not checked (before the listing).', 'pat@FY18': 'Other income of −₹66 cr after +₹311 cr; nature not checked (before the listing).', 'pat@FY19': 'Loss almost closed as EBITDA rose to ₹319 cr and other income turned positive.', 'pat@FY20': 'First profit since the listing: EBITDA ₹337 cr, finance cost ₹146 cr against ₹266 cr.',
  'ebitdaMargin@FY21': 'Covid: most hotel costs are fixed.', 'ebitdaMargin@FY22': 'Revenue +78% on largely fixed costs.', 'ebitdaMargin@FY23': 'Revenue more than doubled on largely fixed costs.', 'pat@FY23': 'From a loss of ₹81 cr: the first full recovery year, plus the ₹42 cr exceptional gain.',
  'sales@FY25': 'Hotels +18%, offices +59%.', 'sales@Q3FY26': 'Hotels +23%, offices +29%, and ₹17 cr from flats.',
  'sales@FY21': 'Covid: revenue −71%; occupancy 30%.', 'pat@FY21': 'Covid loss.', 'sales@FY22': 'Partial recovery; Omicron in the last quarter.', 'pat@FY22': 'Second loss year.',
  'sales@FY23': 'First full recovery year: occupancy 72%, room rates doubled.', 'otherIncome@FY23': 'Includes a ₹42 cr exceptional gain (provision for Koramangala cancellations reversed).',
  'sales@FY24': 'Room rates +17%; The Dukes Retreat consolidated.', 'pat@FY24': 'Almost no tax.', 'capex@FY25': 'Includes The Westin Rishikesh (₹530 cr).',
  'pat@FY25': '₹202 cr one-time deferred-tax charge; ~₹345 cr before it.', 'sales@FY26': '₹738 cr from 152 flats; hotels +14%, offices +55%.', 'pat@FY26': 'Flats (₹273 cr EBITDA) and a 21% tax rate.',
  'sales@Q1FY26': '₹439 cr from 95 flats.', 'sales@Q2FY26': '₹282 cr from 55 flats.', 'sales@Q1FY27': 'Down only because last year had flats; core revenue +9.5%.', 'otherIncome@Q1FY27': 'After a ₹9.85 cr separation-scheme charge.', 'pat@Q1FY27': 'Tax at 35%.', 'pat@Q4FY26': 'Tax at 8%.',
  'sales@FY27E': 'Hotels +9%, offices +17%, 168 flats (₹615 cr).', 'sales@FY28E': 'No more flats; Taj Delhi and CIGNUS II open.', 'pat@FY28E': 'Flat profit falls away; tax 28%.', 'ebitdaMargin@FY28E': 'No low-margin flats in the mix.',
};
module.exports = { glossary, statementNotes };

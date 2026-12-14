// Leela Palaces report, part 6: glossary and statement notes.
const X = require('./THELEELA.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Keys', 'Hotel rooms (each room has a key). Pipeline keys are signed but not yet open.'],
      ['Occupancy', 'Rooms sold ÷ rooms available.'],
      ['Average room rate', 'Room revenue ÷ rooms sold.'],
      ['RevPAR', 'Revenue per available room = occupancy × average room rate. The main measure of a hotel\'s earning power.'],
      ['Owned / managed / franchised', 'Owned: Leela owns the hotel and books all revenue and costs. Managed: someone else owns it, Leela runs it for a fee. Franchised: the owner runs it and pays for the name.'],
      ['Management fees', 'A share of a managed hotel\'s revenue plus a share of its operating profit.'],
      ['Joint venture / associate', 'A company Leela owns jointly (BKC, Srinagar: 50%) or partly (Dubai: 25%). Only Leela\'s share of its profit or loss shows in Leela\'s accounts, in one line.'],
      ['Branded residences', 'Flats sold with the hotel\'s name and services.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax, other income and joint-venture results (our use; the company also quotes it including other income).'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and leases, here less the ventures at cost) ÷ EBITDA.'],
      ['Forward / trailing', 'Forward: on next year\'s earnings. Trailing: on the last twelve months\' earnings.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far hotel peers\' trailing multiples on 30-Sep-2026 were from their own medians since 1-Sep-2025.'],
      ['Pledge', 'Shares given to a lender as security. If the borrower cannot pay or the price falls too far, the lender may sell them.'],
      ['Lock-in', 'A period after an IPO in which certain holders may not sell.'],
      ['Contingent liability', 'A claim that may or may not have to be paid; shown in the notes, not booked as a cost.'],
      ['Floor-area charges', 'Fees a city authority claims for building more floor space than the base allowance.'],
      ['ROE / ROCE', 'Profit ÷ shareholders\' equity; operating profit ÷ equity plus debt.'],
      ['DCF / WACC', 'Value today of future cash flows; WACC is the yearly return that lenders and owners together require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': '+36%: RevPAR up from ₹11,475 to ₹14,030.',
  'pat@FY24': 'Loss: ₹436 cr of interest on pre-IPO debt.',
  'sales@FY25': 'As reported; ₹1,332 cr on the company\'s later basis with retail rent in revenue.',
  'pat@FY25': 'First profit; interest still ₹458 cr.',
  'sales@FY26': '+17% reported, +15% like for like: RevPAR +14%, fees +36%.',
  'ebitda@FY26': 'Screener ₹741 cr; company ₹743 cr before venture losses.',
  'interest@FY26': 'More than halved: IPO money repaid ~₹2,300 cr of debt.',
  'pat@FY26': 'Tax at 17.5% (old losses, one-off ₹19.8 cr benefit).',
  'sales@Q1FY27': '+28%: RevPAR +17%, fees +86%, and the first full quarter of Coorg.',
  'ebitda@Q1FY27': 'Company figure ₹143 cr before ₹15.6 cr of venture losses.',
  'otherIncome@FY27E': '₹35 cr of other income less ₹55 cr of venture losses.',
  'otherIncome@FY28E': '₹30 cr less ₹70 cr: Dubai closed for renovation in CY27.',
  'otherIncome@FY29E': '₹30 cr less ₹20 cr: Dubai open again.',
  'pat@FY27E': 'Almost flat: less interest income, venture losses, higher tax.',
  'cfo@FY27E': 'Forecasts are after interest (₹160 cr); the reported years are before it, so the two do not compare directly.',
  'capex@FY27E': 'Own hotels only; another ₹190 cr goes into the ventures.',
  'capex@FY26': 'Own hotels and intangibles (₹516 cr); excludes ₹562 cr paid for Coorg and ₹615 cr put into the ventures.',
};

module.exports = { glossary, statementNotes };

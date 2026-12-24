// Manipal report, part 6: glossary and statement notes.
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['ARPOB', 'Average revenue per occupied bed per day: hospital revenue ÷ occupied bed-days.'],
      ['ALOS', 'Average length of stay of an in-patient, in days. Shorter stays let a bed serve more patients.'],
      ['Occupancy', 'Occupied bed-days ÷ available bed-days of operational beds.'],
      ['Licensed vs operational beds', 'Licensed = beds the hospital is permitted to run; operational = beds actually in use.'],
      ['O&M hospital', 'A hospital Manipal operates and maintains for another owner (a trust or partner) under an agreement.'],
      ['CONGO-R', 'Cardiac, oncology, neuro, gastro, orthopaedic and renal sciences: the high-acuity specialties.'],
      ['Greenfield / brownfield', 'A new hospital on a new site / new beds added to an existing hospital.'],
      ['Ind AS 116', 'Lease accounting: rent leaves EBITDA and comes back as depreciation and interest; leases sit in debt.'],
      ['EBITDA (our basis)', 'Earnings before interest, tax, depreciation and amortisation, after ESOP cost, post-Ind AS 116 (Screener).'],
      ['EV/EBITDA', 'Enterprise value (market value + debt incl. leases − cash) ÷ EBITDA.'],
      ['Sep-28E', 'The 12 months the market will look at in September 2027: half FY28E plus half FY29E.'],
      ['NCD', 'Non-convertible debenture: a bond. Manipal raised ₹5,553 cr of NCDs to buy Sahyadri.'],
      ['OFS', 'Offer for sale: existing shareholders sell shares in the IPO; the company receives nothing.'],
      ['Anchor investors', 'Institutions allotted shares a day before an IPO opens, with a lock-in of 30-90 days.'],
      ['NCI / minorities', 'The share of subsidiaries\' profit and equity that belongs to other shareholders.'],
      ['Thin own history', 'Too few trading days since listing to form the house own-multiple median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'Revenue +119%: Covid recovery plus Columbia Asia and Vikram (acquired 2021).',
  'sales@FY24': 'AMRI (Kolkata) consolidated from Sep-2023.',
  'sales@FY25': 'Medica Synergie consolidated from Jul-2024; +34%.',
  'sales@FY26': 'Sahyadri consolidated from 3-Oct-2025 (six months); pro forma growth 18%.',
  'pat@FY24': 'Exceptional items −₹180 cr (RHP).',
  'pat@FY26': 'Attributable to owners (Screener "Profit for EPS", ₹892 cr; ₹917 cr before minorities). NCD interest from Oct-2025 and −₹74 cr of exceptional items.',
  'eps@FY26': 'Pro forma ₹6.78 on 131.54 cr post-IPO shares (MANIPALHOS.patch.js); reported basic EPS ₹7.71 on the pre-IPO count.',
  'interest@FY26': 'Sahyadri NCDs (₹5,553 cr) from Oct-2025; repaid from the IPO in Q2FY27.',
  'interest@FY27E': 'Q1 ₹293 cr includes ~₹119 cr of NCD interest; NCDs repaid in Q2.',
  'capex@FY27E': 'Guided ~₹2,000 cr plus Kinder Whitefield (₹130 cr).',
  'ebitdaMargin@FY27E': 'A full year of Sahyadri (~17.5% margin) and greenfield ramp-up.',
  'sales@Q3FY26': 'Derived: FY26 less Q1, Q2, Q4 (no published Q3FY26 result; company unlisted).',
};

module.exports = { glossary, statementNotes };

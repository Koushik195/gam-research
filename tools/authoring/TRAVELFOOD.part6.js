// Travel Food Services report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./TRAVELFOOD.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Concession', 'The right, won in a tender, to run food outlets or lounges in a part of an airport for a fixed number of years.'],
      ['Minimum guarantee (MG)', 'The fixed yearly sum TFS owes the airport operator whatever its sales; it pays the higher of this and the revenue share.'],
      ['Travel QSR', 'Quick-service restaurants, cafés, bars and food courts at airports (and some highway sites).'],
      ['Lounge', 'A paid waiting area with food and drink; most visits are paid for by banks and card networks for their card holders.'],
      ['System-wide sales', 'Sales at all outlets TFS runs, including joint ventures and associates at 100%. Not TFS\'s revenue.'],
      ['LFL (like-for-like)', 'Sales growth at outlets open for at least 12 months.'],
      ['Net contract gains', 'Sales from outlets open less than 12 months, less sales lost from closed outlets, as % of last year\'s sales.'],
      ['Joint venture / associate', 'A company TFS owns jointly or partly (Semolina 24.99%, GMR Hospitality 30%, MALS 44.4%). Only TFS\'s share of its profit shows, in one line.'],
      ['Ind AS 116', 'The lease accounting standard. Fixed lease payments (here, minimum guarantees) are shown as depreciation and interest, not rent, so EBITDA is higher than "after-rent" EBITDA.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax, other income and the joint ventures (company definition, after Ind AS 116).'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing multiples on 30-Sep-2026 were from their own medians since 1-Oct-2025.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['Minimum public shareholding (MPS)', 'Indian listed companies must have at least 25% of shares with the public; newly listed ones get time to reach it.'],
      ['Lock-in', 'A period after an IPO in which certain holders may not sell.'],
      ['CARO', 'The Companies (Auditor\'s Report) Order: a checklist on which auditors must report, e.g. on loans and their repayment.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': '+31% as reported (incl. Semolina, then a subsidiary).',
  'sales@FY25': 'Semolina consolidated only to 14-Oct-2024; ₹1,447 cr without it.',
  'sales@FY26': '−2% reported, +13.9% excluding Semolina from FY25.',
  'ebitda@FY26': 'Margin 39.4% (FY25 excl. Semolina 36.9%); variable concession fees and short rents ₹258 cr vs ₹301 cr.',
  'otherIncome@FY26': '₹94.9 cr other income + ₹66.4 cr share of joint ventures.',
  'interest@FY26': 'Incl. ₹21.2 cr interest on the disputed Goa fee and ₹11.1 cr on taxes; lease interest ₹30.1 cr.',
  'pat@FY26': 'To owners, after ₹11.3 cr of minorities (DIAL\'s 40% of Delhi T3).',
  'cfo@FY26': 'Down from ₹515 cr: receivables rose ₹177 cr.',
  'sales@Q1FY27': '+20.6%: Noida, Cochin, Delhi T1/T2; traffic flat.',
  'otherIncome@Q1FY27': 'Incl. ₹11.6 cr joint ventures and a ₹13.1 cr GST write-back.',
  'sales@FY27E': 'Delhi T3 for half the year only (₹122 cr).',
  'sales@FY28E': 'First year without Delhi T3: the rest grows 15%.',
  'otherIncome@FY27E': 'Treasury ~₹62 cr, loans ~₹16 cr, ventures ~₹70 cr, Q1 one-off.',
  'capex@FY27E': 'Cash capex ~₹55 cr plus ~₹120 cr of lease principal.',
  'cfo@FY27E': 'Forecasts exclude treasury income; the reported years include it, so the two do not compare directly.',
};

module.exports = { glossary, statementNotes };

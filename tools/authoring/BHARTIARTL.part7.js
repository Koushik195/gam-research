// Bharti Airtel report, part 7: glossary and statement notes (explain every big change in the annotated financials).
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['ARPU', 'Average revenue per user per month.'],
      ['AGR', 'Adjusted gross revenue: the revenue base on which licence fees and spectrum charges are levied; the 2019 Supreme Court ruling widened it and created large back-dues.'],
      ['Deferred payment liabilities (DPL)', 'Spectrum and AGR dues paid to the government in yearly instalments with interest: debt in all but name.'],
      ['EBITDA / EBITDAaL', 'Earnings before interest, tax, depreciation and amortisation; EBITDAaL is EBITDA after lease costs (tower and site rent), which Ind AS 116 otherwise puts below EBITDA.'],
      ['EV/EBITDA', 'Enterprise value (market value + net debt + minorities) divided by EBITDA.'],
      ['FWA', 'Fixed wireless access: home broadband delivered over 5G radio instead of fibre.'],
      ['Postpaid / prepaid', 'Monthly billed plans vs pay-in-advance recharges; postpaid customers pay more and churn less.'],
      ['Tenancy / sharing factor', 'Operators renting space on one tower; Indus\'s average is 1.62.'],
      ['Nxtra', 'Airtel\'s data-centre company (~300 MW), part of Airtel Business.'],
      ['Holding discount', 'A discount on a listed stake because the parent\'s shareholders cannot reach its cash directly.'],
      ['Minority interest', 'The share of a subsidiary owned by others (49% of Indus, 30% of Hexacom, ~21% of Airtel Africa).'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the earnings the market will look at in September 2027, our target date.'],
      ['SOTP', 'Sum of the parts: each business valued separately, then added up, less net debt.'],
      ['Sector move', 'How far a peer group\'s multiples sit above or below their own five-year medians on the as-of date (our §7c factor).'],
      ['Constant currency', 'Growth measured at fixed exchange rates, removing currency moves.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss: AGR provisions after the Oct-2019 Supreme Court ruling.',
  'pat@FY21': 'Loss: further AGR charges; tariffs still low after the price war.',
  'sales@FY22': '+16%: tariff increase of Nov-2021 and 4G upgrades.',
  'sales@FY23': '+19%: tariff increase flows through; 5G launched Oct-2022.',
  'dep@FY23': 'Depreciation and interest rise on 5G spectrum bought in the 2022 auction.',
  'otherIncome@FY25': 'Includes the one-off gain on consolidating Indus Towers (Nov-2024).',
  'sales@FY25': 'Indus consolidated from 19-Nov-2024; tariffs up 10-21% from 3-Jul-2024.',
  'eps@FY25': '₹58.85 includes the Indus consolidation gain.',
  'sales@FY26': '+22%: a full year of Indus, mobile +13%, Africa +36% in rupees.',
  'ebitda@FY26': 'Screener EBITDA is after a ₹3,161 cr exceptional charge in Q4FY26; company EBITDA ₹1,21,268 cr.',
  'eps@FY26': 'Pro forma ₹42.77 on 624.1 cr post-swap shares; reported ₹43.81.',
  'sales@FY27E': '+13%: mobile +8.5% without a headline tariff rise, Africa +27% in rupees.',
  'pat@FY27E': 'Tax line includes minorities (~16% of PAT), lower after the Africa swap.',
  'sales@FY28E': 'Assumes a ~10% mobile tariff increase early in FY28.',
  'capex@FY29E': 'Capex ₹58,000 cr: fibre, Africa and data centres.',
};

module.exports = { glossary, statementNotes };

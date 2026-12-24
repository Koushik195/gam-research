// KFin Technologies (KFINTECH) report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./KFINTECH.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Registrar and transfer agent (RTA)', 'A firm that keeps the register of a mutual fund\'s unitholders or a company\'s shareholders and processes their transactions. India\'s mutual-fund RTAs are KFin and CAMS.'],
      ['AMC', 'Asset management company: the firm that runs mutual funds.'],
      ['AAUM', 'Average assets under management over a period; KFin\'s mutual-fund fees are charged on it.'],
      ['Fee yield (bps)', 'Domestic MF revenue ÷ AAUM serviced, in basis points (1 bp = 0.01%). Our arithmetic from company figures.'],
      ['Telescopic pricing', 'Fee slabs that fall as an AMC\'s AUM rises, so the average yield falls as funds grow.'],
      ['Folio', 'An investor\'s account with a fund or a company\'s register.'],
      ['SIP', 'Systematic investment plan: a fixed monthly investment into a mutual fund.'],
      ['Issuer solutions', 'Registry services for listed and unlisted companies: shareholder records, IPO allotments, dividends, corporate actions and AGMs.'],
      ['Ascent Fund Services', 'A Singapore-based fund administrator; KFin bought 51% in October 2025 and has agreed to buy the rest in 2028-30.'],
      ['Anticipated acquisition method', 'Accounting that treats a committed future purchase of the minority stake as already made: 100% consolidated, no minority interest, and the amount owed shown as a liability.'],
      ['AIF; NPS; PMS', 'Alternative investment funds; the National Pension System; portfolio management services.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 1-Apr-2023.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const F26 = X.FY26;
const statementNotes = {
  'sales@FY25': '+30%: domestic MF +34% (₹770 cr), issuer +27%, international +26%.',
  'sales@FY26': `+19%: domestic MF +11% (₹${Math.round(F26.dmf)} cr); international +72% with Ascent from 13-Oct-2025.`,
  'ebitda@FY26': `${F26.marginExAscent}% margin excluding Ascent (company); ${F26.ebitdaMargin}% reported.`,
  'otherIncome@FY26': `Screener nets the ₹${Math.abs(F26.exceptional)} cr labour-code exceptional charge; the accounts show ₹${F26.otherIncome} cr of other income.`,
  'dep@FY26': `Includes ₹${F26.ascentAmort} cr of amortisation of intangibles acquired with Ascent.`,
  'pat@FY26': 'After the exceptional charge; Ascent consolidated at 100% (no minority interest).',
  'dps@FY26': `Company: ₹${F26.dps} a share (AR FY26), 60% of EPS. The row is Screener's figure.`,
  'eps@FY21': 'Loss year in Screener (before listing); not used in any multiple.',
  'sales@FY27E': 'Full year of Ascent; domestic MF yield 3.12 bps (renewal priced in).',
  'ebitda@FY27E': 'Below management\'s path to 40% by end-FY27: we wait for the cost programme.',
  'otherIncome@FY27E': 'Interest and fund gains on ~₹500-700 cr of cash and investments.',
  'capex@FY27E': '~8.5% of revenue, as in FY26.',
};

module.exports = { glossary, statementNotes };

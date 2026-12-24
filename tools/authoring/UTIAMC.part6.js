// UTI AMC report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./UTIAMC.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAUM; QAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share).'],
      ['Fee yield (bps)', 'Mutual-fund management fees ÷ average mutual-fund AUM, in basis points (1 bp = 0.01%).'],
      ['Sale of services', 'UTI\'s fee revenue: mutual-fund management fees plus fees of the pension fund, UTI International, PMS and alternatives. UTI\'s "revenue from operations" also includes treasury income; we do not.'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['NPS; PFRDA', 'National Pension System, India\'s defined-contribution pension scheme; its regulator, the Pension Fund Regulatory and Development Authority.'],
      ['ETF; index fund', 'Passive funds that track an index; ETFs are listed on the stock exchange. They earn far lower fees than active funds.'],
      ['SIP', 'Systematic investment plan: a fixed monthly investment into a scheme.'],
      ['B-30', 'Cities beyond the top 30 by AUM.'],
      ['AIF; PMS', 'Alternative investment fund; portfolio management service: products outside mutual funds. UTI\'s PMS book is mostly retirement-fund mandates at very low fees.'],
      ['Minority interest (NCI)', 'The share of a consolidated entity\'s profit that belongs to outside owners. UTI\'s came from consolidating two of its own AIF schemes (FY24-Q3FY26).'],
      ['VRS; exceptional items', 'Voluntary retirement scheme; one-off costs shown separately from operating costs (₹108.9 cr in FY26).'],
      ['Core profit; core EPS', 'Profit before treasury income (operating profit after depreciation and lease interest, taxed): the fee business alone. Brokers value it and add the investment book.'],
      ['Normalised EPS', 'Our construction for the multiple\'s spread: core EPS plus a 7.5% pre-tax return on the opening investment book.'],
      ['Treasury income', 'Interest, dividends and fair-value gains on the AMC\'s own investments (mostly its own schemes).'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax, other income and exceptional items.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; SEBI; PFRDA; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0;
const statementNotes = {
  'sales@FY26': `Sale of services (AR FY26): MF fees ₹${n0(f.mfFees)} cr, UTI Pension Fund ₹${f.pfl} cr, UTI International ₹${f.intl} cr, PMS ₹${f.pms} cr, alternatives ₹${f.alt} cr, eliminations −₹${-f.elim} cr. Screener's FY26 sales of ₹1,705 cr also include treasury income, which UTI reports in revenue from operations.`,
  'otherIncome@FY26': `Fair-value gains ₹${f.fvGain} cr (a ₹176 cr loss in Q4FY26), interest and dividends ₹${f.intDiv} cr, rent ₹${f.rental} cr, other ₹${f.oi} cr, less ₹${f.exceptional} cr of exceptional items (VRS etc.), which Screener nets here.`,
  'ebitda@FY26': `Employee cost ₹${n0(f.employee)} cr incl. a ₹${f.familyPension} cr one-off family-pension revision; exceptional items excluded.`,
  'pat@FY26': `Profit attributable to owners: ₹${f.pat} cr consolidated less ₹${f.nci} cr minority interest (UTI's consolidated AIFs).`,
  'pat@FY25': `Profit attributable to owners: ₹${C.fy25.pat} cr consolidated less ₹${C.fy25.nci} cr minority interest.`,
  'eps@FY26': `Screener's EPS on ~12.85 cr shares; the accounts show basic ₹${f.epsBasic}, diluted ₹${f.epsDiluted}.`,
  'dps@FY26': `₹${f.dps} a share for FY26 (approved at the 21-Jul-2026 AGM), paid in FY27; ~95% of standalone profit (₹${f.standalonePat} cr).`,
  'ebitda@FY27E': 'Employee cost ~₹520 cr (guided ~₹130 cr a quarter; ₹122 cr in Q1), other expenses +8-10% (company guidance).',
  'otherIncome@FY27E': 'Q1FY27 treasury ₹207 cr plus ~7% a year on the book for the rest of the year, and ~₹15 cr of rent. Fair-value gains make the actual figure volatile.',
  'dps@FY27E': '85% of consolidated EPS (management: >95% of standalone profit).',
};

module.exports = { glossary, statementNotes };

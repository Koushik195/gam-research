// Choice International report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./CHOICEIN.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Demat account', 'An electronic account that holds a client\'s shares; a broker opens one for each client.'],
      ['MTF', 'Margin trading facility: loans to clients to buy shares, secured on those shares. Choice earns interest on it.'],
      ['Business associate (sub-broker)', 'A registered intermediary who brings clients to the broker and shares its fees.'],
      ['NBFC', 'Non-banking financial company: a lender regulated by the RBI that cannot take deposits from the public. Choice Finserv lends to small businesses.'],
      ['GNPA; NNPA; NIM; CRAR', 'Gross and net non-performing assets (loans overdue 90 days or more, before and after provisions); net interest margin; capital to risk-weighted assets ratio.'],
      ['Order book (advisory)', 'The value of signed consulting contracts still to be billed.'],
      ['CCPS', 'Compulsorily convertible preference shares: shares that must convert into equity shares later. NH\'s investment in Choice Equity Broking is in CCPS.'],
      ['Minority interest', 'The share of a subsidiary\'s profit that belongs to its other shareholders, not to Choice. Profit to owners = group profit less minorities.'],
      ['Warrants', 'Rights to subscribe for shares at a fixed price, paid partly up front and partly on conversion.'],
      ['Pledge (encumbrance)', 'Shares given as security for a loan; the lender can sell them if the loan is not repaid.'],
      ['P/E; P/B; forward; Sep-28E', 'Price ÷ earnings, price ÷ book value per share. Forward = on next year\'s figure. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021 (since listing for newer names).'],
      ['Trough year; regime break', 'A year whose EPS was a loss or below half the highest EPS of the previous three years (none for Choice); a lasting change that makes older multiples a poor guide (shown as flagged sensitivity rows).'],
      ['Sum of the parts', 'Valuing each business separately and adding them up.'],
      ['ROE; DCF; PEG', 'Profit ÷ average equity; value today of future free cash flows; P/E ÷ expected EPS growth.'],
    ], source: 'GAM Research; SEBI; RBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const f = X.FY26, n0 = X.n0, n1 = X.n1, RB = X.RB, MB = X.RB.minority;
const statementNotes = {
  'sales@FY26': `Broking ₹${n0(f.seg.broking.rev)} cr, advisory ₹${n0(f.seg.advisory.rev)} cr, NBFC ₹${n0(f.seg.nbfc.rev)} cr, other ₹${n0(f.seg.other.rev)} cr (segment note, total income basis). +23% on FY25.`,
  'ebitda@FY26': `Margin ${n1(f.ebitda / f.totalIncome * 100)}% on total income (company basis); finance cost ₹${n0(f.finance)} cr below, mostly NBFC and MTF borrowing.`,
  'pat@FY26': `Profit to owners. Group PAT ₹${n1(f.patCo)} cr less minorities ₹${n0(f.minority)} cr (directors' 10% of the broking and consulting arms from Jun-Jul 2025).`,
  'eps@FY26': 'On the shares in issue on 30-Sep-2026; earlier years restated for past bonus issues. Up 25% on FY25 despite ₹694 cr of warrant conversions in FY26.',
  'sales@FY27E': `Organic broking ₹${n0(RB.brokingOrganic[0])} cr, NH-funded MTF ₹${n0(RB.nh[0])} cr, NBFC ₹${n0(RB.nbfc[0])} cr, advisory ₹${n0(RB.advisory[0])} cr, other ₹${n0(RB.otherNet[0])} cr.`,
  'pat@FY27E': `After minorities of ~₹${n0(MB.amount[0])} cr (NH's CCPS share broking profit from H2FY27); carried in the tax line, which shows tax plus minorities.`,
  'pat@FY28E': `Minorities ~₹${n0(MB.amount[1])} cr: a full year of NH's ~32% of broking plus the directors' 10% stakes.`,
  'capex@FY27E': 'Branches (300-350 by Mar-2027), technology and the AMC build-out.',
};

module.exports = { glossary, statementNotes };

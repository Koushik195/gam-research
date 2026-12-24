// Angel One report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./ANGELONE.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['F&O', 'Futures and options: derivative contracts on indices and shares. Retail clients trade mostly index options.'],
      ['Orders; ADO', 'Executed client orders; ADO = average daily orders. Angel One earns a flat fee per order, so orders drive broking revenue.'],
      ['Gross broking', 'Broking fees before the share paid to authorised persons and other fees and commission.'],
      ['Authorised person (AP)', 'A registered sub-broker who brings clients to the broker and shares its fees.'],
      ['MTF; client funding book', 'Margin trading facility: loans to clients to buy shares, secured on those shares. The client funding book also includes trade receivables from clients.'],
      ['EBDAT', 'The company\'s own profit measure: earnings before depreciation, amortisation and tax, after finance cost, on net income (revenue less fees and finance cost). Not the same as our EBITDA.'],
      ['EBITDA (our basis)', 'Revenue from operations less fees and commission, employee and other expenses, before finance cost, depreciation and tax (Screener basis). Interest on the funding book is in revenue; its funding cost is below EBITDA.'],
      ['STT', 'Securities transaction tax, charged on each trade; raised on futures and options in Budget 2026-27.'],
      ['"True to label"', 'SEBI\'s rule that the charges brokers pass to clients must equal what exchanges charge, so brokers no longer keep exchanges\' volume rebates.'],
      ['IPL', 'Indian Premier League (cricket); Angel One spends on sponsorship, mostly in Q1.'],
      ['P/E; P/B; forward; Sep-28E', 'Price ÷ earnings, price ÷ book value per share. Forward = on next year\'s figure. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021 (since listing for newer names).'],
      ['Trough year; regime break', 'A year whose EPS was a loss or below half the highest EPS of the previous three years (none for Angel One); a lasting change in the business that makes older multiples a poor guide (shown as flagged sensitivity rows).'],
      ['ROE; DCF; PEG', 'Profit ÷ average equity; value today of future free cash flows; P/E ÷ expected EPS growth.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const f = X.FY26, n0 = X.n0, n1 = X.n1, RB = X.RB, CB = X.CB;
const statementNotes = {
  'sales@FY26': `Gross broking ₹${n0(RB.fy26.broking)} cr (F&O ₹${n0(f.fnoBroking)} cr) + interest ₹${n0(RB.fy26.interest)} cr + other ₹${n0(RB.fy26.other)} cr. Down 2% on FY25 after SEBI's F&O rules.`,
  'ebitda@FY26': `After fees and commission ₹${n0(f.feesExp)} cr, employee ₹${n0(f.employee)} cr, ESOP ₹${n0(f.esop)} cr and other expenses ₹${n0(f.otherExp)} cr; interest income is in revenue, finance cost (₹${n0(f.finance)} cr) below.`,
  'pat@FY26': `−22% on FY25: F&O broking fell ${n0((1 - f.fnoBroking / 2678.6) * 100)}% while costs grew.`,
  'eps@FY26': 'Restated for the 1:10 stock split (record date 26-Feb-2026); all years are on the post-split share count.',
  'sales@FY27E': `Broking ₹${n0(RB.broking[0])} cr (orders ~5.5-6.0 mn a day after Q1's 6.77 mn), interest ₹${n0(RB.interest[0])} cr, other ₹${n0(RB.other[0])} cr.`,
  'ebitda@FY27E': `Fees ${CB.feesPct}% of revenue; employee incl. ESOP ₹${n0(CB.employee[0])} cr (CFO: "about Rs11 billion"); other expenses ₹${n0(CB.otherExp[0])} cr incl. IPL.`,
  'capex@FY27E': 'Technology, offices and the wealth and AMC build-out.',
};

module.exports = { glossary, statementNotes };

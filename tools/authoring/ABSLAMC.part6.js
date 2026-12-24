// Aditya Birla Sun Life AMC report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./ABSLAMC.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AMC', 'Asset management company: the company that runs a mutual fund\'s schemes and earns a management fee on their assets.'],
      ['AUM; AAAUM; QAAUM; MAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share); average AUM over a month.'],
      ['Fee yield (bps)', 'Revenue from operations ÷ average AUM, in basis points (1 bp = 0.01%).'],
      ['Total expense ratio (TER); base expense ratio (BER)', 'The most a scheme may charge investors each year, set by SEBI by scheme size; the AMC\'s fee and distributors\' commissions come out of it. From April 2026 SEBI caps a base expense ratio that excludes statutory levies.'],
      ['ETF; index fund; passive', 'Exchange-traded fund: a passive fund listed on the stock exchange. Index funds track an index without a listing. Both earn far lower fees than active funds.'],
      ['SIP; SIF', 'Systematic investment plan: a fixed monthly investment into a scheme. Specialised investment fund: a new SEBI category between mutual funds and PMS.'],
      ['B-30', 'Cities beyond the top 30 by AUM; SEBI lets schemes pay extra to bring in money from them.'],
      ['AIF; PMS; alternates', 'Alternative investment fund; portfolio management service: products for wealthier investors outside mutual funds. ABSL reports them, with offshore and real-estate funds, as "alternates".'],
      ['ESIC and EPFO mandates', 'Money ABSL manages for the Employees\' State Insurance Corporation and the Employees\' Provident Fund Organisation; large in AUM but, in management\'s words, "very marginal" in revenue.'],
      ['Offer for sale (OFS)', 'A sale of existing shares by shareholders through the stock exchange; the company receives no money.'],
      ['Minimum public shareholding', 'The SEBI rule that at least 25% of a listed company be held by the public; promoters must sell down to 75% within a set period.'],
      ['Core profit; core EPS', 'Profit before treasury (other) income, taxed at the group rate; some brokers value AMCs on it and add the investment book.'],
      ['Treasury income', 'Interest, dividends and fair-value gains on the AMC\'s own investments (mostly its own schemes); in other income.'],
      ['ESOP charge', 'The accounting cost of employee stock options, spread over their vesting period.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 11-Apr-2022 (six months after ABSL listed).'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; SEBI; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0, n1 = X.n1;
const statementNotes = {
  'sales@FY26': `Revenue from operations (AR FY26): mutual fund management fees ₹${n0(f.mfFees)} cr plus PMS, AIF and advisory fees ₹${n0(f.pmsFees)} cr; Screener's ₹2,056 cr includes treasury income, which we move to other income. AAAUM ₹${n0(f.aaumBn)} bn (+${n1(f.aaumGrowth)}%) at a 43.2 bps yield.`,
  'otherIncome@FY26': `AR FY26 notes: realised gains ₹${n0(f.gainsRealised)} cr, unrealised gains ₹${n0(f.gainsUnrealised)} cr, interest ₹${n0(f.interestIncome)} cr; total other income ₹${n0(f.otherIncome)} cr (Screener-derived ₹212 cr shown here; the ~₹2.5 cr gap is classification). −₹32.9 cr in Q4FY26 alone (fair-value losses).`,
  'ebitda@FY26': `After ESOP charges of ₹${n1(f.esopAbcl + f.esopOwn)} cr (₹${n1(f.esopAbcl)} cr under the parent's plans, ₹${n1(f.esopOwn)} cr under ABSL's own) and CSR of ₹${n0(f.csr)} cr.`,
  'eps@FY26': `Screener's EPS on ~28.9 cr shares; the accounts show basic ₹${f.epsBasic}, diluted ₹${f.epsDiluted} (consolidated). No bonus or split since listing.`,
  'dps@FY26': `Company: ₹${f.dps} a share for FY26 (₹${f.dpsPrev} for FY25), a ${f.payout}% payout.`,
  'ebitda@FY27E': 'Employee cost held at the Q1FY27 run-rate, including ~₹10 cr a quarter of ESOP cost (company guidance); other costs with inflation.',
  'otherIncome@FY27E': `${X.AS.treasuryYield[0]}% on the investment book, helped by ₹162.4 cr in Q1FY27; 7% a year after. Fair-value gains make the actual figure volatile.`,
  'capex@FY27E': 'Technology and offices; excludes lease additions.',
  'dps@FY27E': '75% payout (FY26: 75%).',
};

module.exports = { glossary, statementNotes };

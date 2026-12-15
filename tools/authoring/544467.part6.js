// NSDL (544467) report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./544467.ctx');
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Depository', 'An institution that holds shares, bonds and other securities in electronic (demat) form and records every transfer. India has two: NSDL and CDSL.'],
      ['Demat account', 'An investor\'s account at a depository, opened through a depository participant.'],
      ['Depository participant (DP)', 'A bank, broker or custodian that opens and services demat accounts for a depository.'],
      ['Custody (annual) fees', 'Fees issuers pay the depository each year for the securities held; NSDL\'s steadiest income.'],
      ['Settlement, pledge, corporate-action and e-voting fees', 'Transaction fees: for transfers on trading, for pledging shares, for IPO allotments, splits, bonuses and other issuer actions, and for running shareholder votes.'],
      ['NDML', 'NSDL Database Management Ltd: KYC registration agency, insurance repository, SEZ Online and other data services.'],
      ['Payments bank (NPBL)', 'NSDL Payments Bank Ltd: a bank that takes deposits and handles payments but may not lend.'],
      ['Business correspondent', 'An agent (often a shop) that offers cash withdrawals and deposits for a bank; the bank pays it most of the commission.'],
      ['Third-party money', 'Cash on NSDL\'s balance sheet that belongs to others: bank customers\' deposits, money held for users and issuers, stamp duty collected and the Karvy auction advance.'],
      ['Public Interest Director', 'A director of a market-infrastructure institution appointed with SEBI\'s approval to represent the public interest.'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income. Segment EBITDA = segment result plus segment depreciation (our arithmetic).'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing multiples on 30-Sep-2026 were from their own medians since 1-Oct-2025.'],
      ['PEG', 'P/E ÷ expected EPS growth rate.'],
      ['Offer for sale (OFS)', 'An IPO in which existing holders sell shares; the company raises no money.'],
      ['ROE', 'Profit to owners ÷ average shareholders\' equity.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: X.D.gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const SA = X.SA, ann = X.ann;
const statementNotes = {
  'sales@FY25': `+12%: depository +31% (₹${Math.round(ann('FY25').dpRev)} cr); the bank was flat (₹${Math.round(ann('FY25').bsRev)} cr).`,
  'sales@FY26': `+8%: depository +14% (₹${Math.round(ann('FY26').dpRev)} cr), bank ₹${Math.round(ann('FY26').bsRev)} cr, NDML ₹${Math.round(ann('FY26').dmRev)} cr.`,
  'ebitda@FY26': 'Depository segment EBITDA margin 53.7%; NDML 31.3% after the KYC fee cut; bank 4.2%.',
  'otherIncome@FY26': `Incl. ₹${X.FY26.interestIncome} cr of interest income on the group's cash and investments.`,
  'pat@FY26': 'Consolidated; standalone (the depository) ₹360.6 cr.',
  'cfo@FY26': 'Includes movements in money held for others (bank deposits, fees collected for issuers).',
  'dps@FY26': 'Company: final dividend ₹4 a share (AR FY26), 21% of EPS. The row is Screener\'s figure.',
  'capex@FY26': 'Mostly technology; ₹106 cr of it capitalised at the depository.',
  'sales@FY27E': 'Includes the payments bank\'s one-off card-onboarding project of Q1FY27.',
  'ebitda@FY27E': 'Depository margin stays below FY26 while technology and staff costs peak.',
  'otherIncome@FY27E': 'About 4.8% on the gross cash and investment book, which includes third-party money that also earns interest; Q1FY27 actual plus three quarters.',
  'cfo@FY27E': 'Forecasts exclude movements in third-party money; the reported years include them, so the two do not compare directly.',
};

module.exports = { glossary, statementNotes };

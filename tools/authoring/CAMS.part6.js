// CAMS report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./CAMS.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['RTA', 'Registrar and transfer agent: keeps a mutual fund\'s record of investors and their units, and processes every purchase, redemption, switch and SIP instalment.'],
      ['AMC', 'Asset management company: the fund house that runs a mutual fund\'s schemes; CAMS\'s clients.'],
      ['AUM; AAUM; QAAUM', 'Assets under management; average AUM over a year; average AUM over a quarter (the industry\'s standard measure of market share).'],
      ['Asset-based yield (bps)', 'CAMS\'s asset-based fee revenue ÷ average AUM serviced, in basis points (1 bp = 0.01%).'],
      ['Telescopic pricing', 'A fee schedule in slabs: each additional rupee of a fund house\'s AUM is charged at a lower rate, so the average fee falls as the client grows.'],
      ['Non-asset MF revenue', 'Fees per transaction or service (new fund offers, paper processing, distributor services) not linked to AUM.'],
      ['KRA', 'KYC registration agency: holds investors\' know-your-customer records for the securities market; CAMSKRA is the one in the CAMS group.'],
      ['SIP', 'Systematic investment plan: a fixed monthly investment into a scheme.'],
      ['Base expense ratio (BER)', 'The most a scheme may charge investors each year excluding statutory levies (SEBI, from April 2026); fund houses pay CAMS out of their own share of it.'],
      ['Re-architecture', 'CAMS\'s programme to rebuild its core registrar platform for the cloud (₹500 cr in all, ~₹290 cr capitalised).'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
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
  'sales@FY26': `Revenue from operations (AR FY26): +${f.revenueGrowth}% on serviced AUM +19.5%; the asset-based yield fell from 2.36 to 2.12 bps on large-client price resets.`,
  'pat@FY26': `Profit to owners ₹${n1(f.pat)} cr; total profit incl. minority interests ₹${n1(f.patTotal)} cr (CAMS.patch.js).`,
  'otherIncome@FY26': `Interest on deposits ₹${n1(f.depositInterest)} cr and gains on mutual-fund units ₹${n1(f.mtmAndSaleGains)} cr (AR FY26 note 21).`,
  'ebitda@FY26': `After share-based pay of ₹${n1(f.esop)} cr and a ₹${n1(f.labourCode)} cr labour-code charge.`,
  'eps@FY26': 'Restated for the 1:5 split of December 2025; all years are on the post-split share count. Basic EPS on profit to owners.',
  'dps@FY26': `₹${f.dps} a share for FY26 (₹8.50 interim + ₹4.00 final; ${f.payout}% payout).`,
  'dps@FY21': 'Includes a special payout: dividends were 150% of FY21 profit.',
  'capex@FY26': `Re-architecture and on-premise capex; the company states ₹${n1(f.capex)} cr.`,
  'ebitda@FY27E': 'Costs grow ~8% against revenue ~11%; management guides under 10% cost growth and ~1 point of margin a year.',
  'dep@FY27E': 'Re-architecture assets amortised over 10 years: +₹4-5 cr in FY27 and ~₹12 cr more in FY28 (call).',
  'otherIncome@FY27E': '7% on the cash book, then 6.5%.',
  'dps@FY27E': '65% payout (FY24-26: 65-76%).',
};

module.exports = { glossary, statementNotes };

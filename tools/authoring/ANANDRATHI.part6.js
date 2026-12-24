// Anand Rathi Wealth report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./ANANDRATHI.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AUM', 'Assets under management or advice: client money invested through the company (mutual funds, structured products and others).'],
      ['Regular plan; trail', 'A mutual-fund plan sold through a distributor; the fund house pays the distributor a yearly commission (trail) out of the fund\'s expense ratio (TER).'],
      ['MLD; structured product', 'Market-linked debenture: a bond whose payoff depends on an index (usually the Nifty), often protecting capital in a fall and sharing part of the rise. "Other financial products" revenue is mostly the margin on selling them.'],
      ['Primary; secondary issuance', 'New MLDs bought from the issuer and sold to clients; MLDs bought back from clients before maturity and resold.'],
      ['ARGFL; ARFSL', 'Anand Rathi Global Finance (the group NBFC that issues most of the MLDs) and Anand Rathi Financial Services (the group holding company and largest promoter).'],
      ['Adjusted profit', 'The company\'s profit before fair-value gains on investments and ESOP expenses (and their tax effect). Our forecasts are reported profit, after the ESOP charge and with no fair-value gains.'],
      ['ESOP 2025', 'Options over 24.8 lakh shares (after the bonus) granted to the CEO and Joint CEO at ₹5, vesting Jan-2027 to Jan-2030; the fair value (₹388 cr) is charged to profit over the vesting period.'],
      ['RM', 'Relationship manager: the adviser who looks after a client family.'],
      ['DW; OFA', 'Digital Wealth, the company\'s service for smaller clients; Omni Financial Advisor, its software platform for independent advisers.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on the next full fiscal year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 14-Jun-2022 (six months after Anand Rathi Wealth listed).'],
      ['Regime break', 'A lasting change in the level at which the market values a stock, here the re-rating from ~12-25x forward in 2022-23 to 50-70x in 2024-26.'],
      ['P/B; DCF', 'Price ÷ book value per share; value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0, n1 = X.n1;
const statementNotes = {
  'sales@FY26': `Revenue from operations (company deck): mutual funds ₹${f.mfRev} cr, other financial products ₹${f.ofpRev} cr. Screener's "sales" add other income; we restate all years.`,
  'otherIncome@FY26': `Includes an unrealised fair-value gain of ₹${f.unrealisedGain} cr (mostly the ARGFL stake), interest ₹${f.interestIncome} cr and realised gains ₹${f.realisedGain} cr (AR FY26).`,
  'ebitda@FY26': `After the ESOP 2025 charge of ₹${f.esop} cr (Jan-Mar 2026).`,
  'eps@FY26': `Screener consolidated EPS on the post-bonus share count; AR basic ₹${f.epsBasicPreBonus}, diluted ₹${f.epsDilutedPreBonus} before the Jun-2026 1:1 bonus. All years restated for the 2025 and 2026 bonuses.`,
  'dps@FY26': `Company: ₹${f.dpsPreBonus} a share before the bonus (₹${n1(f.dpsPreBonus / 2)} after).`,
  'sales@FY27E': 'Revenue from operations; FY27 guidance (₹1,415 cr) is total revenue excluding fair-value gains.',
  'ebitda@FY27E': `Core margin ${X.CB.coreMarginPct[0]}% less the ESOP charge of ₹${X.CB.esopCharge[0]} cr (graded vesting of the AR FY26 schedule).`,
  'otherIncome@FY27E': 'Interest and realised gains on treasury only; no fair-value gains forecast (the Q1FY27 gain of ~₹96 cr is left out).',
  'dps@FY27E': '30% payout (FY26: 27%).',
};

module.exports = { glossary, statementNotes };

// 360 ONE WAM report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./360ONE.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AUM; ARR AUM', 'Assets under management or advice; ARR AUM is the part that earns a recurring annual fee (advisory, trail-earning distribution assets, own funds, the loan book).'],
      ['ARR; TBR', 'Annual recurring revenue (fees charged every year on ARR AUM, plus carry); transactional and brokerage revenue (one-time placement fees, broking, structuring).'],
      ['Retention (%)', 'ARR revenue ÷ average ARR AUM: the fee rate. "Ex-carry" leaves out carried interest.'],
      ['Carry', 'Carried interest: the manager\'s share of a fund\'s profits once investors have earned an agreed hurdle return; paid when investments are sold.'],
      ['UHNI; HNI', 'Ultra-high-net-worth individual (the company focuses on families with ₹50 cr+ of financial assets; industry studies use USD 30 mn+); high-net-worth individual (₹10-50 cr in the company\'s HNI business).'],
      ['360 ONE Plus', 'The company\'s advisory and discretionary accounts, charged a fee on assets (~25-35 bps) instead of commissions.'],
      ['AIF; PMS', 'Alternative investment fund (private equity, credit, real estate, hedge-fund-like strategies); portfolio management service (a managed account of listed securities).'],
      ['Company (net) basis; gross basis', 'The deck shows revenue after the lending book\'s finance cost, fees and impairment; the accounts and Screener show revenue before them, with finance cost below EBITDA.'],
      ['Cost-to-income', 'Costs ÷ total revenue on the company basis.'],
      ['Return on tangible equity (RoTE)', 'Profit ÷ equity excluding goodwill and intangibles.'],
      ['Warrant', 'A right to subscribe for new shares at a fixed price, 25% paid up front, the rest on conversion within 18 months.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['P/B; DCF', 'Price ÷ book value per share; value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0;
const statementNotes = {
  'sales@FY26': `Gross basis (Screener). The company's net revenue from operations was ₹${n0(f.revOps)} cr: ARR ₹${n0(f.arr)} cr (carry ₹${f.carry} cr) and TBR ₹${f.tbr} cr.`,
  'ebitda@FY26': `Before finance cost of ₹${n0(f.finCost)} cr; after an ESOP charge of ₹${n0(f.esopCharge)} cr (₹${n0(f.esopChargePrev)} cr in FY25).`,
  'interest@FY26': 'Mostly interest on debt securities and borrowings that fund the loan book (₹11,126 cr at Mar-2026), plus leases.',
  'dep@FY26': 'Includes amortisation of intangibles from the B&K Securities and ET Money acquisitions.',
  'otherIncome@FY25': 'Screener shows the ₹87.63 cr exceptional charge in other income (AR FY26 p.294).',
  'eps@FY26': `Screener consolidated EPS on the weighted share count; AR basic ₹${f.epsBasic}, diluted ₹${f.epsDiluted}. All years restated for the FY23 split and bonus.`,
  'dps@FY26': `Company: ₹${f.dps} a share for FY26.`,
  'cfo@FY26': 'Negative because the growth of the loan book is an operating cash outflow.',
  'sales@FY27E': 'Derived from the company-basis build: EBITDA + company costs + fee and impairment charges.',
  'interest@FY27E': 'Set directly: the loan book grows with wealth AUM at ~9-10% funding cost.',
  'dps@FY27E': '45% payout (FY26: 40%), 50% after.',
};

module.exports = { glossary, statementNotes };

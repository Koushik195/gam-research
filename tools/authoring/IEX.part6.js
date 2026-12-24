// IEX report, part 6: glossary, gaps, conflicts and statement notes.
const X = require('./IEX.ctx');
const gaps = X.D.gaps.filter(g => !/primer/i.test(g));
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary and gaps',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Power exchange', 'A CERC-licensed market where generators, distribution companies, traders and large consumers buy and sell electricity for delivery from the next 15 minutes to months ahead. India has three: IEX, PXIL and HPX.'],
      ['DAM; HP-DAM', 'Day-Ahead Market: a single auction each day for delivery the next day, in 15-minute blocks; HP-DAM is its high-price segment for costlier (gas, imported-coal) power.'],
      ['RTM', 'Real-Time Market: half-hourly auctions for delivery about an hour later; the fastest-growing market.'],
      ['TAM; G-DAM; G-TAM', 'Term-Ahead Market (contracts from intraday to months ahead); green day-ahead and term-ahead markets for renewable power.'],
      ['REC; ESCert', 'Renewable-energy certificate (one per MWh of green power, bought by obligated entities); energy-saving certificate. Traded on IEX for a fee per certificate.'],
      ['BU; MU', 'Billion units (kWh); million units. 1 BU = 1,000 MU.'],
      ['Revenue per unit (paise)', 'Operating revenue ÷ electricity volume traded; includes certificate fees and subscriptions, so it falls when certificate trading falls.'],
      ['Fee cap', 'CERC caps the transaction fee at 2 paise per kWh on each side (buyer and seller).'],
      ['Market coupling; MCO', 'Pooling the bids of all exchanges into one auction that clears at one price. CERC\'s draft names Grid India as the Market Coupling Operator. Each exchange keeps its members and settlement.'],
      ['CERC; APTEL', 'Central Electricity Regulatory Commission (licenses and regulates the exchanges); Appellate Tribunal for Electricity (hears appeals against CERC).'],
      ['Grid India', 'Grid Controller of India, the state-owned system operator.'],
      ['IGX; ICX', 'Indian Gas Exchange (IEX owns 47%, equity-accounted); International Carbon Exchange (a subsidiary).'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income.'],
      ['P/E; forward; Sep-28E', 'Price ÷ earnings per share. Forward = on next year\'s EPS. Sep-28E = half of FY28E plus half of FY29E: the year the market will look ahead to in September 2027.'],
      ['Sector move', 'How far peers\' trailing P/Es on 30-Sep-2026 were from their own medians since 30-Sep-2021.'],
      ['Regime break', 'A change in the rules that makes the stock\'s own history a poor guide; here, the CERC coupling order of 23-Jul-2025.'],
      ['ROE; PEG', 'Profit ÷ average shareholders\' equity; P/E ÷ expected EPS growth rate.'],
      ['DCF', 'Value today of future free cash flows, discounted at the return investors require.'],
    ], source: 'GAM Research; CERC; company definitions' } },
    { exhibit: { type: 'table', title: 'What we could not verify', head: ['Gap'], rows: gaps.map(g => [g]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Where sources disagree, and what we used', head: ['Item'], rows: X.D.conflicts.map(g => [g]), source: 'GAM Research' } },
  ],
};

const C = X.C, f = C.fy26, n0 = X.n0, n1 = X.n1;
const statementNotes = {
  'sales@FY26': `Transaction fees on ${f.volumeBu} BU of electricity (+${f.volumeGrowth}%) and ${f.recLakh} lakh certificates, plus subscriptions (AR FY26). Revenue per unit 4.37 paise.`,
  'otherIncome@FY26': `Treasury income ₹${n1(f.treasuryCons)} cr (on own cash and part of the clients' settlement float) plus the 47% share of IGX profit (₹${n1(f.associateShare)} cr).`,
  'ebitda@FY26': `After employee costs of ₹${n1(f.employeeCost)} cr, CSR of ₹${n1(f.csr)} cr and legal and professional fees of ₹${n1(f.legalProf)} cr.`,
  'eps@FY26': `Screener consolidated ₹5.53; the annual report's basic consolidated EPS is ₹${f.epsCons}, standalone ₹${f.epsStandalone}. All years on the post-bonus (FY22, 2:1) share count.`,
  'dps@FY26': `₹${f.dps} a share (₹${f.dpsInterim} interim, ₹${f.dpsFinal} final).`,
  'sales@FY27E': 'Electricity volume +16%, revenue per unit −4% as certificates fall (Q1FY27: RECs −81%).',
  'sales@FY29E': 'Assumes the Day-Ahead Market is coupled during FY29: volume +6%, revenue per unit −4%.',
  'otherIncome@FY27E': '7% on own cash and investments plus float income and the IGX share, held at ₹75 cr outside the treasury yield. Excludes any IGX sale gain.',
  'interest@FY27E': 'Lease interest only; IEX has no borrowings.',
  'dps@FY27E': `${X.AS.payout}% payout (FY26: 63%).`,
};

module.exports = { glossary, statementNotes };

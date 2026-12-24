// PNB report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./PNB.ctx');
const { C, SG, fin, n0, n1, pc, Q1, AK, kq } = X;
const LB = SG.loanBookQ1FY27, DP = SG.depositsQ1FY27;
const advG = (AK[3].advancesSa / AK[2].advancesSa - 1) * 100, depG = (AK[3].deposits / AK[2].deposits - 1) * 100;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A state-owned universal bank with 10,359 branches: 57% of loans to retail, farms and small firms, funded by ₹17 lakh crore of deposits',
  blocks: [
    { p: `Punjab National Bank (Government of India 70.08%) is one of India's largest public-sector banks. Since 1-Apr-2020 it includes Oriental Bank of Commerce and United Bank of India, merged into it by the government. At Jun-2026 it had ₹${n0(Q1.globalAdvances)} cr of gross global advances, ₹${n0(Q1.deposits)} cr of deposits and ${n0(Q1.branches)} branches (Q1FY27 presentation).` },
    { p: `The loan book is split between large companies ("corporate & others", ~40% of domestic advances) and what the bank calls RAM: retail, agriculture and MSME (small firms), ${Q1.ramShare}% of advances. Retail is housing, vehicle, education, gold and personal loans; part of it was sold down through inter-bank participation certificates (IBPC), which is why reported retail growth (+${Q1.retailYoY}%) is lower than underlying (+${Q1.retailExIbpcYoY}%). Deposits are ${DP.casaShare}% current and savings (CASA), the rest term deposits.` },
    { pair: [
      { type: 'hbar', title: 'Where the growth is: Q1FY27 year on year', unit: 'Growth in domestic advances by book, standalone (%)', x: LB.growthYoY.map(r => r[0]), series: [{ name: 'Growth', values: LB.growthYoY.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: LB.src },
      { type: 'hbar', title: 'Corporate is still the biggest single book', unit: 'Domestic advances at Jun-2026 (₹ crore)', x: LB.booksCr.map(r => r[0]), series: [{ name: 'Advances', values: LB.booksCr.map(r => r[1]), fmt: 'num' }], labels: 'all', source: LB.src },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (consolidated in our model)', head: ['Entity', 'Stake', 'What it does', 'How it enters our numbers'], wide: [2, 3], rows: [
      ['Punjab National Bank', 'Parent', 'Universal bank, India and overseas branches', `Standalone PAT ₹${n0(kq('Q1FY27').pat)} cr in Q1FY27`],
      ['PNB Housing Finance', '28.04% (associate)', 'Listed housing finance company', 'Share of profit, in other income'],
      ['PNB MetLife India Insurance', '30.00% (associate)', 'Life insurer', 'Share of profit, in other income'],
      ['Regional rural banks', 'Associates', 'Rural lending in the states', 'Share of profit, in other income'],
      ['PNB Gilts (74.07%), PNB Cards & Services (100%), PNB (International) UK (100%), Druk PNB Bank (51%)', 'Subsidiaries', 'Government-bond dealer; card services; overseas banking', 'Line by line'],
      ['Everest Bank, Nepal (20.02%); JSC Tengri Bank (41.64%)', 'JV / associate', 'Overseas banking', 'Equity-accounted'],
    ], source: 'AR FY26 BRSR p.107 (stakes); consolidated Q1FY27 PAT ₹5,835 cr vs standalone ₹5,253 cr (Screener.in, Q1FY27 presentation)' } },
    { callout: '**So what:** PNB is a scale deposit franchise with a government owner. It does not need to grow faster than the system to earn its cost of capital; it needs to keep bad loans low and price loans better than it did in FY26, when NII fell even as advances grew 14%.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a fraud, two losses, a forced merger and two QIPs, then five clean years',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['Jan-May 2018', 'Fraudulent letters of undertaking issued at one Mumbai branch outside the core banking system; complaint to the CBI on 29-Jan-2018; amount put at ₹14,357 cr', 'Large provisions: consolidated net loss ₹12,111 cr in FY18 and ₹9,550 cr in FY19 (Screener.in)'],
      ['1-Apr-2020', 'Oriental Bank of Commerce and United Bank of India amalgamated into PNB (government decision)', 'FY21 is the first full merged year; earlier years are not comparable'],
      ['May-2021', 'QIP: 53.33 cr shares at ₹33.75 (₹1,800 cr)', '~5% more shares, issued at ~0.4x book: dilutive to book per share'],
      ['FY18-FY23', 'Clean-up years: gross NPA 18.38% (FY18) → 14.12% (FY21, first merged year) → 11.78% (FY22) → 8.74% (FY23)', 'Consolidated EPS ₹2.45 (FY21), ₹3.51 (FY22), ₹3.04 (FY23)'],
      ['Sep-2024 quarter', `QIP: 48.19 cr shares at ₹103.75 (~₹5,000 cr); shares 1,101.10 cr → 1,149.29 cr`, 'Government stake 73.15% → 70.08%; issued at ~1.0x book, so not dilutive to book per share'],
      ['FY25-FY26', 'Recoveries from written-off loans and treasury gains peak; one-time tax charge in Q1FY26 (new tax regime)', `Consolidated PAT ₹${n0(fin.pat[fin.labels.indexOf('FY25')])} cr and ₹${n0(fin.pat[fin.labels.indexOf('FY26')])} cr`],
      ['1-Apr-2027 (ahead)', 'Expected-credit-loss (ECL) provisioning replaces the incurred-loss rules for banks', 'Management estimate ₹9,500-10,000 cr one-time, 10-12bp a year after; not in our forecasts'],
    ], source: 'AR FY22 p.180 and five-year table;  AR FY25 p.12, 66, 378; AR FY26 p.95; Q1FY27 call (24-Jul-2026); Wikipedia (2018 events); Screener.in' } },
    { p: 'The 2018 amount is as reported in the press at the time (18-May-2018); the case is being pursued by investigative agencies and is not a finding of this report.' },
    { pair: [
      { type: 'line', title: 'Book value per share: flat to FY23, compounding since', unit: 'Book value per share, consolidated (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares: merger (FY21), QIPs (FY22, FY25), none since', unit: 'Shares outstanding (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in FY26: credit +16%, deposits +13%; PNB grew slower than the system',
  blocks: [
    { p: 'In FY26 the banking system\'s credit grew 16.08% to ₹213.6 lakh crore and deposits 13.47% to ₹262.3 lakh crore (RBI fortnightly data for 31-Mar-2026, quoted in AR FY26). Loans outgrew deposits for a third year, so banks competed for term deposits and funding costs stayed high even as the RBI cut rates in 2025; loan yields re-priced down faster than deposit costs, which squeezed margins most at banks with large floating-rate books linked to the repo rate.' },
    { exhibit: { type: 'table', title: 'PNB vs the system, FY26', head: ['Metric', 'System', 'PNB (standalone)', 'Read-across'], wide: [3], rows: [
      ['Advances growth', '16.1%', `${n1(advG)}%`, 'Slower: losing share'],
      ['Deposit growth', '13.5%', `${n1(depG)}%`, 'Slower'],
      ['CASA ratio', '–', `${AK[3].casa}%`, 'Guidance 38% for FY27'],
      ['Global NIM', '–', `${AK[3].nim}%`, 'Down from 2.93% in FY25'],
      ['Gross NPA', '–', `${AK[3].gnpa}%`, 'Down from 3.95%'],
    ], source: 'AR FY26 directors\' report (RBI data), AR FY26 p.34; system ratios other than growth not taken from a dated source ("–")' } },
    { callout: '**So what:** PNB is shrinking slowly as a share of the system: deliberately, management says, by avoiding thin-margin corporate loans and costly bulk deposits. That is the right choice for margins, but it caps growth at roughly the system rate or below.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach PNB? Asset quality yes; growth and margins only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches PNB?', 'Evidence'], wide: [2], rows: [
      ['System credit growth of 12-16%', 'Partly', `Advances +${Q1.advYoY}% YoY in Q1FY27; guidance 12-13% for FY27; system +16% in FY26`],
      ['Benign credit cycle', 'Yes', `Slippage ratio ${kq('Q1FY27').slippage}% in Q1FY27; credit cost ${kq('Q1FY27').creditCost}%; net NPA ${kq('Q1FY27').nnpa}%`],
      ['Falling deposit costs after the 2025 rate cuts', 'Slowly', 'Global NIM 2.70% (Q1FY26) → 2.47% (Q4FY26) → 2.50% (Q1FY27); deposit growth only 8.5%'],
      ['Shift to retail, MSME and vehicle loans', 'Yes', `MSME +${Q1.msmeYoY}%, vehicle +${Q1.vehicleYoY}%, retail ex-IBPC +${Q1.retailExIbpcYoY}% YoY`],
      ['Government push for PSU-bank lending (infrastructure, MSME)', 'Yes, with risk', 'State-directed lending raises volume and, historically, bad-loan risk'],
      ['Recoveries of old written-off loans', 'Fading', 'Recoveries in written-off accounts ₹5,931 cr in FY26; ₹908 cr in Q1FY27'],
    ], source: 'Q1FY27 presentation (18-Jul-2026); AR FY26; GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };

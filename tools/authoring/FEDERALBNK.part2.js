// Federal Bank report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./FEDERALBNK.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, W, AK } = X;
const LB = SG.loanBookQ1FY27;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A Kerala-born, now national, mid-size private bank: half retail, half wholesale, funded by remittance-rich deposits',
  blocks: [
    { p: `The Federal Bank Ltd (incorporated in Kerala in 1931; no promoter, fully publicly held) is India's sixth-largest private-sector bank by balance sheet. At Jun-2026 it had ₹${n0(Q1.netAdvances)} cr of net advances and ₹${n0(Q1.deposits)} cr of deposits (standalone), about 1,650 branches and 2,135 ATMs (ICICI Direct, 19-Jul-2026). Its distinctive strength is the Non-Resident Indian (NRI) customer: NR deposits crossed ₹1 lakh crore in FY26 and the bank handles about a fifth of India's inward remittances (market share 20.34% in FY26, company).` },
    { p: 'The loan book is roughly half retail and small business, half corporate and institutional. Retail covers housing, loans against property (LAP), gold loans, vehicle loans, personal loans and credit cards; "commercial banking" and "business banking" lend to small and mid-sized firms; corporate and institutional banking (CIB) lends to large and mid-market companies. Management is shifting the mix toward medium- and high-yield secured lending; the low-yield book was still ~50.1% at Jun-2026 (ICICI Direct).' },
    { pair: [
      { type: 'hbar', title: 'Where the growth is: Q1FY27 year-on-year', unit: 'Growth in net advances by business, standalone (%)', x: LB.growthYoY.map(r => r[0]), series: [{ name: 'Growth', values: LB.growthYoY.map(r => r[1]), fmt: 'pct0' }], labels: 'all', source: LB.src },
      { type: 'hbar', title: 'High-yield books are still small', unit: 'Net advances at Jun-2026 (₹ crore)', x: LB.booksCr.map(r => r[0]), series: [{ name: 'Advances', values: LB.booksCr.map(r => r[1]), fmt: 'num' }], labels: 'all', source: LB.src },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (consolidated in our model)', head: ['Entity', 'Stake', 'What it does', 'Q1FY27 / latest'], wide: [2, 3], rows: [
      ['The Federal Bank Ltd', 'Parent', 'Universal bank', `Advances ₹${n0(Q1.netAdvances)} cr; PAT ₹${n0(Q1.pat)} cr`],
      ['Fedbank Financial Services (Fedfina)', `${Q1.fedfina.stake}%`, 'Listed NBFC: gold loans, mortgages, LAP', `AUM ₹${n0(Q1.fedfina.aum)} cr (+${Q1.fedfina.aumYoY}%), ROE ${Q1.fedfina.roe}%, ROA ${Q1.fedfina.roa}%`],
      ['Ageas Federal Life Insurance', '30%', 'Life insurer (associate, equity-accounted)', 'Share of profit ₹8 cr in FY26'],
      ['Federal Operations and Services (FedServ)', '100%', 'Back-office services for the bank', '–'],
    ], source: 'AR FY26 directors\' report; Sep-2026 investor presentation; Q1FY27 presentation' } },
    { callout: '**So what:** this is a deposit franchise first and a lender second. The NRI and Kerala retail base gives Federal cheap, sticky money; the question for the stock is whether the bank can lend that money at better spreads (commercial banking, gold, cards) without taking on the credit risk that usually comes with higher yields.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: steady compounding, three equity raises in five years, and a new CEO driving a mix change',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY22', `Equity capital ₹${n0(A.equity?.[6] ?? 399)} cr → ₹${n0(A.equity?.[7] ?? 421)} cr; ₹927 cr of share-issue inflows (Screener cash flow)`, '≈11 cr new shares: book per share up, EPS diluted ~5%'],
      ['FY24', 'Equity capital ₹423 cr → ₹487 cr; ₹4,744 cr of share-issue and other financing inflows (Screener cash flow)', '≈32 cr new shares (+15%); book per share +18% in FY24; ROE dipped as capital was deployed'],
      ['Sep-2024', 'KVS Manian (earlier a senior banker at Kotak Mahindra Bank) becomes MD & CEO', 'Mix shift to medium/high-yield lending; Project Breakthrough 4.0 (Feb-2025, targets to FY28)'],
      ['Oct-2025 / Nov-2025', `Board (24-Oct) and EGM (19-Nov) approve ${n1(W.count)} cr warrants at ₹${W.price} to a Blackstone affiliate (₹${n0(W.totalCr)} cr, 9.99% if converted)`, `₹${n0(W.paidCr)} cr (25%) received in FY26 and sits in net worth; ₹${n0(W.dueCr)} cr due on conversion (our FY28E)`],
      ['Q4FY26', '₹456 cr interest on an income-tax refund; ₹456 cr floating NPA provision; ₹115 cr tax reversal', 'NII and provisions both inflated by ₹456 cr in FY26; net +₹115 cr to profit'],
      ['May-2026', 'Elias George becomes part-time Chairman (three years)', '–'],
    ], source: 'AR FY26 (p.97, 123, AGM notice); Q4FY26 presentation p.5; Business Standard (24-Oct-2025); Screener.in' } },
    { pair: [
      { type: 'line', title: 'Book value per share compounding at ~15% a year', unit: 'Book value per share, consolidated (₹)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares outstanding: steps in FY22, FY24 and (warrants) FY28E', unit: 'Shares (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', min: 150, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in FY26: credit +13%, deposits +10%, margins squeezed to ~3%',
  blocks: [
    { p: 'In FY26 the banking system\'s advances grew 13% to ₹202 lakh crore and deposits 10% to ₹241 lakh crore, so loans outgrew deposits again (credit-deposit ratio ~84%). Term deposits grew 11.3% and CASA only 8.8%, so the industry CASA ratio fell (to 35.9%) and funding costs stayed high. Sector NIM moderated to ~3.0%, but asset quality improved (GNPA 1.9%) and the sector earned a 1.3% ROA (AR FY26 p.154, citing RBI and BCG data).' },
    { exhibit: { type: 'table', title: 'Federal Bank vs the system, FY26', head: ['Metric', 'System', 'Federal (standalone)', 'Read-across'], wide: [3], rows: [
      ['Advances growth', '13%', `${pc((AK[4].advancesSa / AK[3].advancesSa - 1) * 100)}`, 'In line'],
      ['Deposit growth', '10%', `${pc((AK[4].deposits / AK[3].deposits - 1) * 100)}`, 'Slightly better'],
      ['CASA ratio', '35.9%', '32.9%', 'Below the system: room to improve, and a cost disadvantage today'],
      ['NIM', '~3.0%', '3.24%', 'Slightly better'],
      ['Gross NPA', '1.9%', '1.62%', 'Better'],
      ['ROA', '1.3%', '1.15%', 'Below the system'],
    ], source: 'AR FY26 p.58-59, 150, 154' } },
    { callout: '**So what:** Federal is an average-to-good bank on most system yardsticks, better on asset quality and weaker on CASA and ROA. Its edge is the NRI franchise, not scale. Rate cuts in 2025 hit floating-rate loan yields first and deposit costs later; that lag is now unwinding in Federal\'s favour (cost of deposits −57bp YoY in Q1FY27), but brokers expect the benefit to fade after Q2FY27.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Federal? Partly: deposits yes, loan pricing not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Federal?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 12-14% a year', 'Yes', `Net advances +${Q1.advYoY}% YoY in Q1FY27; guidance "mid-teens-plus"`],
      ['Remittances and NRI wealth', 'Yes, more than peers', 'NR deposits > ₹1 lakh crore; remittance share 20.3%'],
      ['Falling deposit costs after the 2025 rate cuts', 'Yes, now', 'Cost of deposits 5.78% → 5.21% (Q1FY26 → Q1FY27)'],
      ['Shift to higher-yield retail and SME', 'Slowly', 'Low-yield book still ~50%; cards and PL < 3% of advances'],
      ['Benign credit cycle', 'Yes', 'Slippage ratio 0.61% annualised in Q1FY27; credit cost 41bp'],
      ['Foreign capital into Indian banks', 'Yes', `Blackstone ₹${n0(W.totalCr)} cr at ₹${W.price} a share`],
    ], source: 'Q1FY27 presentation; Sep-2026 investor presentation; ICICI Direct (19-Jul-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

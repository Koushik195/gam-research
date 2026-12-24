// State Bank of India report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./SBIN.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, AK, QIP, SUB } = X;
const LM = SG.loanMix, mixKeys = Object.keys(LM.Q1FY27);
const sysDep = 241, sysAdv = 202; // ₹ lakh crore, Mar-2026: Federal Bank AR FY26 p.154 citing RBI (as used in FEDERALBNK)
const a26 = AK.find(a => a.fy === 'FY26');

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'India\'s largest bank: a quarter of the system\'s deposits and loans, with an insurance, cards and fund-management group attached',
  blocks: [
    { p: `State Bank of India (founded as the Bank of Calcutta in 1806; constituted under the SBI Act in 1955; Government of India 55.5%) is by far India's largest bank. At Mar-2026 it had ₹${n1(a26.deposits / 1e5)} lakh crore of deposits and ₹${n1(a26.grossAdvances / 1e5)} lakh crore of gross advances, about ${Math.round(a26.deposits / 1e5 / sysDep * 100)}% and ${Math.round(a26.grossAdvances / 1e5 / sysAdv * 100)}% of the banking system's ₹${sysDep} and ₹${sysAdv} lakh crore (system figures as cited in Federal Bank's FY26 annual report from RBI data; shares our arithmetic). By Jun-2026 deposits were ₹${n1(Q1.deposits / 1e5)} lakh crore (+${Q1.depYoY}%) and gross advances ₹${n1(Q1.grossAdvances / 1e5)} lakh crore (+${Q1.grossAdvYoY}%).` },
    { p: 'The loan book is diversified: retail about 35% (home loans 19%, "Xpress Credit" salary loans 7%, auto 3%), corporate 28%, SME 13%, agriculture 9% and international 15% (Motilal Oswal, Q1FY27). Deposits are granular and cheap: savings and current accounts were ~39% of domestic deposits. Fees (government business, cross-selling insurance and mutual funds, processing fees) were ₹35,710 cr in FY26, about half of other income.' },
    { pair: [
      { type: 'hbar', title: 'Loan mix, Jun-2026: retail and corporate dominate', unit: '% of gross advances, Q1FY27', x: mixKeys, series: [{ name: 'Share', values: mixKeys.map(k => LM.Q1FY27[k]), fmt: 'pct' }], labels: 'all', source: SG.src },
      { type: 'hbar', title: 'Where the growth is: Q1FY27 year-on-year', unit: 'Growth in advances by segment (%)', x: Object.keys(Q1.segGrowth), series: [{ name: 'Growth', values: Object.values(Q1.segGrowth), fmt: 'pct' }], labels: 'all', source: 'Ventura (10-Aug-2026), Upstox (7-Aug-2026), quoting SBI' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure: what the standalone bank owns', head: ['Entity', 'SBI stake', 'What it does', 'How we value it'], wide: [2, 3], rows: [
      ['State Bank of India (standalone)', 'Parent', 'Universal bank', 'P/B on Sep-28E book (house rule)'],
      [SUB.life.name, `${SUB.life.stake}%`, 'Listed life insurer', 'Our published target ₹1,540'],
      [SUB.card.name, `${SUB.card.stake}%`, 'Listed credit-card issuer', 'Published target ₹810'],
      [SUB.mf.name, `${SUB.mf.stake}%`, 'India\'s largest mutual fund; listed 21-Jul-2026', `30-Sep close ₹${n1(X.mfClose)}`],
      [SUB.general.name, `${SUB.general.stake}%`, 'General insurer (unlisted)', 'Inside the bank multiple (see valuation)'],
      [SUB.caps.name, '100%', 'Investment bank (unlisted)', 'Inside the bank multiple'],
      [SUB.yes.name, `${SUB.yes.stake}%`, 'Associate; 13.18% sold to SMBC in Sep-2025', 'Inside the bank multiple'],
      [SUB.uti.name, `${SUB.uti.stake}%`, 'Listed asset manager (investment)', 'Inside the bank multiple'],
    ], source: 'Screener / BSE shareholding Jun-2026; Chittorgarh (SBI MF IPO); Business Standard (17-Sep-2025); MOSL and PL (8-Aug-2026)' } },
    { callout: '**So what:** SBI is a proxy for the Indian banking system with a balance-sheet size no rival can match, a government-backed deposit franchise and a group of fee businesses that are now mostly listed. The stock\'s question is not survival or quality; it is whether a state-owned bank growing with the system deserves more than the ~1x core book the market has paid for it.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from the FY18 loss to record profits, one QIP and three subsidiary sales',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY18', 'Net loss of ₹6,547 cr (standalone) as the RBI asset-quality review forced bad-loan recognition', 'Equity capital ₹797 cr → ₹892 cr (Screener): share count up 12% in FY18'],
      ['FY22-FY25', 'Bad-loan clean-up: gross NPA 3.97% → 1.82%; provisions ₹24,452 cr → ₹15,308 cr', 'Profit ₹31,676 cr → ₹70,901 cr'],
      ['FY24', '₹7,100 cr one-time pension/wage charge (exceptional item in the press release; in opex on Screener)', 'FY24 profit and cost-to-income depressed'],
      ['Sep-2025', `Sale of 13.18% of Yes Bank to SMBC at ₹21.50 (₹8,889 cr); SBI keeps ${SUB.yes.stake}%`, 'One-time gain in Q2FY26'],
      ['Jul-2025', `QIP of ₹${n0(QIP.amountCr)} cr at ₹${QIP.price} (${n1(QIP.shares)} cr shares); Government ${QIP.goiBefore}% → ${QIP.goiAfter}%`, `Shares ${n1(QIP.sharesBefore)} cr → ${n1(QIP.sharesAfter)} cr (+3.4%); CET1 11.5% after the issue (Business Standard, 21-Jul-2025)`],
      ['Jul-2026', `SBI Funds Management IPO: SBI sold ~6.4% (₹${n0(SUB.mf.sbiProceedsCr)} cr incl. a pre-IPO placement); keeps ${SUB.mf.stake}%`, 'Gain in Q2FY27 other income (our ~₹7,000 cr estimate); capital for the ECL transition'],
    ], source: 'Screener.in; SBI results via BOBCAPS / PL; Business Standard (17-Sep-2025); The Week / PTI (21-Jul-2025); Chittorgarh, Free Press Journal (Jul-2026)' } },
    { pair: [
      { type: 'line', title: 'Book value per share compounding at ~17% a year since FY22', unit: 'Book value per share, standalone (₹)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares outstanding: steps in FY18 and FY26 (QIP)', unit: 'Shares (crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', min: 700, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in FY26: credit +13%, deposits +10%, margins squeezed to ~3%',
  blocks: [
    { p: `In FY26 the system's advances grew 13% to ₹${sysAdv} lakh crore and deposits 10% to ₹${sysDep} lakh crore, so loans outgrew deposits again (credit-deposit ratio ~84%); CASA grew only 8.8% and the industry CASA ratio fell to 35.9%; sector NIM moderated to ~3.0% and GNPA improved to 1.9% (as cited in Federal Bank's FY26 annual report, p.154, from RBI and BCG data).` },
    { exhibit: { type: 'table', title: 'SBI vs the system, FY26', head: ['Metric', 'System', 'SBI (standalone)', 'Read-across'], wide: [3], rows: [
      ['Advances growth', '13%', `${pc((AK[4].advancesSa / AK[3].advancesSa - 1) * 100)} (net)`, 'Faster than the system'],
      ['Deposit growth', '10%', `${pc((AK[4].deposits / AK[3].deposits - 1) * 100)}`, 'In line'],
      ['CASA ratio', '35.9%', `${a26.casa}% (domestic)`, 'Better: cheaper funding'],
      ['NIM', '~3.0%', `${a26.nim}% (domestic)`, 'In line'],
      ['Gross NPA', '1.9%', `${a26.gnpa}%`, 'Better'],
      ['ROA', '1.3%', `${a26.roa}%`, 'Below: big bank, thin margins, high leverage'],
    ], source: 'Federal Bank AR FY26 p.58-59, 150, 154 (system); SBI results (FY26) via PL, JM Financial' } },
    { callout: '**So what:** SBI grows a little faster than the system on loans and in line on deposits. Its edge is the cost and stickiness of its deposits and its reach; its weakness is a ROA that, at ~1.1%, is below the system\'s and well below the best private banks, offset by higher leverage.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach SBI? Credit growth yes; margins and deposits no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches SBI?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 12-15% a year', 'Yes', `Net advances +${Q1.netAdvYoY}% YoY in Q1FY27; guidance raised to 14-15%`],
      ['Corporate capex cycle', 'Yes, more than peers', 'Corporate loans +18% YoY; pipeline ~₹9 lakh crore (Q1FY27 call)'],
      ['Benign credit cycle', 'Yes', 'Slippage ratio 0.57%; GNPA 1.47%, a two-decade low'],
      ['Falling deposit costs after the 2025 rate cuts', 'Partly', 'Cost of deposits ~4.9% (MOSL); but loans reprice faster than deposits'],
      ['Financialisation of savings (insurance, mutual funds)', 'Yes, through subsidiaries', 'SBI Life, SBI MF (India\'s largest fund house), SBI Card'],
      ['Government capex and directed lending', 'Mixed', 'Volume, but at thin spreads and with policy risk'],
    ], source: 'MOSL, ICICI Direct, Ventura, Upstox (Aug-2026); GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };

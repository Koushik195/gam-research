// IIFL Finance report, part 2: what the company does, history and corporate actions (incl. the 2024 RBI gold-loan
// embargo in the regulator's words), industry, tailwind test.
const X = require('./IIFL.ctx');
const { C, SG, EN, n0, n1, pc, Q1, F } = X;
const QL = SG.quarterly.at(-1), R = C.regulatory[0];
const prodRows = C.products.rows;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'Four lending counters under one roof: gold, home, small-business and microfinance loans',
  blocks: [
    { p: `IIFL Finance is a Mumbai-based non-bank lender (NBFC) founded as India Infoline in 1995 by Nirmal Jain (still Managing Director) and R Venkataraman (Joint MD). After the group was split in 2019 into lending (this company), wealth (now 360 ONE) and broking, IIFL Finance became the group's lending arm. At Jun-2026 it managed loans of ₹${n0(Q1.aum)} cr through ${n0(Q1.branches)} branches, in three legal entities: the parent (gold loans and secured MSME loans, ₹${n0(EN.rows[0][3])} cr), IIFL Home Finance (~80% owned; affordable home loans and loans against property, ₹${n0(EN.rows[1][3])} cr) and IIFL Samasta Finance (~100%; microfinance to women's groups, ₹${n0(EN.rows[2][3])} cr).` },
    { pair: [
      { type: 'hbar', title: 'Gold is now half the book', unit: 'Consolidated loan AUM by product, Jun-2026 (₹ crore)', x: prodRows.map(r => r[0]), series: [{ name: 'AUM', values: prodRows.map(r => r[1]), fmt: 'num' }], labels: 'all', highlight: 'Gold loans', source: 'Q1FY27 presentation p9' },
      { type: 'hbar', title: 'Yields range from 10.5% (homes) to 24.7% (microfinance)', unit: 'Portfolio yield by product, Q1FY27 (%)', x: prodRows.map(r => r[0]), series: [{ name: 'Yield', values: prodRows.map(r => r[4]), fmt: 'n2' }], labels: 'all', highlight: 'Gold loans', source: 'Q1FY27 presentation p10' },
    ] },
    { exhibit: { type: 'table', title: 'The four books (Jun-2026)', head: ['Product', 'AUM (₹ cr)', 'QoQ', 'YoY', 'Yield', 'Gross NPA', 'What it is'], wide: [6], rows: [
      ...prodRows.map((r, i) => [r[0], n0(r[1]), pc(r[2]), pc(r[3]), `${r[4].toFixed(2)}%`, `${r[5].toFixed(2)}%`, ['Loans against household jewellery; average ticket ~₹1.2 lakh; 64.3 tonnes pledged; 92.5% of the parent\'s book', 'Small home loans (average ~₹16.6 lakh) to first-time, often self-employed buyers in smaller towns, up to 25 years', 'Loans against property to small businesses (average ~₹25 lakh at the parent, ~₹17.7 lakh at the housing arm) plus a little supply-chain finance', 'Joint-liability loans of ~₹60,000 to rural women; 65% of the book covered by the government CGFMU guarantee', 'Personal and unsecured business loans being run down since 2025', 'Builder loans, run down', 'Loans against shares'][i]]),
      { hl: true, cells: ['**Total**', `**${n0(Q1.aum)}**`, '+7%', '+38%', '16.53%', '1.55%', `of which ₹${n0(Q1.offBook)} cr (35%) assigned to or co-lent with banks`] },
    ], source: 'Q1FY27 presentation p9-11, p17, p27, p33, p39' } },
    { h: 'How it makes money: keep two-thirds, sell or share one-third' },
    { p: `IIFL keeps about two-thirds of what it lends on its own balance sheet, funded by bank loans, bonds and securitisation; it earns the spread between its 16.5% portfolio yield and its 9.05% cost of borrowing. The other third (₹${n0(Q1.offBook)} cr in Jun-2026) is either sold to banks outright (direct assignment, ₹${n0(Q1.offBookDa)} cr) or lent jointly with a bank that funds most of each loan (co-lending, ₹${n0(Q1.offBookColending)} cr with ${Q1.colendingPartners} banks). IIFL keeps the customer and a slice of the interest, books the gain on assignment upfront, and uses no capital for the part the bank holds. In FY26 that "income from off-book assets" was ₹2,852 cr, 37% of net total income. Management targets an off-book share of 35-40% in FY27 and ~40% in FY28-29.` },
    { callout: '**So what:** two things follow. First, IIFL is less of a balance-sheet lender than its AUM suggests: its equity is 13% of AUM but ~19% of on-book loans. Second, a chunk of its profit depends on banks wanting its loans (priority-sector housing, gold and MSME assets) and on the RBI\'s co-lending rules; IIFL calls co-lending a "core engine" with "zero losses in co-lent portfolio" since FY14.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a broker that became a lender, and the day the RBI switched off its gold book',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1995', 'India Infoline founded by Nirmal Jain and R Venkataraman (research and broking)', 'Lending added in the 2000s: gold, mortgages, business loans'],
      ['2019', 'Group restructured into three listed companies: lending (IIFL Finance), wealth (IIFL Wealth, now 360 ONE) and broking', 'IIFL Finance becomes a pure lender'],
      ['FY22-FY24', 'Fast growth: AUM ₹51,210 cr → ₹78,960 cr; profit ₹1,188 cr → ₹1,974 cr', 'ROE in the mid-to-high teens'],
      ['4-Mar-2024', `RBI order: "${R.wording.split('.')[0]}."`, 'Gold book shrinks quarter after quarter; parent loses money in FY25'],
      ['2024', 'Rights issue during the embargo (~1 new share for every 9 held)', `Shares ~${n1(C.capital.rights.preShares)} cr → ~${n1(C.capital.rights.preShares + C.capital.rights.newShares)} cr; capital for the restart`],
      ['Sep-2024', 'Gold-loan restrictions lifted after the special audit (date from press reports; we did not find the RBI\'s release)','Gold book rebuilt: ₹21,022 cr (Mar-25) → ₹52,581 cr (Mar-26) → ₹58,406 cr (Jun-26)'],
      ['FY25-FY26', 'Microfinance stress across the industry; Samasta profit ₹503 cr (FY24) → ₹20-21 cr (FY25-26)', 'Group credit cost 1.9% of AUM in FY26'],
      ['2025-26', 'Unsecured business and personal loans discontinued', 'Run-off book ₹4,350 cr (Jun-25) → ₹2,507 cr (Jun-26), GNPA 8.9%'],
      ['Jun-2026', 'US$500 mn social bond (3.76x oversubscribed), Moody\'s Ba3', 'Diversifies funding'],
      ['24-Jul-2026', 'AGM approves an enabling resolution to raise equity', 'A raise is likely; size and timing not disclosed by 30-Sep-2026'],
    ], source: 'RBI press release 2023-2024/1994 (4-Mar-2024); company presentations (Q4FY26 p10, p35; Q1FY27 p5, p9, p13-14, p36-37); Screener.in' } },
    { h: 'The 2024 embargo, in the regulator\'s words' },
    { p: `On 4-Mar-2024 the Reserve Bank of India, using its powers under Section 45L(1)(b) of the RBI Act, "${R.wording}" The RBI said its inspection (on the financial position as on 31-Mar-2023) had found ${R.findings.replace(/^An inspection with reference to the financial position as on March 31, 2023 observed /, '')}` },
    { callout: '**Why it matters today:** the RBI found the problems in the collateral process itself (purity and weight of gold, LTV, cash, auctions, charges), not in the borrowers. IIFL says it rebuilt the process: two independent valuers with the lower value used, AI checks on 1.5 lakh ornament images in Q1FY27, near-100% purity verification of packets in audits. But gold LTV on its book rose from 63% (Mar-26) to 70% (Jun-26). A second order of this kind is the single biggest risk in the stock, and the market prices it: see valuation.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: gold loans boom on the gold price; microfinance heals; banks are both rivals and partners',
  blocks: [
    { bullets: [
      `**Gold loans.** ${X.D.industry.goldMarket}`,
      `**New rules.** ${X.D.industry.goldRules} ${X.D.industry.goldDuty}`,
      `**Co-lending.** ${X.D.industry.colending}`,
      `**Microfinance.** ${X.D.industry.mfi}`,
      '**Affordable housing.** IIFL Home Finance grew AUM only ~1% in FY26 (₹39,732 cr → ₹40,075 cr) while it reshaped the book, then +4% in Q1FY27 with disbursements +39% QoQ; management guides ~17-18% AUM growth for FY27 (Motilal Oswal\'s account of the call).',
    ] },
    { callout: '**So what:** IIFL is a mid-sized player in each of its four markets: a distant third in gold-loan NBFCs behind Muthoot and Manappuram, a mid-sized affordable-housing lender, a mid-sized microfinance lender. It is not a price-setter anywhere. Its advantage is reach in small towns and the ability to cross-sell gold, MSME and housing loans through one branch network.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gold boom reach IIFL? Yes, and more than its peers, because it started from a low base',
  blocks: [
    { p: `IIFL's gold book grew ${pc((QL.gold / SG.quarterly[0].gold - 1) * 100)} in five quarters (₹${n0(SG.quarterly[0].gold)} cr in Mar-25 to ₹${n0(QL.gold)} cr in Jun-26), much faster than the market (retail gold loans +80% YoY in Jul-2026, per Jefferies) because it was rebuilding a book the embargo had cut. Some of that is a one-time catch-up; some is the gold price. Every 10% move in the gold price changes the value of the ~64 tonnes behind its loans by roughly ₹${n0(64.3 * 1e6 * 13773 * 0.1 / 1e7)} cr (22-carat at ~₹13,773/g on 30-Sep-2026, per bullion-rate sites quoted by Upstox). In our base case we build in no further rise in the gold price and grow consolidated AUM {{F.aumGrowth.0|pct0}} in FY27E, below the ~25% guidance.` },
    { pair: [
      { type: 'stacked', title: 'Gold has driven the whole recovery', unit: 'Consolidated loan AUM by product (₹ crore)', x: SG.quarterly.map(q => q.q), series: SG.products.map((p, i) => ({ name: p.name, values: SG.quarterly.map(q => q[p.key]), fmt: 'num', ...(i === 4 ? { color: '#8a8f98' } : i === 5 ? { color: '#c4c8ce' } : {}) })), minLabel: 5000, source: 'Q4FY26 presentation p18; Q1FY27 presentation p9' },
      { type: 'line', title: 'Gross NPA by product: gold and housing clean, microfinance healing', unit: 'Gross NPA (%), quarter-end', x: SG.gnpa.map(q => q.q), series: [{ name: 'Gold', values: SG.gnpa.map(q => q.gold), fmt: 'n2' }, { name: 'Home', values: SG.gnpa.map(q => q.home), fmt: 'n2' }, { name: 'Microfinance', values: SG.gnpa.map(q => q.mfi), fmt: 'n2' }, { name: 'Total', values: SG.gnpa.map(q => q.total), fmt: 'n2' }], labels: 'last', source: 'Q4FY26 presentation p20; Q1FY27 presentation p11' },
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };

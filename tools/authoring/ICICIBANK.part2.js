// ICICI Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./ICICIBANK.ctx');
const { C, SG, F, fin, n0, n1, Q1, SUB } = X;
const LB = SG.loanBookJun26.bn;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'Business', title: 'What ICICI Bank does: a universal bank with half its book in retail and a group of listed financial companies',
  blocks: [
    { p: `ICICI Bank takes deposits (₹18.34 lakh crore at Jun-2026, 39.5% in current and savings accounts) and lends them out (₹16.31 lakh crore of advances) through 7,608 branches and 12,190 ATMs and cash recyclers, plus a large digital channel. Half the loan book is retail (mortgages are 64% of retail), a fifth is business banking (firms with turnover up to ₹750 crore), a fifth is domestic corporate, 6.4% is rural and 3.1% overseas. It earns net interest income (₹24,384 cr in Q1FY27, +12.7%), fees (₹7,286 cr, +23.5%; 72% from retail, rural and business-banking customers) and dividends from its subsidiaries (₹1,110 cr).` },
    { exhibit: { type: 'table', title: 'Loan book by business, Jun-2026 (₹ billion)', head: ['Book', '₹ bn', 'YoY growth', 'Share'], rows: LB.filter(r => r[1] > 0).map(r => [r[0], n0(r[1]), r[2] == null ? '–' : `${r[2] > 0 ? '+' : ''}${r[2]}%`, `${n1(r[1] / 16312.6 * 100)}%`]), source: 'Q1FY27 investor presentation p.14-15 (18-Jul-2026); shares of total advances ₹16,312.6 bn, gross of BRDS/IBPC (−₹70 bn)' } },
    { pair: [
      { type: 'column', title: 'Segment profit before tax, FY26 and Q1FY27', unit: '₹ billion', x: ['Retail', 'Wholesale', 'Treasury', 'Others'], series: [{ name: 'FY26', values: [232.44, 244.89, 172.30, 12.56], fmt: 'num' }, { name: 'Q1FY27', values: [62.39, 74.79, 48.22, 5.86], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor presentation p.10' },
      { type: 'column', title: 'Deposits: 60% term, 26% savings, 14% current (Jun-2026)', unit: '₹ billion', x: ['Current', 'Savings', 'Term'], series: [{ name: 'Deposits', values: [2478.86, 4763.70, 11093.30], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.12' },
    ] },
    { callout: `**The group:** the bank owns ${SUB.stakes.life}% of ICICI Prudential Life, ${SUB.stakes.lombard}% of ICICI Lombard and ${SUB.stakes.amc}% of ICICI Prudential AMC (all listed), and 100% of ICICI Securities (delisted in Mar-2025), ICICI Home Finance, ICICI Bank UK, ICICI Bank Canada, ICICI Securities Primary Dealership, ICICI Venture and ICICI Pension Funds: 17 subsidiaries and two associates in all (Q1FY27 results). They are carried at ₹22,029 cr of cost in the bank's books, earned ₹${n0((16.00 + 27.72 + 33.13 + 17.13 + 4.47 + 8.61 + 1.48) * 100)} cr of profit in FY26 (100% basis, Ind AS) and paid the bank ₹3,458 cr of dividends.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from the 2018 bad-loan crisis to the most profitable large bank, and a reshaped group',
  blocks: [
    { p: 'In FY21 the bank was still provisioning heavily: ₹16,214 cr of provisions (incl. ₹4,750 cr of COVID contingency provisions) against core operating profit of ₹31,351 cr, and it sold part of its stakes in ICICI Pru Life and ICICI Lombard (₹3,670 cr of gains in treasury income). Since then credit cost has fallen below 0.4%, NIM rose with the 2022-23 rate cycle, and the bank built a ₹13,100 cr contingency buffer (completed in FY23) that it has not used. The group was reshaped: ICICI Lombard (an associate since Q2FY22) became a subsidiary again in Q4FY24 when the bank bought more shares, ICICI Securities was delisted in Mar-2025, and ICICI Prudential AMC listed in Dec-2025 after the bank bought 2% more from Prudential.' },
    { exhibit: { type: 'table', title: 'Corporate actions and their impact on the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ...C.history.map(h => [h.year, h.text, { FY21: 'Treasury income ₹5,046 cr incl. the stake-sale gains; provisions 2.2% of advances', FY23: 'Contingency provisions ₹13,100 cr: a cushion of ~0.8% of loans, outside our forecasts', FY24: 'Lombard back in the subsidiary total at ₹4,142 cr of cost; we use 48.08% before Mar-2024 and 51.22% after in our core-P/B history', FY25: 'Shares +0.8%; book +₹6,888 cr (securities premium); ICICI Securities now a 100% subsidiary', FY26: '₹2,140 cr paid for 2% of the AMC; the AMC\'s listing gives a market price for our SOTP' }[h.year] || '–']),
      ['Q3FY26', 'RBI-directed standard-asset provision of ₹1,283 cr on an agricultural priority-sector portfolio after its annual supervisory review', 'Raised FY26 provisions; continues until the loans are repaid or renewed in conformity'],
      ['Q1FY27', 'Bought 100% of ICICI Pension Funds Management from ICICI Pru Life for ₹204 cr', 'Small; at cost in our SOTP'],
    ], source: 'Performance reviews Q4FY22, Q4FY24, Q4FY26, Q1FY27; FY26 results note 8; investor presentations' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: credit growth picked up in 2026; the large banks compete hard for deposits',
  blocks: [
    { p: 'Management said on 18-Jul-2026 that loan growth "has picked up over the last 2-3 quarters" in the system, and that wholesale rates hardened in May-2026 before easing. The 2025 repo-rate cuts pushed loan yields down faster than deposit costs for most banks; ICICI held its NIM because its cost of deposits fell from 4.85% to 4.41% in a year and 30% of its domestic loans are at fixed rates. Two sector-wide changes are coming: expected-credit-loss (ECL) provisioning from FY28, which will require provisions on Stage-2 loans that "currently is not made by any bank" (CFO), and the RBI\'s push on priority-sector classification (the ₹1,283 cr directed provision).' },
    { exhibit: { type: 'table', title: 'The large banks on the 30-Sep-2026 close (standalone, trailing P/B on last published book)', head: ['Bank', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move'], rows: [X.own, ...X.SET.rows].map(r => [X.shortName(r.sym), r.pbNow.toFixed(2), r.medTrail.toFixed(2), X.pc1(r.moveTrail)]), source: 'Screener.in standalone book value and prices; NSE closes 30-Sep-2026; HDFCBANK.largeset.js' } },
    { callout: '**So what:** this is a mature, competitive industry in which the large private banks have lost valuation in 2025-26 (deposit competition, HDFC Bank\'s merger digestion, slower unsecured retail) even as ICICI kept its returns. The de-rating is sector-wide, which is why our rule applies it to ICICI as well.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit upturn reach ICICI? Yes: it is growing faster than the system and its peers',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach ICICI?', 'Evidence'], wide: [2], rows: [
      ['System credit growth re-accelerating', 'Yes', 'Advances +19.6% YoY, +5.0% QoQ in Q1FY27; domestic +18.8%'],
      ['Formalisation of small business credit', 'Yes', 'Business banking +28.2% YoY to ₹3.50 lakh crore (21% of loans)'],
      ['Rural credit', 'Yes, with risk', 'Rural +35.4%; kisan credit card NPAs ₹706 cr in Q1 (seasonal), RBI-directed agri provision'],
      ['Retail unsecured', 'Partly', 'Personal loans +12.9%, cards −1.9%: ICICI slowed here deliberately'],
      ['Lower rates', 'Neutral', 'NIM 4.36% (4.28% ex tax refund), guided "range bound"'],
      ['Financial savings (MF, insurance)', 'Yes, via subsidiaries', 'AMC QAAUM +18.3% to ₹11.17 lakh crore; ICICI Life APE +14.6%'],
    ], source: 'Q1FY27 performance review, investor presentation and call (18-Jul-2026)' } },
    { callout: `**Verdict:** the tailwind reaches ICICI more than most large banks, and our 17% loan growth for FY27E (₹${n0(F.aum[0])} cr of advances) assumes it continues. The cost is concentration of growth in business banking and rural, the books where losses arrive late.` },
  ],
};

module.exports = { business, history, industry, tailwind };

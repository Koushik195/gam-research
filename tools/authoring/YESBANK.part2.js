// Yes Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./YESBANK.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, pc1, Q1, SM, IS, mv22, own, PEERS, trailPbNow, sens, W0, med } = X;
const R = C.reconstruction;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const book = (label, k, what) => [label, n0(QN[k]), pc((QN[k] / QO[k] - 1) * 100), `${n1(QN[k] / QN.total * 100)}%`, what];

const business = {
  id: 'business', nav: 'What Yes Bank does', kicker: 'Company', title: 'A mid-size universal bank rebuilt after 2020: corporate loans grow, retail is being restarted',
  blocks: [
    { p: `Yes Bank started operations in 2004 and is now a ₹4.6 lakh crore private bank with 1,335 branches, 249 business-correspondent outlets and 1,372 ATMs (Jun-2026), an international banking unit at GIFT City and a broking subsidiary, YES Securities. It lends through three segments: Retail Banking (home, vehicle, personal, credit-card, small-business and rural loans, ${n1(QN.retail / QN.total * 100)}% of advances), Commercial Banking (mostly small and mid-size companies, ${n1(QN.commercial / QN.total * 100)}%) and Corporate & Institutional Banking (large Indian and multinational companies, government bodies and financial institutions, ${n1(QN.cib / QN.total * 100)}%). It holds ₹${n0(Q1.deposits)} cr of deposits: ${Q1.casaRatio}% in current and savings accounts (CASA) and ${Q1.retailBranchDepShare}% from retail and branch customers. About ${Q1.pslDepositsPctAssets}% of its assets (₹${n0(Q1.pslDeposits)} cr) are low-yield deposits with NABARD and others, placed because it fell short of priority-sector lending targets in the past.` },
    { exhibit: { type: 'table', title: 'Three loan segments: size and growth (Jun-2026)', head: ['Segment', 'Advances (₹ cr)', 'YoY growth', 'Share', 'What it is'], wide: [4], rows: [
      book('Retail Banking', 'retail', 'Mortgages, vehicle, personal and credit-card loans, micro-enterprise and rural loans; disbursements +27.5% YoY in Q1'),
      book('Commercial Banking', 'commercial', 'Small and mid-size companies (MSME), working capital and trade'),
      book('Corporate & Institutional', 'cib', 'Large corporates, multinationals, government and financial institutions; part of the Q1 growth is short-tenure'),
      { hl: true, cells: ['**Total**', `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', ''] },
    ], source: 'Q1FY27 presentation PDF p17-p18; Q1FY27 call (CFO on transitional corporate growth)' } },
    { pair: [
      { type: 'column', title: 'Retail share of loans: 49% to 45% in a year', unit: 'Retail Banking ÷ net advances (%), quarter-end', x: SG.quarterly.map(q => q.q), series: [{ name: 'Retail share', values: SG.quarterly.map(q => Math.round(q.retail / q.total * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 30, max: 55, source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Deposits: up 14% a year, CASA ~33-35%', unit: 'Deposits at quarter-end (₹ \'000 crore)', x: C.quarterlyKpis.map(q => q.q), series: [{ name: 'Deposits', values: C.quarterlyKpis.map(q => Math.round(q.deposits / 100) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Company presentations' },
    ] },
    { callout: '**Why this matters:** Yes Bank earns too little on its assets for two reasons it is slowly fixing: a CASA ratio of ~33% keeps deposits dear (cost of deposits 5.4% in Q1FY27), and ~6% of assets earn below-market rates in priority-sector deposits. The corporate book that is growing fastest earns the thinnest spreads. Margin, not credit, is the story now.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Collapse, rescue, two recapitalisations and a new anchor: the share count rose fourteen-fold',
  blocks: [
    { p: `Yes Bank grew fast as a corporate lender to FY18 (ROE 18-20%). Bad corporate loans then broke it: on 5-Mar-2020 the RBI put the bank under a moratorium (withdrawals capped at ₹50,000), and on 13-Mar-2020 the Government notified a reconstruction scheme under which SBI and other banks bought new shares at ₹${R.schemePrice} (face value ₹${R.faceValue}), SBI had to hold at least ${R.sbiFloorPct}% for three years, and ${R.lockInPct}% of existing holdings were locked in for three years. AT1 bonds of ₹${n0(R.at1WrittenOffCr)} cr were written down. The bank lost ₹${n0(R.fy20LossCr)} cr in FY20 and ₹${n0(R.fy21LossCr)} cr in FY21 (standalone). Each later step moved the share count and the book per share.` },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY16-FY18', 'Rapid corporate lending', 'ROE 18-20%; book per share ₹65 to ₹112'],
      ['5 to 18-Mar-2020', 'RBI moratorium; reconstruction scheme notified 13-Mar; moratorium lifted 18-Mar', 'Deposits ₹2.28 lakh cr (Mar-19) to ₹1.05 lakh cr (Mar-20); AT1 ₹8,415 cr written down'],
      ['FY20-FY21', 'Losses of ₹16,418 cr and ₹3,462 cr (standalone)', 'Book per share ₹116 to ₹13'],
      ['Jul-2020', `₹${n0(R.fpo.amountCr)} cr follow-on offer at ₹${R.fpo.price} (${n0(R.fpo.sharesCr)} cr shares)`, 'Shares ~1,255 cr to ~2,510 cr'],
      ['FY23', 'Stressed loans sold to the J.C. Flowers ARC for security receipts', 'GNPA 13.9% (Mar-22) to 2.2% (Mar-23); later SR redemptions are written back through provisions'],
      ['13-Dec-2022', 'Carlyle and Advent: 369.6 cr shares at ₹13.78 + 256 cr warrants at ₹14.82 (₹8,898 cr in all)', '₹6,045 cr received in FY23, ₹2,854 cr on conversion in FY25; shares to ~3,136 cr'],
      [`9-May-2025 to 22-Sep-2025`, `SMBC buys 20% from SBI (13.19%) and seven banks (6.81%) at ₹${SM.price}, then 4.2% from Carlyle`, `No new money for the bank; SMBC ${SM.stakeSep25}% (24.9% from Mar-26); SBI ~10.8%`],
      ['6-Apr-2026', 'Vinay M. Tonse (ex-SBI MD) becomes MD & CEO', 'Focus on NIM and retail; ROA 1.0% in Q4FY26'],
      ['29-Jun-2026', 'Enabling resolution: up to ₹7,500 cr equity and ₹8,500 cr debt (dilution capped at 10%)', 'Not used by 30-Sep-2026; not in our model'],
    ], source: 'RBI (5-Mar and 20-Mar-2020); reconstruction scheme text; Business Today (6-May-2020, 15-Jul-2020, 6-May-2024, 30-Jun-2026); CARE (30-Jun-2026); SMBC (17-Sep-2025); Q4FY23 presentation' } },
    { exhibit: { type: 'table', title: 'Share count and book per share through the rebuild', head: ['March', 'Shares (crore)', 'Book per share (₹)', 'EPS (₹)', 'What changed'], wide: [4], rows: [
      ['FY19', n0(fin.sharesOut[fi('FY19')]), n1(fin.bvps[fi('FY19')]), n2(fin.eps[fi('FY19')]), 'Before the collapse'],
      ['FY20', n0(fin.sharesOut[fi('FY20')]), n1(fin.bvps[fi('FY20')]), n2(fin.eps[fi('FY20')]), 'Scheme shares at ₹10; loss'],
      ['FY21', n0(fin.sharesOut[fi('FY21')]), n1(fin.bvps[fi('FY21')]), n2(fin.eps[fi('FY21')]), 'FPO at ₹12; loss'],
      ['FY23', n0(fin.sharesOut[fi('FY23')]), n1(fin.bvps[fi('FY23')]), n2(fin.eps[fi('FY23')]), 'Carlyle/Advent shares at ₹13.78'],
      ['FY25', n0(fin.sharesOut[fi('FY25')]), n1(fin.bvps[fi('FY25')]), n2(fin.eps[fi('FY25')]), 'Warrants converted at ₹14.82'],
      ['FY26', n0(fin.sharesOut[fi('FY26')]), n1(fin.bvps[fi('FY26')]), n2(fin.eps[fi('FY26')]), 'SMBC buys existing shares (no new equity)'],
    ], source: 'Screener.in (shares = Profit for EPS ÷ EPS); company filings' } },
    { callout: `**What it means for valuation:** every issue since 2020 was priced at or near book (₹10-14.82 against book of ₹13-15), so book per share has hardly moved since FY21 while the share count settled at ~3,136 cr. Per-share history before FY20 is not comparable. For the P/B history we start in Apr-2022 (the turnaround rule) and neutralise the ${IS.tranches.length} Carlyle/Advent tranches (GODREJPROP / RBLBANK method); the adjustment moves the median by only ${n2(Math.abs(X.PB22raw.med - X.PB22.med))}x because the issues were at about book.` },
  ],
};

const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Mid-size private banks: deposits are the constraint, and the market re-rated the profitable ones in 2025-26',
  blocks: [
    { p: 'Indian banks entered FY27 with clean balance sheets and falling rates: the RBI cut the repo rate during FY26 (the last cut in Dec-2025), which lowered loan yields in Q4FY26-Q1FY27 before deposit costs caught up. Yes Bank\'s CFO calls deposits "the binding constraint" for the system; the CEO describes deposit competition as "intense" and expects the margin to climb slowly, not in a straight line (Q1FY27 call). Mid-size private banks compete with the large four for the same salaried and business customers, with smaller branch networks and higher deposit costs.' },
    { exhibit: { type: 'table', title: `Mid-size and large private banks on ${X.ASOF_TXT}`, head: ['Bank', 'P/B (x, trailing)', 'Median since Apr-2021', 'vs median', 'ROE FY26', 'ROA FY26'], rows: PEERS.map(p => [p.sym === 'YESBANK' ? '**Yes Bank**' : p.name, n2(p.pb), n2(p.med21), pc1(p.mv21), `${n1(p.roe)}%`, `${n2(p.roa)}%`]), source: 'FEDERALBNK.bankset.js (Screener book value series, exact NSE closes); ROE/ROA from Screener FY26 consolidated net profit on average equity / total assets' } },
    { callout: `**So what:** the four usable mid-size banks (Federal, AU, City Union, Karur Vysya) earn 12-19% ROE and re-rated ~37% above their own median P/B since 2021. Yes Bank, at ${n1(P.YESBANK.roe)}% ROE, trades at ${n2(P.YESBANK.pb)}x book, about its own median: the market has not extended the re-rating to it.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: falling rates and clean balance sheets help, but the re-rating has not reached Yes Bank',
  blocks: [
    { verdicts: [
      ['Loan demand', 'Reaches it', `Advances +${Q1.advGrowth}% YoY at Jun-26, ahead of the system; but most of it is corporate and partly short-tenure.`, 'Volume is there; quality of growth (yield) is the question.'],
      ['Falling deposit rates', 'Partly', 'Cost of deposits 5.9% (Q1FY26) to 5.4% (Q1FY27); yield on advances 9.9% to 9.1% over the same year.', 'Liability repricing helps more than at banks with high CASA, but yields fell too.'],
      ['Clean asset-quality cycle', 'Reaches it', `GNPA ${Q1.gnpa}%, NNPA ${Q1.nnpa}%, retail slippages at a 10-quarter low.`, 'Low provisions; the SR write-backs are a bonus that fades.'],
      ['Sector re-rating', 'Does not reach it', `Set +${n1(X.mv22)}% vs own medians since Apr-2022; Yes Bank ${pc1(sens.own.move)} on the same basis.`, 'The house rule imports it anyway (flagged in the valuation).'],
      ['Strategic investors in mid-size banks', 'Reaches it', 'SMBC (Yes), Emirates NBD (RBL), Blackstone (Federal), Warburg/ADIA (IDFC First).', 'Lowers tail risk; no control premium for Yes holders (no open offer).'],
    ], head: ['Tailwind', 'Does it reach Yes Bank?', 'Evidence', 'So what'], title: 'Does the sector tailwind reach the company?', source: 'Q1FY27 presentation and call; FEDERALBNK.bankset.js; GAM Research' },
    { callout: '**Verdict:** Yes Bank gets the volume and the clean credit cycle, half of the funding benefit, and none of the valuation re-rating so far. Its own lever is the margin: the RIDF run-down, CASA and retail mix are under management\'s control; the rest of the tailwind is shared with better-funded peers.' },
  ],
};

module.exports = { business, history, industry, tailwind };

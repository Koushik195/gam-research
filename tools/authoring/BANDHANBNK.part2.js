// Bandhan Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./BANDHANBNK.ctx');
const { C, SG, n0, n1, Q1 } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), Q0 = SG.quarterly.find(q => q.q === 'Q1FY26');
const g = k => ((QN[k] / Q0[k] - 1) * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A micro-lender that became a bank, now trying to become an ordinary one',
  blocks: [
    { p: `Bandhan started as a micro-lender to poor women in rural Bengal and became a universal bank in 2015; it still runs India's largest micro-loan franchise. "EEB" (Emerging Entrepreneurs Business) is the bank's name for it: small group loans (joint liability: the group guarantees each member) and small business and agri loans (SBAL). EEB was ₹${n0(QN.eeb)} cr at Jun-2026, ${n1(QN.eeb / QN.total * 100)}% of gross advances of ₹${n0(QN.total)} cr. The rest is housing (Gruh Finance, merged in 2019), wholesale banking (corporates, SMEs, NBFCs) and retail (gold, vehicle, personal loans, cards, loans against deposits). 56.8% of the book is now secured, from 51.1% a year earlier.` },
    { exhibit: { type: 'table', title: 'Gross advances by business (₹ crore)', head: ['Business', 'Jun-25', 'Jun-26', 'Growth YoY', 'Share Jun-26'], rows: [
      ...['eeb', 'housing', 'retail', 'wbg'].map(k => [SG.lines.find(l => l.key === k).name, n0(Q0[k]), n0(QN[k]), `${g(k) >= 0 ? '+' : '−'}${Math.abs(g(k)).toFixed(1)}%`, `${n1(QN[k] / QN.total * 100)}%`]),
      ['IBPC', n0(Q0.ibpc), n0(QN.ibpc), 'n.m.', `${n1(QN.ibpc / QN.total * 100)}%`],
      { hl: true, cells: ['**Total (incl. PTC ₹403 cr)**', `**${n0(Q0.total)}**`, `**${n0(QN.total)}**`, `**+${g('total').toFixed(1)}%**`, '**100%**'] },
    ], source: 'Q1FY27 presentation p5, p9 (21-Jul-2026)' } },
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026, of which retail deposits (CASA plus retail term deposits) ₹${n0(Q1.retailDeposits)} cr (74%) and CASA ₹${n0(Q1.casaCr)} cr (${Q1.casa}%). The bank has ${n0(Q1.branches)} branches, ~4,400 EEB banking units and ~6,400 banking outlets in 35 states and union territories, 31.8 mn customers and ${n0(Q1.employees)} employees. 62% of advances (excluding PTC and IBPC) and 43.5% of deposits now come from outside the east.` },
    { callout: '**So what:** Bandhan earns its living two ways. The micro-loan book earns the highest yields in the bank but loses heavily in bad times (provisions were 8.4% of year-end advances in FY22 and ~3% in FY25-FY26, almost all of it micro-loans). The secured books earn much less and lose little. The strategy since 2024 is to shrink the first to ~33% of the book; that makes earnings steadier but lower, and the bank still has to prove it can earn a decent return on the secured books against much larger banks.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a fast start, a merger, and two credit cycles',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(([d, e]) => [d, e]), source: `Company presentations (Q4FY23-Q1FY27), press reports on the CEO change and the CGFMU audit (Deccan Herald 10-Oct-2024, Business Standard 1-Nov-2024, Business Today 10-Jan-2024), Screener.in` } },
    { p: `**The credit guarantee (CGFMU) episode.** ${C.cgfmu.summary} The guarantee flattered FY23-FY25: claims cut net loan losses, and their receipts ran through other income (₹536 cr in FY25). It also showed the risk in relying on a government scheme: payment was delayed for nine months while NCGTC audited the claims.` },
    { p: '**Equity history.** The IPO in March 2018 raised ₹3,662 cr of fresh capital (Screener cash flow); the Gruh Finance merger in October 2019 was a share swap that took equity capital from ₹1,193 cr to ₹1,610 cr. There has been no equity raise since, and none is needed: CET1 is 17.5%. The share count is 161.1 cr.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Micro-finance: a boom-bust cycle every few years, now with tighter rules',
  blocks: [
    { p: 'Micro-finance lends small sums, without collateral, to women in low-income households, usually through groups that guarantee each other. It works when borrowers are not over-indebted and fails when lenders compete by lending to the same borrowers. FY25-FY26 was such a failure: borrowers with four or more lenders defaulted, the industry tightened lending to over-indebted borrowers, and lenders including Bandhan shrank their books. By Q1FY27 the bank says 96% of its micro-loan portfolio is with borrowers who owe at most two other lenders, and collections excluding NPAs are ~99%.' },
    { p: 'Banking: system credit growth outran deposit growth from November 2025 (Q4FY26 call), so banks compete harder for deposits. Bandhan, whose CASA ratio has fallen from 39% (Mar-23) to 29%, feels this more than most: its cost of funds was 6.4% in Q1FY27 and management says deposit competition has limited the margin gains it expected from the 2025-26 repo cuts.' },
    { callout: '**So what:** the micro-loan cycle has turned in Bandhan\'s favour, but deposit costs, not loan demand, are now the constraint on its margins.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Bandhan? Partly: the micro-loan recovery yes, the deposit market no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Bandhan?', 'Evidence'], wide: [2], rows: [
      ['Micro-loan stress fading', 'Yes', 'EEB stress pool ₹3,980 cr (Jun-26) vs ₹5,770 cr (Jun-25); EEB credit cost 3.3% in Q1FY27; collections ~99% ex-NPA.'],
      ['Strong credit demand', 'Yes, in secured books', 'Non-EEB book +27% YoY; wholesale +38%, retail +45% (Jun-26 vs Jun-25).'],
      ['Falling policy rates', 'Slowly', 'Cost of funds 6.4% in Q1FY27; management says term deposits reprice with a lag and competition limits the benefit.'],
      ['Mid-size bank re-rating (2025-26)', 'No', `Federal, City Union and Karur Vysya trade 32-52% above their own P/B medians; Bandhan ${X.pc(X.selfMove)} below its own (bank-set note).`],
    ], source: 'Q1FY27 presentation p9-26 and call; FEDERALBNK.bankset.js (P/B at the 30-Sep-2026 close)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

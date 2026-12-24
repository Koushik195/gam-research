// Groww report, part 3: the revenue engines (broking; MTF, float and credit; AMC, Fisdom and other). As of 30-Sep-2026.
const X = require('./GROWW.ctx');
const { n0, n1, SQ, Q1, P, RB, YRS } = X;
const g = (a, z) => `${a >= z ? '+' : '−'}${n0(Math.abs((a / z - 1) * 100))}%`;
const path3 = k => [RB.fy26[k], ...RB[k]];
const grow = k => RB[k].map((v, i) => g(v, i ? RB[k][i - 1] : RB.fy26[k]));

const broking = {
  id: 'broking', nav: 'Broking', kicker: 'Engine 1: broking', title: `Broking: ${n0(RB.q1fy27.broking / RB.q1fy27.revenue * 100)}% of revenue; options set the pace`,
  blocks: [
    { p: `Broking (equity derivatives, stocks and commodity derivatives) was ~₹${n0(RB.fy26.broking)} cr in FY26, ${n0(RB.fy26.broking / RB.fy26.revenue * 100)}% of revenue, and ₹${n0(RB.q1fy27.broking)} cr in Q1FY27 (+${n0((Q1.brokingCr / SQ[0].broking - 1) * 100)}% YoY): ${n0(Q1.ordersMn)} mn orders at ~₹${n1(Q1.revPerOrder)}. The company does not report broking in rupees; we derive it from its income-mix percentages × total income (see gaps). Growth came from share gains, not the market: Groww's share of retail options premium turnover rose from ${P.fnoShareQ1Prev}% to ${P.fnoShareQ1}% in a year. The CFO said Q1 was helped by war-driven volatility, and MOSL noted July options premium turnover fell. We assume ~₹1,100-1,200 cr a quarter for Q2-Q4: FY27E ₹${n0(RB.broking[0])} cr, then +16% and +14% (MOSL expects orders to grow over 20% a year).` },
    { pair: [
      { type: 'stacked', title: 'Broking income by quarter', unit: '₹ crore (approx.)', x: SQ.map(q => q.q), series: [{ name: 'Equity derivatives', values: SQ.map(q => Math.round(q.eqDeriv)), fmt: 'num' }, { name: 'Stocks', values: SQ.map(q => Math.round(q.stocks)), fmt: 'num' }, { name: 'Commodities', values: SQ.map(q => Math.round(q.commodity)), fmt: 'num' }], labels: 'none', source: 'Shareholders\' letters (mix %) × total income; GAM calculation' },
      { type: 'column', title: 'Share of retail turnover', unit: 'Groww share (%), Q1FY26 vs Q1FY27', x: ['Options premium', 'Stocks'], series: [{ name: 'Q1FY26', values: [P.fnoShareQ1Prev, P.stocksShareQ1Prev], fmt: 'n1' }, { name: 'Q1FY27', values: [P.fnoShareQ1, P.stocksShareQ1], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 shareholders\' letter' },
    ] },
    { exhibit: { type: 'table', title: 'Our broking build', head: ['', 'FY26', 'Q1FY27', ...YRS], rows: [
      ['Broking (₹ cr)', n0(RB.fy26.broking), n0(RB.q1fy27.broking), ...RB.broking.map(n0)],
      ['growth', '', `+${n0((Q1.brokingCr / SQ[0].broking - 1) * 100)}% YoY`, ...grow('broking')],
      ['share of revenue', `${n0(RB.fy26.broking / RB.fy26.revenue * 100)}%`, `${n0(RB.q1fy27.broking / RB.q1fy27.revenue * 100)}%`, ...X.brokShare.map(v => `${n0(v)}%`)],
    ], source: 'Company; GAM estimates' } },
    { callout: `**What would change it.** Each 10% on broking is ~₹${n0(RB.broking[1] / 10)} cr of FY28E revenue, or ~₹${n1(RB.broking[1] / 10 * 0.74 / X.sh)} of EPS at a full drop-through after tax. A SEBI measure like Oct-2024's would hit this line first; the bear case cuts revenue growth by 10 points a year.` },
  ],
};

const books = {
  id: 'books', nav: 'MTF, float and credit', kicker: 'Engine 2: interest', title: 'MTF, float and credit: interest was a fifth of revenue in FY26 and grows faster than broking',
  blocks: [
    { p: `Three interest lines made ₹${n0(RB.fy26.mtf + RB.fy26.float + RB.fy26.credit)} cr in FY26 (${n0((RB.fy26.mtf + RB.fy26.float + RB.fy26.credit) / RB.fy26.revenue * 100)}% of revenue). **MTF**: clients borrow to buy shares, which stay pledged; Groww charges a fixed ${P.mtfYield}%. The book grew from ₹${n0(P.mtfBookMar25Cr)} cr (Mar-2025) to ₹${n0(P.mtfBookMar26Cr)} cr (Mar-2026) and ₹${n0(P.mtfBookQ1Cr)} cr (Jun-2026), still only ${P.mtfShareQ1}% of the industry; the CFO expects ₹${P.mtfAddPerQtrCr} cr a quarter of additions. **Float**: interest on client money placed with exchanges (₹${n0(RB.fy26.float)} cr in FY26). **Credit**: Groww Creditserv's personal loans (₹${n0(P.unsecuredMar26Cr)} cr, unsecured) and loans against securities (₹${n0(P.lasMar26Cr)} cr at Mar-2026, ${P.lasShareOfBook}% of the credit book at Jun-2026 and ${P.lasShareOfDisb}% of disbursals): the book grew ${P.creditBookGrowthQoQ}% in Q1. Funding is mostly own equity today (borrowings ₹${n0(P.borrowingsMar26Cr)} cr at Mar-2026).` },
    { exhibit: { type: 'table', title: 'Our interest build (₹ crore)', head: ['', 'FY26', 'Q1FY27', ...YRS], rows: [
      ['MTF interest', ...[RB.fy26.mtf, RB.q1fy27.mtf, ...RB.mtf].map(n0)], ['growth', '', '', ...grow('mtf')],
      ['Float', ...[RB.fy26.float, RB.q1fy27.float, ...RB.float].map(n0)],
      ['Credit (PL + LAS)', ...[RB.fy26.credit, RB.q1fy27.credit, ...RB.credit].map(n0)],
      { hl: true, cells: ['**Interest, total**', ...[0, 1, 2, 3, 4].map(i => `**${n0(['mtf', 'float', 'credit'].reduce((s, k) => s + (i === 0 ? RB.fy26[k] : i === 1 ? RB.q1fy27[k] : RB[k][i - 2]), 0))}**`)] },
      ['MTF + credit share of revenue', '', '', ...X.lendShare.map(v => `${n0(v)}%`)],
    ], source: 'AR FY26 note 19; Q1FY27 letter; GAM estimates. MTF: average book ~₹4,400 cr in FY27E, ~₹7,000 cr and ~₹9,600 cr after, at ~15%' } },
    { pair: [
      { type: 'column', title: 'MTF book at period end', unit: '₹ crore', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'MTF book', values: [P.mtfBookMar25Cr, P.mtfBookQ1PrevCr, P.mtfBookMar26Cr, P.mtfBookQ1Cr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 letter' },
      { type: 'stacked', title: 'Interest lines by quarter', unit: '₹ crore (approx.)', x: SQ.map(q => q.q), series: [{ name: 'MTF', values: SQ.map(q => Math.round(q.mtf)), fmt: 'num' }, { name: 'Float', values: SQ.map(q => Math.round(q.float)), fmt: 'num' }, { name: 'Loans', values: SQ.map(q => Math.round(q.plLas)), fmt: 'num' }], labels: 'none', source: 'Shareholders\' letters (mix %) × total income' },
    ] },
    { callout: `**The risk.** A sharp market fall forces margin calls and shrinks the MTF book; unsecured personal loans carry ordinary consumer-credit risk (impairment ₹${n0(X.FY26.impairment)} cr in FY26). Our model keeps the books in working capital and finance cost low (₹{{F.interest.0|n0}} / ₹{{F.interest.1|n0}} / ₹{{F.interest.2|n0}} cr); if Groww funds growth with borrowings, finance cost will rise and the spread narrow.` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'AMC, Fisdom, other', kicker: 'Engine 3: new businesses', title: 'The AMC and Fisdom: under 2% of revenue and loss-making; the street values them inside group P/E',
  blocks: [
    { p: `**Groww Mutual Fund** (the former Indiabulls AMC, bought in 2023) manages ₹${n0(P.amcAumQ1Cr)} cr (Jun-2026), up from ₹${n0(P.amcAumQ1PrevCr)} cr a year earlier; it lost ₹${n1(P.amcLossQ1Cr)} cr in Q1FY27 (₹${n1(P.amcLossQ4Cr)} cr in Q4) and management says it needs 5-6x its AUM to break even. **State Street** agreed to invest up to ₹${n0(P.ssgaCr)} cr (new shares and a purchase from Groww) for ~${P.ssgaStake}% of the AMC (AR note 38). **Fisdom** (wealth and broking for bank customers, bought Oct-2025 for ₹${n0(P.fisdomCostCr)} cr, of which ₹${n0(P.fisdomGoodwillCr)} cr goodwill) lost ₹${n1(P.fisdomLossQ1Cr)} cr in Q1 and is expected to be profitable in FY28. Together they were under 2% of Q1FY27 revenue (CFO). Other operating revenue (incl. these) was ~₹${n0(RB.fy26.other)} cr in FY26; we forecast ₹${RB.other.map(n0).join(' / ')} cr.` },
    { callout: `**How we treat them in the valuation.** No broker whose note we found values the AMC, the credit book or Fisdom separately; all are inside consolidated EPS (and their losses reduce it). We do the same. State Street's price implies ~₹${n0(P.ssgaCr / P.ssgaStake * 100)} cr for the whole AMC if all ₹${n0(P.ssgaCr)} cr buys ${P.ssgaStake}% (our arithmetic; part is new money, so the pre-money value is lower): about ₹${n1(P.ssgaCr / P.ssgaStake * 100 / X.sh)} a share, under 2% of our target. It does not change the rating.` },
  ],
};

module.exports = { broking, books, newbiz };

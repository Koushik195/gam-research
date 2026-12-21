// RVNL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./RVNL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, pc1, price, OWN, OWNW, MULT, ALT, altTp, epsSep, rating, ratingAt, buyBelow, sellAbove, b, medTp, medTpFresh, Q1, FY26, sepNow, DCFALT, trailPe, subsets, sector5, peerPeMed, peerPeMin, peerPeMax, mcap, netOther, D } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance;
const eps1pp = y => F.sales[y] * 0.01 * tx / F.shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const eps100 = 100 * tx / F.shares; // Rs100 cr of pre-tax income in EPS
const stake51 = (D.ownership.categoriesPct.promoter - 51) / 100 * mcap;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a sound public company whose easy profit is going, at a price that still assumes it stays',
  blocks: [
    { callout: `**What you are buying:** the Ministry of Railways' own project company: ₹${n0(Q1.orderBook)} cr of orders, no debt of its own, a customer that always pays in the end, fewer than 1,000 employees, a dividend set by government rule, and no loss year in our data (FY15-26). Also: an EBITDA margin of ${n1(A.ebitdaMargin[b])}%, a return on equity of ${n1(A.roe[b])}%, EPS down ${Math.round((1 - A.eps[b] / A.eps[b - 2]) * 100)}% in two years, a nominated order book that is not being refilled, a growing book of fixed-price bids on which the margin is unproven, and ${Math.round((A.otherIncome[b] - A.interest[b]) / A.pbt[b] * 100)}% of profit from interest and joint ventures.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, and ${n1(price / F.bvps[0])}x Mar-27E book value. Other railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing earnings, with higher margins. The stock has fallen 68% from its July 2024 peak and is still priced as the business it was in FY24. Our target of {{dcf.tp|inr}} is ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Bid work earns less than we assume, or more contracts turn loss-making', 'Medium', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%), or ₹${n0(Math.round(eps1ppSep * peMult / 5) * 5)} a share at ${peMult}x. Our bear case gives {{scen.bear.tp|inr}}`],
      ['New orders fall short of the ₹20,000-25,000 cr aim', 'Medium-High', `₹${n0(Q1.orderInflow)} cr in Q1FY27; the book fell by ₹${n0(FY26.orderBook.total - Q1.orderBook)} cr in the quarter. Revenue growth beyond FY28 depends on it`],
      ['The Ministry of Railways or BSNL pays late again', 'Medium', `Cash fell by ₹${n0(A.cash[b - 1] - A.cash[b])} cr in FY26; each ₹100 cr of lost interest income is ~₹${n1(eps100)} of EPS`],
      ['BharatNet (₹13,236 cr) or Vande Bharat runs over cost or time', 'Medium', 'Both are new kinds of work for RVNL; BharatNet payment terms were still under discussion in August 2026 and Vande Bharat is ten months late on design'],
      ['The government sells more shares', 'Medium', `It holds 72.84%; selling down to 51% would be about ₹${n0(Math.round(stake51 / 100) * 100)} cr of stock (our arithmetic). The 2023 sale was at an 11% discount`],
      ['Krishnapatnam interest is settled on the joint venture\'s terms', 'Low-Medium', `₹${n0(B.krclInterest)} cr of the ₹${n0(B.krclReceivable)} cr receivable is disputed interest; a write-down would be a one-time charge of up to ₹${n1(B.krclInterest * tx / F.shares)} a share after tax`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin above 5% for several quarters with the bid share rising', 'Low-Medium', 'Quarterly margin (Q2FY27 due by mid-November 2026); management aims for 5-7% in three years. Our bull case gives {{scen.bull.tp|inr}}'],
      ['The Ministry returns to nominating work at scale, or large fee-based mandates from other PSUs', 'Low-Medium', 'The nominated share of the order book; mandates like NMDC\'s (about ₹6,500 cr at a 7% fee)'],
      ['Overseas contracts at the 15-20% margins management describes', 'Low', 'Order announcements from Africa, Central Asia and the Gulf; subsidiaries\' profit'],
      ['Cash rebuilds as receivables are collected', 'Medium', `Receivables against ₹${n0(B.tradeReceivables)} cr (Mar-2026); other income less finance costs against our ₹${n0(netOther[0])} cr for FY27E`],
      ['The market keeps paying the multiples of 2024-25', 'Possible', `It pays ${n1(sepNow)}x our Sep-28E EPS today. On the post-2023 window alone the target would be ₹${n0(altTp.post)}; we explain in the valuation chapter why we do not use it`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's numbers. The street's median target is ₹${n0(medTp)}; the two set or confirmed in 2026 average ₹${n0(medTpFresh)}. Both brokers behind them say Sell.`,
      `**The target is one reading of an unstable history, and we say so.** RVNL's forward P/E has two regimes (about 5x, then 40-140x); the rule's median falls between them. Sampling alone moves the target from ₹${n0(altTp.weekly)} to ₹${n0(altTp.gridHi)}; the post-2023 window gives ₹${n0(altTp.post)} and the pre-2023 window ₹${n0(altTp.pre)}. We underwrite the rule's ${peMult}x because it is what comparable railway PSUs trade on (${n1(peerPeMed)}x), and because every method that does not lean on RVNL's own 2024-25 multiples, including the EV/EBITDA and DCF cross-checks and PL Capital's method on our numbers, gives a value below the share price.`,
      `**Biggest swing factors:** margin (1pp = ~₹${n1(eps1ppSep)} of EPS), income on cash (₹100 cr = ~₹${n1(eps100)} of EPS) and the multiple (one turn = ₹${n0(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Bid work, share of revenue', v: '31% in FY26', d: '14% in FY25; about 47% by FY29E on our build' },
      { k: 'EBITDA margin, FY24 / FY26', v: `${n1(A.ebitdaMargin[b - 2])}% / ${n1(A.ebitdaMargin[b])}%`, d: `Q1FY27 ${n1(X.qq('Q1FY27').opm)}%; we model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}` },
      { k: 'EPS, FY24 / FY26 / FY29E', v: `₹${A.eps[b - 2].toFixed(2)} / ₹${A.eps[b].toFixed(2)} / ₹{{F.eps.2|n2}}`, d: 'FY29E still below FY23' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `railway PSUs: ${n1(peerPeMed)}x trailing` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Nomination', 'The Ministry of Railways assigns a project to RVNL without a tender and pays its cost plus a management fee.'],
      ['Competitive bidding', 'A client invites tenders and the lowest qualified bidder wins at a fixed price; the bidder bears cost overruns.'],
      ['PMC', 'Project-management consultancy: managing a project for another organisation for a fee (for example for NMDC).'],
      ['PSU / Navratna', 'Public-sector undertaking: a government-controlled company. Navratna is a status that gives its board more freedom to invest.'],
      ['IRFC', 'Indian Railway Finance Corporation, the railways\' financing company. RVNL borrowed from it for the Ministry\'s projects; the Ministry repays the loan and the interest.'],
      ['SPV / joint venture', 'A separate company set up for one project, here mostly port railway lines, in which RVNL holds a stake. RVNL counts its share of their profit, not their revenue.'],
      ['Order book / order inflow', 'Value of orders not yet executed; value of new orders won in a period.'],
      ['L1 / LOA', 'Lowest bidder in a tender; letter of award, issued before the contract is signed.'],
      ['Onerous contract', 'A contract expected to cost more than it will earn; the expected loss is provided for at once.'],
      ['Mobilisation advance', 'Money paid to a contractor at the start of a project, recovered from later bills.'],
      ['Unbilled revenue', 'Work done and counted as revenue but not yet billed to the client.'],
      ['BharatNet', 'The government programme to lay optical fibre to villages; RVNL is building the Uttar Pradesh network for BSNL.'],
      ['Kavach', 'Indian Railways\' automatic train-protection (anti-collision) system.'],
      ['OFS', 'Offer for sale: a shareholder (here the government) sells existing shares through the stock exchange.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to RVNL\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value less net cash and investments) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '+44%: the last year of fast growth.',
  'cfo@FY22': '+₹4,793 cr: clients\' advances received; spent in FY23.',
  'pat@FY24': 'Peak: EPS ₹7.44; the stock re-rated in this year.',
  'sales@FY25': '−9%: the first fall in our data.',
  'ebitdaMargin@FY26': '3.8%: bid work 31% of revenue; about ₹100 cr of costs management calls one-off.',
  'pat@FY26': '−32%: lower margin and less interest on cash.',
  'cfo@FY26': '−₹1,889 cr: about ₹3,400 cr due from the Ministry in March was paid in April.',
  'opm@Q1FY26': '1.4%: the low point.',
  'otherIncome@Q4FY26': '₹89 cr against ₹236 cr a year earlier.',
  'sales@Q1FY27': '+10.6% on a weak base.',
  'sales@FY27E': 'GAM: +10.5% (management: about 15%).',
  'ebitdaMargin@FY27E': 'GAM: 4.5% (Q1FY27 4.3%).',
  'otherIncome@FY27E': 'GAM: lower, as IRFC interest falls and cash is lower.',
};

module.exports = { risks, glossary, statementNotes };

// IRCON report, part 3: order book, the nomination-to-bid shift and the parent's margin, concessions (subsidiaries, joint ventures,
// SPV debt and guarantees), moat.
const X = require('./IRCON.ctx');
const { C, D, A, F, AS, n0, n1, rup, b, Q1, FY26, BL, YRS, SA, SQ, QL, saMargin, saEbitda, subsEbitda, shares } = X;
const OB = FY26.orderBook, B = FY26.balance, J = C.jvs, SUB = FY26.subsidiaries, SAL = FY26.standalone, G = Q1.guidance;
const OBH = SA.filter(a => a.orderBookEnd), QOB = SQ.filter(q => q.orderBookEnd);
const tx = 1 - AS.taxRate[1] / 100, eps1pp = BL.FY28E.contract * 0.01 * tx / shares;
const needInflow = Math.round(F.sales[1] * BL.FY28E.contract / F.sales[1] / 100) * 100;

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `Order book: ₹43,758 cr in FY22, ₹${n0(Q1.orderBook)} cr in June 2026; inflow has not kept up with execution`,
  blocks: [
    { p: `Ircon's order book was ₹${n0(OB.total)} cr at March 2026 and ₹${n0(Q1.orderBook)} cr at June 2026: ${n1(Q1.orderBook / SAL.revenue)} years of FY26 standalone revenue. It peaked at ₹43,758 cr in FY22, when large nominated railway projects were still being added, and fell for three years as they were executed. At June 2026 it was ₹${n0(Q1.bookByMode.nomination)} cr of nominated work and ₹${n0(Q1.bookByMode.bid)} cr won in bids (${Q1.bookByMode.bidPct}%); by sector ₹${n0(Q1.bookBySector.rail)} cr railways, ₹${n0(Q1.bookBySector.road)} cr roads and ₹${n0(Q1.bookBySector.other)} cr other; ₹${n0(Q1.bookByGeography.international)} cr is abroad.` },
    { pair: [
      { type: 'column', title: 'Order book at year end: down from ₹43,758 cr (FY22)', unit: "₹ '000 crore", x: [...OBH.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...OBH.map(a => Math.round(a.orderBookEnd / 100) / 10), Math.round(Q1.orderBook / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'Ircon (FY25, FY26, Jun-26); PL Capital (FY20-24)' },
      { type: 'column', title: 'Order inflow: one large year (FY22), then much less', unit: '₹ crore; includes scope and cost revisions on cost-plus projects', x: OBH.map(a => a.fy), series: [{ name: 'Inflow', values: OBH.map(a => a.inflow), fmt: 'num' }], labels: 'all', source: 'PL Capital (13-Aug-2026); management counts about ₹5,000 cr of new orders in FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by how it was won and by sector (₹ crore)', head: ['', 'Mar-2026', 'Jun-2026', 'Comment'], wide: [3], rows: [
      ['Nominated (cost-plus, Ministry of Railways)', n0(OB.nomination), n0(Q1.bookByMode.nomination), 'Grows only through scope and cost revisions; no new nominations since Oct-2021'],
      ['Won in bids', n0(OB.bid), n0(Q1.bookByMode.bid), `Win rate by value ${OB.winRate.FY24}% (FY24), ${OB.winRate.FY25}% (FY25), ${OB.winRate.FY26}% (FY26): ${OB.bidsSubmitted} bids worth about ₹${n0(OB.bidsValue)} cr in FY26`],
      ['Railways', n0(OB.rail), n0(Q1.bookBySector.rail), 'Lines, doubling, electrification, tunnels, signalling'],
      ['Roads', n0(OB.road), n0(Q1.bookBySector.road), 'EPC for the subsidiaries\' hybrid-annuity roads and others'],
      ['Other', n0(OB.other), n0(Q1.bookBySector.other), 'Buildings, metros, power, overseas works'],
      { hl: true, cells: ['**Total**', `**${n0(OB.total)}**`, `**${n0(Q1.orderBook)}**`, `${OB.domesticPct}% domestic at Mar-26`] },
    ], source: 'Ircon AR FY26; Q1FY27 presentation (12-Aug-2026); Q4FY26 call (25-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly order book: ₹26,000 cr (Jun-24) to ₹23,366 cr (Jun-26)', unit: '₹ crore at quarter end (rounded from PL Capital\'s chart except Q4FY25, Q4FY26, Q1FY27)', x: QOB.map(q => q.q), series: [{ name: 'Order book', values: QOB.map(q => q.orderBookEnd), fmt: 'num' }], labels: 'all', source: 'PL Capital; Ircon' },
      { type: 'column', title: 'Quarterly revenue: Q4 is always the largest', unit: 'Consolidated revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { callout: `**New orders are the number to watch.** Management counted about ₹${n0(OB.newOrders)} cr of new orders in FY26; PL Capital's ₹13,116 cr is the change in the book plus revenue, which also includes scope and cost revisions on cost-plus projects. Our contract revenue of ₹${n0(BL.FY27E.contract)} / ${n0(BL.FY28E.contract)} / ${n0(BL.FY29E.contract)} cr for FY27-29E needs roughly ₹${n0(needInflow)} cr of executable orders a year just to hold the book. At a 6-10% win rate that means bidding for about ₹1 lakh crore a year, twice FY26's ₹${n0(OB.bidsValue)} cr.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Nomination to bidding', kicker: 'The margin question', title: 'From nomination to bidding: the parent\'s margin fell from 9.2% to 4.2% in six years',
  blocks: [
    { p: `This is the centre of the investment case. On nominated, cost-plus work for the Ministry, Ircon earned a fee over cost and carried little price risk. In open tenders the lowest bidder wins, and Ircon, which sub-contracts most of the building, keeps what is left. The parent's core EBITDA margin (before other income) was ${SA[0].saOpm}% in FY20, ${SA.find(a => a.fy === 'FY24').saOpm}% in FY24, ${SA.find(a => a.fy === 'FY25').saOpm}% in FY25 and ${SA.find(a => a.fy === 'FY26').saOpm}% in FY26; Q1FY27 was ${Q1.standalone.margin}% (${Q1.standalone.marginPrev}% a year earlier). Management guides ${rup(G.standaloneCoreMargin)} and said on 25-May-2026 that "some of the bids are going much below the estimate". Ircon does not disclose margin by type of work.` },
    { pair: [
      { type: 'column', title: 'Standalone revenue and core EBITDA', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Revenue', values: SA.map(a => a.saRev), fmt: 'num' }, { name: 'Core EBITDA', values: SA.map(a => a.saEbitda), fmt: 'num' }], labels: 'none', source: 'Ircon (FY25-26); PL Capital (FY20-24)' },
      { type: 'column', title: 'Quarterly consolidated EBITDA margin: 5-11%', unit: 'Consolidated EBITDA margin (%, Screener; nets the joint-venture share in recent quarters)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'How we build group EBITDA (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Contract revenue', n0(BL.FY25.contract), n0(BL.FY26.contract), ...YRS.map(y => n0(BL[y].contract))],
      ['Parent core EBITDA margin', `${SA.find(a => a.fy === 'FY25').saOpm}%`, `${SA.find(a => a.fy === 'FY26').saOpm}%`, ...saMargin.map(m => `${n1(m)}%`)],
      ['Parent core EBITDA', n0(SA.find(a => a.fy === 'FY25').saEbitda), n0(SAL.coreEbitda), ...saEbitda.map(n0)],
      ['Subsidiaries after eliminations (toll, annuity, solar)', n0(SA.find(a => a.fy === 'FY25').subsEbitda), n0(SA.find(a => a.fy === 'FY26').subsEbitda), ...subsEbitda.map(n0)],
      { hl: true, cells: ['**Group EBITDA (Screener basis)**', `**${n0(A.ebitda[b - 1])}**`, `**${n0(A.ebitda[b])}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
    ], source: 'Ircon AR FY26 and presentations; GAM Research. FY25-26 parts are standalone core EBITDA and group EBITDA before the joint-venture share less it; they do not add exactly to Screener\'s figure' } },
    { callout: `**Why it matters so much:** one percentage point of margin on FY28E contract revenue is about ₹${n1(eps1pp)} of EPS, ${Math.round(eps1pp / F.eps[1] * 100)}% of our estimate. We assume ${saMargin.map(n1).join(' / ')}% for the parent, inside management's 4.0-4.5% and in line with PL Capital (4.3% and 4.6%). Our bear case takes it towards 3.5%; Q1FY27's 5.3% is our bull case's starting point.` },
  ],
};

const concessions = {
  id: 'concessions', nav: 'Concessions & SPV debt', kicker: 'Subsidiaries and joint ventures', title: `Concessions: ₹${n0(B.borrowings)} cr of project debt, six of eleven subsidiaries in loss, and the one profitable toll road has ended`,
  blocks: [
    { p: `Ircon has put its balance sheet behind concessions (borrowings ₹${n0(A.borrowings[b - 5])} cr at Mar-21, ₹${n0(A.borrowings[b])} cr at Mar-26): seven hybrid-annuity roads, two toll roads and a 500 MW solar plant, all in subsidiaries, plus stakes in coal-carrying railway lines. The subsidiaries had ₹${n0(SUB.sumEquity)} cr of equity and together lost ₹${n0(-SUB.sumPbt)} cr before tax in FY26. The parent has guaranteed their loans (corporate guarantees ₹${n0(B.corporateGuarantee)} cr, ₹${n0(B.guaranteedLoansDrawn)} cr drawn, against ₹${n0(B.guaranteedLoansDrawnPrev)} cr a year earlier) and plans to put in ${rup(B.furtherSpvEquityMgmt)} more. Management says about ₹${n0(B.investedInSpvsMgmt)} cr has gone into SPVs so far.` },
    { exhibit: { type: 'table', title: 'Subsidiaries, FY26 (₹ crore)', head: SUB.cols, rows: SUB.rows.map(r => [rup(r[0]), n1(r[1]), n1(r[2]), n0(r[3])]), source: rup(SUB.src) + '. Turnover includes construction revenue booked by the hybrid-annuity companies' } },
    { exhibit: { type: 'table', title: 'Joint ventures at 31-Mar-2026 (₹ crore, equity method)', head: J.cols, wide: [0], rows: [
      ...J.rows.map(r => [rup(r[0]), n1(r[1]), n1(r[2])]),
      { hl: true, cells: ['**Total**', `**${n0(J.total)}**`, `**${n1(J.shareOfProfit)}** (without Ircon-Soma: ${n1(J.exSoma)})`] },
    ], source: 'Ircon AR FY26 (consolidated notes, Form AOC-1 Part B)' } },
    { callout: `**How we value them.** PL Capital adds the subsidiaries and joint ventures at book (₹${n0(D.street.plEstimates.sotp.subsAndJvs)} cr, about ₹30 a share) to a multiple of the parent's core profit. We do not: their profit, their losses and their interest cost are already in the consolidated EPS we apply the multiple to, and book value is generous for assets that do not yet earn their cost of debt. **Two accounting points:** ${rup(J.restatement)}` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: credentials get Ircon onto bid lists; they do not earn it a better margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage', head: ['Source', 'Evidence'], wide: [1], rows: D.moat.rows.map(r => r.map(rup)), source: 'Ircon AR FY26; Q4FY26 call; Q1FY27 presentation; GAM Research' } },
    { callout: `**Verdict:** ${rup(D.moat.verdict)} We rate the competitive position RED on direction: the protected part of the book shrinks each year and the bid part earns less.` },
  ],
};

module.exports = { orders, segments, concessions, moat };

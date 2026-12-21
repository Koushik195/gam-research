// IRB report, part B-4: construction and O&M, moat scorecard, earnings quality, capital allocation.
const X = require('./IRB.ctx');
const { C, D, SG, A, F, N, b, n0, n1, n2, price, mcap, SH, cashPbt26 } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, P = C.portfolio, B = C.balance26, G = C.guidance, SA = SG.annual, SQ = SG.quarterly, GV = C.governance;
const mg = (e, r) => n1(e / r * 100), cl = k => GV.claims.find(c => c.topic.startsWith(k));
const consF = F.seg.cons;

const construction = {
  id: 'construction', nav: 'Construction and O&M', kicker: 'Segment', title: `Construction and O&M: revenue down ${n0((1 - SA[3].consRev / SA[2].consRev) * 100)}% in FY26 and margin halved, as building gives way to maintenance`,
  blocks: [
    { p: `IRB began as a road builder and still does all the building, toll collection and maintenance for the group through its own subsidiaries. For years this was the largest segment. In FY25 it had revenue of ₹${n0(SA[2].consRev)} cr and EBITDA of ₹${n0(SA[2].consEbitda)} cr (${mg(SA[2].consEbitda, SA[2].consRev)}%). In FY26 revenue was ₹${n0(SA[3].consRev)} cr and EBITDA ₹${n0(SA[3].consEbitda)} cr (${mg(SA[3].consEbitda, SA[3].consRev)}%). In Q1FY27 the margin was ${mg(q1.seg.construction[1], q1.seg.construction[0])}%.` },
    { pair: [
      { type: 'column', title: 'Construction and O&M revenue is shrinking', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue', values: [SA[2].consRev, SA[3].consRev, ...consF.revenue].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report, note 39; GAM estimates' },
      { type: 'column', title: 'The order book is almost all maintenance', unit: '₹ crore, 30 June 2026', x: ['O&M', 'Construction (EPC)'], series: [{ name: 'Order book', values: [q1.orderBookOm, q1.orderBookEpc], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation, p.23' },
    ] },
    { bullets: [
      `**Why it fell.** The large building jobs for the Private InvIT (Ganga Expressway among them) are finished: every road in both trusts is now operating. The roads the group now buys through TOT are already built. What remains is operation and maintenance: steady, long, and thinner in margin than construction was.`,
      `**The order book flatters.** ₹${n0(q1.orderBook)} cr sounds like twelve years of work, but ₹${n0(q1.orderBookOm)} cr of it is O&M to be done over the life of each concession. Management says only ₹4,000-4,300 cr is executable over the next two years, and that segment revenue should "comfortably cross" ₹3,000 cr in FY27.`,
      '**The customer is a related party.** Almost all of this revenue comes from the two trusts, at fixed prices set when each road was bid for or transferred. That gives visibility. It also means the margin is partly a matter of how the group divides profit between IRB and the trusts, in which GIC, Cintra and public unit holders have an interest.',
      `**Our forecast:** revenue of ₹${n0(consF.revenue[0])} cr in FY27E (−9%), ₹${n0(consF.revenue[1])} cr in FY28E and ₹${n0(consF.revenue[2])} cr in FY29E, at a 15% EBITDA margin, close to the ${mg(q1.seg.construction[1], q1.seg.construction[0])}% of Q1FY27 and well below FY25. A large new BOT or expressway win would change this; we assume none.`,
    ] },
    { callout: `**Our view:** this is now a service business attached to the roads, earning about ₹${n0(consF.adjEbitda[1])} cr of EBITDA a year. Brokers value it at about 15 times earnings; in our cross-check that is worth ₹${n0(N.now.by.cons.gross)} cr, or ₹${n1(N.now.by.cons.gross / SH)} a share.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, partners and a record of winning bids; not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Scale and operating record', `${n0(P.laneKm.total)} lane-km, about ${P.tollShareIndiaPct}% of national toll collection, twice the next private platform. Tolling since the 1990s gives it traffic data to price bids with`, 'GREEN'],
      ['Partners with deep pockets', 'GIC and Cintra hold the other 49% of the Private InvIT and are both large shareholders of IRB. The trust paid ₹9,270 cr up front for one TOT bundle in FY26', 'GREEN'],
      ['Integrated building and O&M', 'IRB builds and maintains in-house; the trusts do not depend on outside contractors. EBITDA margins of 90% on toll roads', 'GREEN'],
      ['Capital recycling', 'Public InvIT gives a ready buyer for mature roads: about ₹8,400 cr of roads moved in late 2025', 'GREEN'],
      ['Pricing power', 'None. Toll rates follow a government formula; roads are won in auctions against funds with low return targets', 'RED'],
      ['Concession life', `Mumbai-Pune ends April 2030. Average residual life across the group is about ${P.residualLifeYears} years, but the roads IRB owns outright are the short and the encumbered ones`, 'RED'],
      ['Return on equity', `${n1(A.roe[b])}% in FY26 on reported profit, which includes ₹${n0(f26.fvGain)} cr of fair-value gains. Management's own "cash return on equity" is about 8%, with a target of 14%`, 'AMBER'],
      ['Regulatory exposure', 'One counterparty (NHAI and state authorities) sets tolls, awards roads, decides claims and can build competing roads, as at Ahmedabad-Vadodara', 'AMBER'],
    ], source: 'Q1FY27 investor presentation; FY26 annual report; GAM Research' } },
    { p: '**IRB\'s advantage is in winning and running roads, not in earning unusual returns from them.** A TOT auction hands most of the surplus to the government. What IRB keeps is the skill of forecasting traffic better than rivals, running roads cheaply, and the fee income from doing so for its partners. Those are real, but they earn a contractor\'s and manager\'s return on top of an infrastructure owner\'s return, not a monopoly rent.' },
    { callout: '**Verdict: a moderate moat.** It supports valuing the trust stakes near the valuer\'s figure and the service business at a mid-teens multiple. It does not support a premium to the value of the assets.' },
  ],
};

const rc = cl('Receivable'), au = cl('Audit');
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: ₹${n0(f26.fvGain)} cr of FY26 revenue was a valuation gain, and ₹${n0(B.receivableFromTrust)} cr of assets rests on claims`,
  blocks: [
    { p: `The accounts are audited jointly by ${C.profile.auditors.replace(' (joint statutory auditors for FY26)', '')}. ${au.wording} The accounting follows Indian standards. The difficulty is that the standards now let a large part of IRB's profit come from estimates.` },
    { exhibit: { type: 'table', title: 'FY26 profit, reported and without the valuation gain (₹ crore)', head: ['', 'Reported', 'Without the gain', 'Why'], wide: [3], rows: [
      ['Revenue', n0(f26.revenue), n0(f26.revenue - f26.fvGain), `Fair-value gain of ₹${n0(f26.fvGain)} cr removed: ₹${n0(f26.fvGainTrust)} cr on the Private InvIT units, ₹${n0(f26.fvGainOthers)} cr on related assets`],
      ['Profit before tax and exceptional items', n0(f26.pbtBeforeExc), n0(cashPbt26), 'Same adjustment'],
      ['Tax', n0(-f26.tax), n0(-f26.currentTax), `Reported tax is mostly deferred (₹${n0(f26.deferredTax)} cr), much of it on the gain. Current tax, the part payable now, was ₹${n0(f26.currentTax)} cr`],
      { hl: true, cells: ['**Profit after tax, before the exceptional charge**', `**${n0(f26.pat - f26.exceptional)}**`, `**${n0(cashPbt26 - f26.currentTax)}**`, `₹${n2((f26.pat - f26.exceptional) / SH)} a share reported; about ₹${n2((cashPbt26 - f26.currentTax) / SH)} on a cash-tax basis without the gain`] },
    ], source: 'FY26 annual report, statement of profit and loss and notes 24 and 34; GAM Research arithmetic. The right-hand column is a rough guide, not an audited measure' } },
    { bullets: [
      `**The gain will recur, but it is an estimate.** As long as traffic grows and the trust repays debt, the valuer will mark the units up each year; management says a mature road gains 6-8% a year. We forecast ₹${n0(F.seg.invit.revenue[0])} cr of InvIT segment revenue in FY27E against ₹${n0(SA[3].invitRev)} cr in FY26 (Q1FY27 alone was ₹${n0(q1.seg.invit[0])} cr). It can also reverse: a higher discount rate, a traffic shortfall or a road sold below its carrying value would produce a loss in the same line.`,
      `**The receivable from the trust.** ${rc.wording} If half were not collected, book value would fall by about ₹${n1(B.receivableFromTrust / 2 / SH)} a share before any tax effect. It was ₹${n0(B.receivableFromTrust25)} cr a year earlier, so little was collected in FY26.`,
      `**FY25 profit is not comparable with anything.** Net profit of ₹${n0(f25.pat)} cr included the one-off ₹${n0(f25.exceptional)} cr gain when the trust stake was first moved to fair value. Before that item, FY25 EPS was ₹${n2(f25.epsBeforeExc)} against ₹${n2(f26.epsBeforeExc)} in FY26.`,
      `**Hedging gains go straight to reserves.** Other comprehensive income added ₹${n0(f26.oci)} cr to equity in FY26, mostly gains on the currency hedges of the dollar notes (₹${n0(f26.ociHedge)} cr). These do not pass through profit and will unwind as the notes are repaid.`,
      `**Interest is partly non-cash too.** Finance costs include interest accrued on the premium deferred by NHAI (balance ₹${n0(B.interestOnDeferredPremium)} cr), which is paid only as the Ahmedabad-Vadodara road generates surplus.`,
      '**Data note.** Screener.in shows IRB\'s tax rate and dividend payout one column late, and rounds FY26 EPS to ₹0.70. We re-aligned the two rows and set FY26 EPS to net profit ÷ 1,207.8 crore shares, the count after the April 2026 bonus.',
    ] },
    { callout: `**Verdict: the accounts are properly prepared but hard to read.** We give the Accounting flag an amber. Nothing we read suggests misstatement. The issue is that earnings per share, the number most investors look at, is now a blend of cash earnings and valuation changes. That is the main reason we value IRB on book value and check it against the assets.` },
  ],
};

const allocation = {
  id: 'allocation', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: recycle roads through the trusts, repay debt, pay a fifth of profit as dividend',
  blocks: [
    { exhibit: { type: 'table', title: 'What management says it will do', head: ['Aim', 'Stated target', 'Where it stands', 'Our read'], wide: [3], rows: [
      ['Grow the asset base', `₹${n0(P.assetTargetCr)} cr against ₹${n0(P.assetBaseCr)} cr now, through TOT bids by the Private InvIT`, 'TOT-17 and TOT-18 won in FY26; none since', 'Depends on auction outcomes; growth for its own sake would hurt returns'],
      ['Recycle capital', 'Move mature roads from the Private to the Public InvIT; five more worth ₹30,000-35,000 cr in two to three years', 'About ₹8,400 cr moved in late 2025; ₹4,605 cr agreed and pending', 'The best evidence for the trust\'s NAV; watch the prices'],
      ['Cut debt', 'Net debt to equity from 0.6 times to nil by FY30', `${n2(q1.netDebtToEquity)} times at June 2026 (₹${n0(q1.netDebt)} cr)`, 'On simple division, about ₹2,700 cr a year; distributions and Mumbai-Pune cash must fund it before 2030'],
      ['Raise cash returns', '"Cash return on equity" from 8% to 14% or more; profit growth of 25% a year', `Distributions to IRB ₹${n0(q1.distTotalIrb)} cr in Q1FY27 against ₹${n1(SQ[0].distIrb)} cr a year earlier`, 'Direction is right; the base is small'],
      ['Dividends', 'More than 20% of profit', `₹${n0(f26.dividendCr)} cr paid in FY26 (${n0(f26.dividendCr / f26.pat * 100)}% of profit); interim of ₹${n2(q1.dps)} a share for Q1FY27`, `Yield about ${n1(F.dps[0] / price * 100)}% on our FY27E dividend. Paid out of profit that is partly unrealised`],
    ], source: 'Q1FY27 investor presentation p.7; Q4FY26 and Q1FY27 earnings calls; FY26 annual report' } },
    { bullets: [
      '**Equity has been raised once at scale, in 2021,** when Cintra and GIC put in ₹5,347 cr at close to book value. The bonus issue of April 2026 changed the share count, not the capital.',
      '**Simplification is under way.** The board approved on 26 August 2026 the merger of nine wholly owned subsidiaries into the parent, subject to approvals. That should make the standalone accounts and cash movements easier to follow.',
      '**What we would like to see:** distributions from the Private InvIT published against its NAV each quarter, and a plan for the cash from Mumbai-Pune before 2030.',
    ] },
    { callout: '**Our view:** the plan is coherent and the partners are credible. The record on debt is slow so far (net debt down ₹600 cr in FY26 and ₹400 cr in Q1FY27). The model has shifted risk and reward from IRB\'s own balance sheet to the trusts, and the listed company\'s return now depends on what the trusts choose to pay out.' },
  ],
};
module.exports = { construction, moat, quality, allocation };

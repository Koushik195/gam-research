// IRB report, part B-2: the story in charts, what the company does, history.
const X = require('./IRB.ctx');
const { C, D, SG, A, F, V, SC, N, n0, n1, n2, fx, price, mcap, SH, b, sPb, HPB, byFy, nowFwd, pbMult, medTp, bvSep28, cashPbt26 } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, P = C.portfolio, T = C.tolls, B = C.balance26, S26 = C.segments26, NB = N.now.by;
const r2 = v => Math.round(v * 100) / 100, SA = SG.annual, y = k => SA.map(a => a[k]);
const segE = { bot: SA[3].botEbitda, invit: SA[3].invitEbitda, cons: SA[3].consEbitda };

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Toll on the two roads IRB owns outright grows every year', unit: 'Gross toll collected (₹ crore)', x: T.years, series: [{ name: 'Mumbai-Pune', values: T.mumbaiPune.map(Math.round), fmt: 'num' }, { name: 'Ahmedabad-Vadodara', values: T.ahmedabadVadodara.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation, p.42' },
      { type: 'column', title: 'Across IRB and its two trusts, toll rose 26% in Q1FY27', unit: 'Gross toll, ₹ crore, June quarter', x: ['IRB wholly owned', 'Private InvIT', 'Public InvIT', 'Group'], series: [{ name: 'Q1FY26', values: [q1.tollWosQ1fy26, q1.tollPrivateQ1fy26, q1.tollPublicQ1fy26, q1.tollTotalQ1fy26].map(Math.round), fmt: 'num' }, { name: 'Q1FY27', values: [q1.tollWos, q1.tollPrivate, q1.tollPublic, q1.tollTotal].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation, p.3. Growth includes new roads (TOT-17, TOT-18, Ganga Expressway) and roads moved between the trusts' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where FY26 operating profit came from', unit: 'Segment EBITDA, ₹ crore, FY26', x: ['Toll, wholly owned roads', 'InvITs & related assets', 'Construction and O&M'], series: [{ name: '₹ crore', values: [segE.bot, segE.invit, segE.cons].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'InvITs & related assets', source: 'FY26 annual report, note 39 (segment result plus depreciation)' },
      { type: 'hbar', title: `Take out the paper gains and FY26 profit before tax was ₹${n0(cashPbt26)} cr, not ₹${n0(f26.pbtBeforeExc)} cr`, unit: '₹ crore, FY26', x: ['Profit before tax and exceptional item', 'Unrealised fair-value gain inside it', 'Profit before tax without the gain'], series: [{ name: '₹ crore', values: [f26.pbtBeforeExc, -f26.fvGain, cashPbt26].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'Profit before tax without the gain', source: 'FY26 annual report, statement of profit and loss and note 25; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash from the trusts is rising fast, from a small base', unit: 'Distributions received by IRB (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'From both trusts', values: [45.4, 135, 136], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.8; Q4FY26 and Q1FY27 earnings calls' },
      { type: 'column', title: 'Net debt is falling slowly', unit: 'Net debt, company definition (₹ crore)', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [SA[2].netDebt, SA[3].netDebt, q1.netDebt], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation, p.12 and FY26 annual report (rounded to ₹100 cr). Excludes ₹5,579 cr of premium and interest owed to NHAI' },
    ] },
    { pair: [
      { type: 'line', title: `What the market has paid for a rupee of IRB's book: ${n2(HPB.med)}x on median, ${n2(nowFwd)}x now`, unit: 'Share price ÷ next March\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: pbMult, text: `Our multiple ${n2(pbMult)}x` }], source: 'Screener.in weekly closes (every fifth), 1-Apr-2021 to 30-Sep-2026; book value actual to FY26, GAM estimates after' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM bear', 'Share price', 'Adjusted book (cross-check)', 'GAM base (target)', 'GAM bull', 'Street median target'], series: [{ name: '₹/share', values: [SC.bear.tp, price, r2(N.now.navPs), V.tp, SC.bull.tp, medTp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base (target)', source: 'GAM Research; three broker targets dated 30 and 31-Jul-2026 (press and report summaries)' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'What IRB does: it owns two toll roads, half of a large private road trust, and the contract to maintain all of them',
  blocks: [
    { p: `IRB Infrastructure Developers is India's largest private toll-road group. Counting everything it owns or manages, it has ${n0(P.laneKm.total)} lane-km of highway in ${P.states} states, an asset base of about ₹${n0(P.assetBaseCr)} cr and, on the company's figures, about ${P.tollShareIndiaPct}% of all toll collected on India's highways. But the listed company does not own most of that. It is best understood as three things in one share.` },
    { exhibit: { type: 'table', title: 'The three parts of IRB', head: ['Part', 'What it is', 'FY26 revenue (₹ cr)', 'FY26 EBITDA (₹ cr)', 'How it earns'], wide: [1, 4], rows: [
      ['**1. Wholly owned roads**', `Mumbai-Pune (a TOT concession to April 2030) and Ahmedabad-Vadodara (a BOT concession to March 2043), plus two hybrid-annuity roads being built. ${n0(P.laneKm.parent)} lane-km`, n0(S26.revenue.bot), n0(segE.bot), 'Toll paid by road users, raised every 1 April by 3% plus 40% of wholesale inflation'],
      ['**2. Stakes in two trusts**', `51% of IRB Infrastructure Trust (the "Private InvIT", 14 roads, ${n0(P.laneKm.privateInvit)} lane-km; GIC and Cintra hold the rest) and about 17% of the listed IRB InvIT Fund (the "Public InvIT", 10 roads, ${n0(P.laneKm.publicInvit)} lane-km)`, n0(S26.revenue.invit), n0(segE.invit), `Mostly a yearly rise in the estimated value of the units (₹${n0(f26.fvGain)} cr in FY26, not cash), plus distributions booked as income (₹${n0(f26.invitDividendInterest)} cr)`],
      ['**3. Construction and O&M**', 'IRB builds, tolls and maintains every road in the group under fixed-price contracts. Order book ₹44,100 cr at June 2026, 96% of it operation and maintenance (O&M)', n0(S26.revenue.construction), n0(segE.cons), 'Contract revenue, mostly from the two trusts (related parties)'],
    ], source: 'FY26 annual report, note 39; Q1FY27 investor presentation pp.15-23. EBITDA = segment result plus depreciation' } },
    { h: 'The machine management describes' },
    { p: `Management calls its plan **B.E.S.T.: bid, execute, stabilise, transfer.** The Private InvIT bids for a road (today mostly TOT bundles, where it pays the government a lump sum for the right to toll an existing highway for 20 years or more). IRB runs it. After three or four years of steady traffic, the Private InvIT sells the road to the Public InvIT, whose investors accept a lower return (a 12-12.5% yearly return against the 15-16% the Private InvIT bids at, on the company's figures). The cash released pays for the next bid. In November and December 2025 this was done at scale for the first time: four roads worth about ₹9,600 cr moved to the Public InvIT, and the Private InvIT bought TOT-17 and TOT-18 for ₹12,357 cr of upfront fees. Two more roads (₹4,605 cr) are in the process of moving.` },
    { p: `**What IRB itself gets from this:** O&M contracts on every road wherever it sits, 51% of the Private InvIT's distributions (₹102 cr in Q1FY27 against ₹27 cr a year earlier), about 17% of the Public InvIT's (₹35 cr), and a higher value for its trust units each time a road is sold above its carrying value. New roads are now bid for by the Private InvIT, not by IRB itself, so IRB funds only its 51% share of any new equity the trust needs.` },
    { exhibit: { type: 'table', title: 'The roads IRB owns outright', head: ['Road', 'Type', 'State', 'Lane-km', 'Status', 'Concession ends', 'FY26 gross toll (₹ cr)'], rows: [
      ...P.whollyOwned.map((r, i) => [`**${r[0]}**`, r[1], r[2], n0(r[3]), r[4], r[5], i === 0 ? n0(T.mumbaiPune[3]) : i === 1 ? n0(T.ahmedabadVadodara[3]) : '–']),
    ], source: 'Q1FY27 investor presentation, pp.22 and 42. Hybrid-annuity roads earn fixed payments from NHAI, not toll, and will be offered to the Public InvIT when built' } },
    { callout: `**The date that matters most: April 2030.** Mumbai-Pune brought in ₹${n0(T.mumbaiPune[3])} cr of the ₹${n0(T.mumbaiPune[3] + T.ahmedabadVadodara[3])} cr of toll on IRB's own roads in FY26, about two-thirds. Its concession ends in April 2030, three and a half years from now. Unless IRB wins the next concession, that income stops. The other road, Ahmedabad-Vadodara, owes NHAI ₹${n0(B.avConcessionFeeTotal)} cr of premium over its life, and its debt is rated IND BBB against IND AA for Mumbai-Pune. After 2030, IRB is mainly its stake in the Private InvIT and an O&M contractor.` },
    { p: `**Other assets are small.** IRB also owns Sindhudurg airport in Maharashtra, some land and a little wind power. Together they had revenue of ₹${n0(S26.revenue.unallocated)} cr in FY26. We give them no separate value.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a family road builder to a three-way partnership with Ferrovial and GIC',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [`**${w}**`, fx(t)]), source: 'Q1FY27 investor presentation pp.36-37; FY26 annual report' } },
    { h: 'Corporate actions and what they did to the numbers' },
    { bullets: [
      `**December 2021: new shares to Cintra and GIC.** IRB raised ₹5,347 cr by issuing shares to Cintra (part of Spain's Ferrovial) and to Bricklayers Investment (an affiliate of Singapore's GIC). The share count rose by 72% and the Mhaiskar family's holding fell from ${D.ownership.trend.promoterMar21}% to ${D.ownership.trend.promoterMar22}%. Today Cintra holds ${D.ownership.named[1][1]}% and Bricklayers ${D.ownership.named[2][1]}%. The money cut debt; book value per share was little changed because the shares were issued close to book.`,
      '**2023 split and April 2026 bonus.** Each ₹10 share became ten ₹1 shares, and on 2 April 2026 one bonus share was issued for each share held. There are now 1,207.8 crore shares. Every per-share figure in this report, including past prices, is adjusted for both. A share quoted at ₹48 in early 2025 is ₹24 in today\'s terms.',
      `**December 2024: the accounts changed shape.** Until then IRB's 51% of the Private InvIT was "equity-accounted": one line showing IRB's share of the trust's profit or loss (a loss of ₹${n0(-f25.jvLoss)} cr in the first nine months of FY25). From the December 2024 quarter IRB carries the units at their estimated fair value and takes the change in value through revenue each quarter. The switch produced a one-off gain of ₹${n0(f25.exceptional)} cr after deferred tax in FY25 (₹${n1(f25.exceptional / SH)} a share). That is why FY25 net profit was ₹${n0(f25.pat)} cr and FY26's was ₹${n0(f26.pat)} cr: nothing in the business fell.`,
      '**Roads sold to the trusts.** Each time IRB or the Private InvIT sells a road, revenue, debt and toll rights leave one set of accounts and appear in another. This makes year-on-year comparison of IRB\'s consolidated revenue and debt unreliable; group toll collection is the cleaner measure of how the roads are doing.',
    ] },
    { callout: '**So what:** three numbers that investors usually rely on (revenue, EBITDA and EPS) changed meaning in December 2024. We therefore value the stock on book value, which now holds the trust stakes at fair value, and we show profit both with and without the unrealised gains.' },
  ],
};
module.exports = { narrative, business, history };

// KFin Technologies (KFINTECH) report, part 3: the three businesses (domestic MF, issuer, international incl. Ascent) and how we forecast them.
const X = require('./KFINTECH.ctx');
const { C, AS, n0, n1, n2, Q1, FY26, SQ, SA, YRS } = X;
const P = C.profile, RB = AS.revenueBuild, G = C.guidance;
const gr = (a, b) => Math.round((b / a - 1) * 1000) / 10;

const mf = {
  id: 'mf', nav: 'Mutual-fund registry', kicker: 'Segment 1', title: `Domestic mutual funds: AUM +${P.mfAaumGrowthQ1}%, revenue +${Q1.dmfGrowth}%; the yield is the forecast`,
  blocks: [
    { p: `Domestic MF revenue = average AUM serviced × fee yield. AAUM rose from ₹21.2 lakh crore (FY25) to ₹25.3 lakh crore (FY26) and ₹27.3 lakh crore in Q1FY27; the yield fell from ${P.mfYieldBps.FY25} bps to ${P.mfYieldBps.FY26} bps and ${P.mfYieldBps.Q1FY27} bps (our arithmetic; MOSL shows 3.5 / 3.3 / 3.2 bps for Q1FY26 / Q4FY26 / Q1FY27). Two forces push it down: telescopic slabs (each AMC pays less on each extra rupee of AUM) and renegotiation at renewal. In Q1FY27 the yield fell ~2% QoQ; management attributed ~30% of that to money moving from debt to liquid funds and the rest to a provision for one large AMC contract due for renewal this year, and said a ~3% annual decline is a conservative assumption (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Domestic MF revenue by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.dmf), fmt: 'num' }], labels: 'all', source: 'Quarterly decks (Q2FY26 by difference)' },
      { type: 'column', title: 'Our forecast: AAUM +13-14%, yield −3% a year', unit: 'Domestic MF revenue (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a.dmf), ...RB.dmf.revenue].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'FY27E', source: 'Decks; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Domestic MF forecast drivers', head: ['', 'FY25', 'FY26', ...YRS], rows: [
      ['Average AAUM serviced (₹ lakh crore)', '21.2', '25.3', ...RB.dmf.aaumBn.map(v => n1(v / 1000))],
      ['AAUM growth', '–', `+${gr(21178.5, 25323)}%`, ...RB.dmf.aaumBn.map((v, i) => `+${gr(i ? RB.dmf.aaumBn[i - 1] : 25323, v)}%`)],
      ['Fee yield (bps)', n2(P.mfYieldBps.FY25), n2(P.mfYieldBps.FY26), ...RB.dmf.yieldBps.map(n2)],
      ['Revenue (₹ crore)', n0(SA[1].dmf), n0(SA[2].dmf), ...RB.dmf.revenue.map(n0)],
    ], source: 'Company decks; GAM estimates. FY27E yield is the Q1FY27 run-rate less ~1%; AAUM growth tracks the industry plus a small share gain' } },
  ],
};

const issuer = {
  id: 'issuer', nav: 'Issuer solutions', kicker: 'Segment 2', title: `Issuer solutions: ${n0(P.issuerClients)} companies; IPO and corporate-action fees make it lumpy`,
  blocks: [
    { p: `Issuer revenue was ₹${n0(FY26.issuer)} cr in FY26 (+${gr(C.fy25.issuer, FY26.issuer)}%) and ₹${n1(Q1.issuer)} cr in Q1FY27 (+${Q1.issuerGrowth}%). Folio fees are steady; IPO, corporate-action and AGM fees follow the market. KFin handled ${P.ipoIssueShareQ1}% of Q1FY27 IPO issue size (${P.ipoIssueShareFY26}% in FY26) and added ${P.issuerClientsAddedQ1} clients. Management said corporate actions (~30% of issuer revenue) would stay tepid in Q2 as some large IT companies skipped dividends, and named PhonePe, Zepto, Jio, Manipal Health and Razorpay in the IPO pipeline (Q1FY27 call). Segment result was ₹${n1(FY26.segResult.issuer)} cr (${Math.round(FY26.segResult.issuer / FY26.segRevenue.issuer * 100)}% of segment revenue).` },
    { pair: [
      { type: 'column', title: 'Issuer revenue by quarter: Q2-Q3 were the busy quarters', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.issuer), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
      { type: 'column', title: 'Our forecast: +9%, then +14% a year', unit: 'Issuer revenue (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a.issuer), ...RB.issuer.revenue].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'FY27E', source: 'Decks; GAM estimates' },
    ] },
  ],
};

const intl = {
  id: 'intl', nav: 'International & Ascent', kicker: 'Segment 3', title: `International and other: +${Q1.intlGrowth}% in Q1FY27 with Ascent, +${Q1.intlExAscentGrowth}% without; margin is the question`,
  blocks: [
    { p: `This line holds Ascent, the South-East Asia registry (${P.seaClients} clients), alternatives, NPS, wealth platforms and global business services. Revenue was ₹${n0(FY26.intl)} cr in FY26 (+${gr(C.fy25.intl, FY26.intl)}%, Ascent from mid-October) and ₹${n1(Q1.intl)} cr in Q1FY27. Ascent's revenue was US$${Q1.ascentRevUsdMn} mn in Q1FY27 (US$${Q1.ascentRevUsdMnQ1FY26} mn a year earlier, before KFin owned it) and its EBITDA margin ~${Q1.ascentEbitdaMargin}%. Without Ascent the group margin was ${Q1.marginExAscent}% in Q1FY27; with it, ${Q1.ebitdaMargin}%. The segment result fell from ₹${n1(C.fy25.segResult.intl)} cr in FY25 to ₹${n1(FY26.segResult.intl)} cr in FY26 although revenue rose 72%.` },
    { p: `**Guidance.** ${G[2].what} (${G[2].src}). ${G[6].what} (${G[6].src}). We model international and other revenue of ₹${n0(RB.intl.revenue[0])} / ${n0(RB.intl.revenue[1])} / ${n0(RB.intl.revenue[2])} cr (FY27-29E: +${gr(FY26.intl, RB.intl.revenue[0])}% with a full year of Ascent, then +25% and +22%), and a group EBITDA margin that recovers only to ${AS.ebitdaMargin[2]}% by FY29E, below the 40% management targets for the end of FY27.` },
    { pair: [
      { type: 'column', title: 'International & other revenue by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.intl), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
      { type: 'column', title: 'Our forecast', unit: 'International & other revenue (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a.intl), ...RB.intl.revenue].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'FY27E', source: 'Decks; GAM estimates' },
    ] },
  ],
};

module.exports = { mf, issuer, intl };

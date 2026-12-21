// SOBHA report, part B-5: ownership, governance, forecasts, street view.
const X = require('./SOBHA.ctx');
const { C, D, AS, ASJ, A, F, V, N, n0, n1, n2, fx, chg, price, SH, b, mcap, ST, medTp, avgTp, nBuy, nHold, nSell, BK, shortDate, bvSep28, HPB, MULT, EMK, MOS } = X;
const O = D.ownership, GV = C.governance, PAY = GV.pay, P = C.profile, f26 = C.fy26, q1 = C.q1fy27, RI = C.rights, NB = N.now.by, claim = t => GV.claims.find(c => c.topic.startsWith(t));
const BOB = BK('BOB'), HD = BK('HDFC'), first = s => s.replace(/ \(.*/, '');

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Sobha', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n2(p)}%`, 'Promoter (holding at 31 March 2026)']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoterPct)}%**`, `30 June 2026. No shares pledged. ${n2(O.trend.promoterMar24)}% before the rights issue, to which the family subscribed ₹${n0(RI.promoterSubscription.total)} cr`] },
    ['Mutual funds', `${n2(O.mutualFundsPct)}%`, `${O.mutualFundSchemes} schemes. All domestic institutions: ${n2(O.diiPct)}% (${n2(O.trend.diiMar25)}% at March 2025, ${n2(O.trend.diiMar24)}% at March 2024)`], ['Foreign institutions', `${n2(O.fiiPct)}%`, `${n2(O.trend.fiiMar25)}% at March 2025, ${n2(O.trend.fiiMar24)}% at March 2024`], ['Public and others', `${n2(O.publicPct)}%`, `${n0(O.shareholders)} shareholders in all`],
  ], source: 'Shareholding pattern for 30-Jun-2026 (company website); promoter names from the FY26 annual report; history from Screener.in. The names of public holders above 1% were not in the document we could read' } },
  { p: `**The founder's family owns just over half, and Indian mutual funds a quarter.** ${O.named[0][0]} is the largest holder with ${n2(O.named[0][1])}%. The shares in other hands are worth about ₹${n0(Math.round((100 - O.promoterPct) * mcap / 100 / 100) * 100)} cr. Over two years foreign funds have halved their holding (${n2(O.trend.fiiMar24)}% to ${n2(O.fiiPct)}%) and domestic institutions have taken up what they sold (${n2(O.trend.diiMar24)}% to ${n2(O.diiPct)}%). With ${O.mutualFundSchemes} mutual-fund schemes holding ${n2(O.mutualFundsPct)}%, a change of mind among a few fund managers would move the price.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: family-owned, professionally run, with an attachment of land under the money-laundering law still in appeal',
  blocks: [
    { p: `${first(P.chairman)}, a promoter, is non-executive chairman and takes no pay. The business is run by ${first(P.md)}, managing director, who joined Sobha in 2009 and is not a family member. Four of the seven directors are independent. The founder, ${P.founder}, is not on the board.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter alignment', `${n2(O.promoterPct)}% holding, none pledged. The family put ₹${n0(RI.promoterSubscription.total)} cr of its own money into the 2024 rights issue`, 'GREEN'],
      ['Capital allocation', `A rights issue, open to every shareholder on the same terms, at ₹${n0(RI.price)} in 2024; ₹${n0(RI.use[0][2])} cr of it repaid debt. The shares are now ₹${n0(price)}, ${n0((1 - price / RI.price) * 100)}% below the issue price. Buybacks in 2016 and 2017 at ₹330 and ₹425. Dividend ₹${f26.dps} a share for FY26, ${n0(f26.dividendTotal / f26.pat * 100)}% of profit. Return on equity has been below 8% since FY21`, 'AMBER'],
      ['Board', `Seven directors, four independent. Chairman and managing director are different people; the chairman is a promoter and is not paid`, 'GREEN'],
      ['Pay', `The managing director was paid ₹${n2(PAY.mdFy26Cr)} cr in FY26, ${n0(PAY.mdTimesMedian)} times the median employee (₹${n2(PAY.medianLakh)} lakh) and ${n0(PAY.mdIncreasePct)}% more than in FY25. That is ${n1(PAY.mdFy26Cr / f26.pat * 100)}% of net profit`, 'AMBER'],
      ['Money-laundering authority (open)', fx(claim('Money-laundering').wording), 'AMBER'],
      ['Income-tax search (open)', fx(claim('Income-tax').wording), 'AMBER'],
      ['Contract dispute (open)', fx(claim('Contract').wording), 'AMBER'],
      ['Home buyer\'s complaint', fx(claim('Criminal').wording), 'AMBER'],
      ['Land dealings', fx(GV.landAdvancesNote), 'AMBER'],
      ['Audit', `${P.auditor}. Opinion not modified; emphasis of matter on the income-tax search`, 'GREEN'],
      ['Disclosure', 'Quarterly presentations give a project cash-flow table, the launch list by city, land by region and a cash-flow statement: among the better disclosures for a developer. Weak spots: no value or location for the 1,749 acres outside the plan, and "EBITDA" that includes other income', 'GREEN'],
    ], source: 'FY26 annual report (board report, governance report, audit report, notes 38 and 44; pp.366-367 for the legal matters); shareholding pattern, June 2026; company presentations' } },
    { callout: '**Verdict: AMBER.** Ownership and management are separated more cleanly than at most family developers, the family backed the rights issue with its own money, and disclosure is good. Against that, four legal and tax matters are open, and the largest (land valued at ₹202 cr provisionally attached under the money-laundering law, on allegations the company denies) concerns the way land is bought through intermediaries, which is central to the business. On what we have read none of these is a reason to avoid the stock; together they are a reason not to score governance GREEN.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1, pc = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), cr = a => a.map(v => '₹' + n0(v) + ' cr').join(' / ');
const est = [['Emkay (21-Sep)', EMK], ['Motilal Oswal (21-Jul)', MOS], ['BOB Capital (22-Jul)', BOB], ['HDFC Securities (6-Jul)', HD]];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: net profit of ₹${n0(F.pat[0])} cr, ₹${n0(F.pat[1])} cr and ₹${n0(F.pat[2])} cr for FY27-29E; below the street because we give half credit for the margin promise`,
  blocks: [
    { p: 'Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because they show what the reported numbers will look like, and because the profit kept each year builds the book value we apply the multiple to.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Real-estate revenue (handovers)**', pc(blk('re').growth), fx(blk('re')._why)], ['**Margin on it, before corporate costs**', blk('re').marginPct.map(g => g + '%').join(' / '), fx(blk('re')._marginWhy)], ['**Contracts and manufacturing revenue**', pc(blk('cm').growth), fx(blk('cm')._why)], ['**Margin on it**', blk('cm').marginPct.map(g => g + '%').join(' / '), fx(blk('cm')._marginWhy)],
      ['**Corporate costs**', cr(AS.unallocated), fx(ASJ._unallocWhy)], ['**Other income**', cr(AS.otherIncome), fx(ASJ._otherIncomeWhy)], ['**Interest**', cr(AS.interest), fx(ASJ._interestWhy)], ['**Tax rate**', AS.taxRate.map(t => t + '%').join(' / '), fx(ASJ._taxWhy)],
      ['**Capital spending**', cr(AS.capex), fx(ASJ._capexWhy)], ['**Dividend per share**', F.dps.map(v => '₹' + n1(v)).join(' / '), fx(ASJ._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in (consolidated); GAM estimates. Per-share figures on 10.67 crore shares (see Annotated financials)' } },
    { exhibit: { type: 'table', title: 'Ours against the broker estimates we could read (₹ crore)', head: ['', 'GAM', ...est.map(e => e[0])], rows: [
      ...[['Revenue', 'sales', 'revenue'], ['Operating profit', 'ebitda', 'ebitda'], ['Net profit', 'pat', 'pat'], ['EPS (₹)', 'eps', 'eps']].flatMap(([t, k, e]) => [0, 1].map(i => [`${t}, FY${27 + i}E`, k === 'eps' ? n1(F[k][i]) : n0(F[k][i]), ...est.map(x => (k === 'eps' ? n1 : n0)(x[1].estimates[e][i]))])),
    ], source: `Broker notes as dated; GAM estimates. ${fx(D.street.consensusNote)}` } },
    { p: `**Where we stand: at the bottom of the range, next to BOB Capital and Motilal Oswal.** On revenue we are in the middle. On profit the brokers split into two camps. Emkay and HDFC Securities take management's margin at its word and forecast FY28E EPS of ₹${n0(EMK.estimates.eps[1])} and ₹${n0(HD.estimates.eps[1])}. Motilal Oswal and BOB Capital, both writing after the Q1FY27 results, forecast ₹${n1(MOS.estimates.eps[1])} and ₹${n1(BOB.estimates.eps[1])}; BOB cut its numbers by 23-34% after the quarter. We are at ₹${n1(F.eps[1])}. The consensus BOB quotes is ₹71.9, half as much again as ours. This is the largest disagreement in the report and it is about one number: the margin at which the backlog is handed over.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project cash, so we publish no cash-flow or net-debt forecast from it; the cash and debt figures in this report are the company\'s own. For the same reason we show no discounted cash flow of the whole company: the asset value in the Valuation chapter is a discounted cash flow built project by project.' },
  ],
};

const meth = s => (s.method && s.method !== 'n.d.' ? `${s.method}${s.multiple ? ': ' + s.multiple : ''}` : 'Not disclosed in what we read');
const stRows = ST.slice().sort((a, c) => c.tp - a.tp).map(s => [s.broker, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), fx(meth(s)), /^PDF read/.test(s.verified) ? 'Yes' : 'No']);
const eP = EMK.parts, mP = MOS.parts, cmp = [['Projects launched', eP.completedOngoing, mP.ongoing, NB.launched.v], ['Forthcoming and subsequent projects', eP.forthcoming + eP.subsequent, mP.upcoming, NB.forth.v + NB.sub.v], ['Other land', eP.land, mP.land, NB.land.v], ['Rented buildings, contracts and manufacturing', eP.rental + eP.cm, mP.cmAndCommercial, NB.rent.v + NB.cm.v], ['Net cash', eP.netCash, mP.netCash, NB.cash.v]];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: all ${ST.length} brokers we found say buy, median target ₹${n0(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)} We found ${ST.length} targets dated between 25 May and 21 September 2026: ${nBuy} Buy or Accumulate, ${nHold || 'no'} Hold, ${nSell || 'no'} Sell. The median is ₹${n0(medTp)} and the average ₹${n0(avgTp)}, against a share price of ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'Note read at source?'], wide: [5], rows: [...stRows, { hl: true, cells: ['**Median**', '', '', `**₹${n0(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, '', ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n0(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history and peers; NAV at no premium as cross-check', ''] }], source: 'Broker notes and press summaries as dated. "No" means the target and date come from a press report or an aggregator, not the note itself. Targets dated after 30-Sep-2026 are left out' } },
    { h: 'Why we are lower' },
    { exhibit: { type: 'table', title: 'Asset value by part: two brokers and us (₹ crore)', head: ['Part', 'Emkay (21-Sep)', 'Motilal Oswal (21-Jul)', 'GAM'], rows: [...cmp.map(r => [r[0], ...r.slice(1).map(n0)]), { hl: true, cells: ['**NAV**', `**${n0(eP.nav)}**`, `**${n0(mP.nav)}**`, `**${n0(N.now.nav)}**`] }, ['NAV per share (₹)', n0(eP.navPs), n0(mP.navPs), n0(N.now.navPs)], ['Premium added', '21% (8x "embedded" EBITDA)', 'None', 'None'], { hl: true, cells: ['**Target**', `**₹${n0(EMK.tp)}**`, `**₹${n0(MOS.tp)}**`, `**₹${n0(V.tp)}** (set on P/B, not on this table)`] }], source: 'Emkay and Motilal Oswal notes; GAM Research. Emkay gives no value to contracts and manufacturing; Motilal Oswal values it at 10 times FY27E EBITDA' } },
    { bullets: [
      `**Projects: we take off more for overheads, tax and time.** Management's figure for the cash still to come from launched and forthcoming projects is ₹${n0(C.projects.totalMarginal)} cr before overheads and tax. Our ₹${n0(NB.launched.v + NB.forth.v)} cr keeps ${n0((NB.launched.v + NB.forth.v) / C.projects.totalMarginal * 100)}% of it after overheads of ${N.BASE.ohSold}-${N.BASE.ohNew}%, tax at 25% and a ${N.BASE.r}% discount rate. Motilal Oswal uses 11.3%; at that rate our NAV would be ₹${n0(N.navOf({ r: 11.3 }).navPs)} a share.`,
      `**Future projects: Motilal Oswal counts twice what we do.** Its ₹${n0(mP.upcoming)} cr for upcoming projects exceeds management's own undiscounted figure for the forthcoming list (₹${n0(C.projects.forthcoming.marginal)} cr), so it must include projects beyond that list.`,
      `**The premium.** Emkay's target is 21% above its own NAV, on the argument that Sobha will keep adding projects. We add none: a NAV that already counts ${n1(C.projects.forthcoming.msf + C.projects.subsequent.msf)} million sq ft not yet launched and ${n0(C.projects.otherLandAcres)} acres of other land is paying for growth once.`,
      `**What the market has actually paid.** To reach the street median of ₹${n0(medTp)} on September 2028 book the market would have to pay ${n2(medTp / bvSep28)} times, against a median of ${n2(HPB.med)} times since April 2021 on today's capital base. On next-year book, its median was higher than that only in FY25 (${n2(X.byFy.find(y => y[0] === 'FY25')[1])} times); in FY27 so far it is ${n2(X.byFy.find(y => y[0] === 'FY27')[1])} times.`,
      '**Where the street may be right.** If the margin promise is kept, profit in FY28 will be far above our forecast and the market may again pay three times book. Brokers talk to the company and may know more about project-level margins than the filings show. And on the stock\'s unadjusted price-to-book history the rule gives a BUY (see Valuation). Read our sensitivity table before acting on our rating.',
    ] },
    { h: 'What the bulls and bears argue' },
    { bullets: [
      `**Bull (Emkay, 21-Sep-2026):** ${fx(EMK.thesis)}.`, `**Bull (HDFC Securities, 6-Jul-2026):** ${fx(HD.thesis)}.`, `**Bull, with caveats (Motilal Oswal, 21-Jul-2026):** ${fx(MOS.thesis)}.`, `**Cautious buyer (BOB Capital, 22-Jul-2026):** ${fx(BOB.thesis)}.`,
      `**The case against (ours):** nothing is wrong with the franchise or the balance sheet. But the return on equity was ${n1(A.roe[b])}% in FY26, the margin improvement has yet to appear in a reported quarter, supply in Bengaluru is rising, and at ₹${n0(price)} the market already pays ${n2(price / bvSep28)} times September 2028 book, close to what it has paid on median for forward book.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

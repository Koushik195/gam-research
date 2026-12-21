// Godrej Properties report, part B-5: ownership, governance, forecasts against the street, street view.
const X = require('./GODREJPROP.ctx');
const { C, D, AS, A, F, V, n0, n1, n2, pc1, fx, price, b, sh, ST, LIVE, medTp, medAll, BOB, MOSL, shortDate, bvSep28, NAV, NAV_MOSL, MULT, up, N, pbNowFwd, pbTrail, HPB_NEU } = X;
const O = D.ownership, MG = C.management, CL = C.claims, G = C.guidance, S = D.street, f26 = C.fy26, q1 = C.q1fy27, CA = C.corporateActions;
const seg = k => AS.segments.find(s => s.key === k), g3 = a => a.map(g => `${g > 0 ? '+' : ''}${n0(g)}%`).join(' / '), m3 = a => a.map(g => `${g}%`).join(' / '), c3 = a => a.map(v => `₹${n0(v)} cr`).join(' / ');
const Y = ['FY27E', 'FY28E', 'FY29E'], vs = (k, ek) => Y.map((y, i) => pc1((F[k][i] / BOB[ek][y] - 1) * 100)), run = s => s.growth.reduce((a, g) => [...a, a[a.length - 1] * (1 + g / 100)], [s.base]).slice(1);

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Godrej Properties', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.namedMar26.map(([n, p]) => [n, `${n2(p)}%`, 'At 31 March 2026']), { hl: true, cells: ['**Promoter and promoter group, June 2026**', `**${n2(O.jun26.promoters)}%**`, `${n2(O.jun25.promoters)}% a year earlier`] },
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `${n2(O.jun25.fii)}% a year earlier. Largest at March 2026: ${O.publicMar26.filter(([n]) => /Singapore|Gamnat|Norway/.test(n)).map(([n, p]) => `${n} ${n2(p)}%`).join(', ')}`],
    ['Domestic institutions', `${n2(O.jun26.dii)}%`, `Mutual funds ${n2(O.categoriesMar26.mutualFunds)}% at March 2026; Tata Mutual Fund ${n2(O.publicMar26.find(([n]) => /Tata/.test(n))[1])}%`],
    ['Public and others', `${n2(O.jun26.public)}%`, `Includes Godrej & Boyce, ${n2(O.publicMar26[0][1])}% at March 2026, no longer classed as a promoter. ${n0(O.jun26.holders)} shareholders`],
  ], source: 'Annual report FY26 (share-capital note; top public shareholders at 31-Mar-2026); BSE shareholding pattern for June 2026 via Screener.in' } },
  { p: `**The promoters have been buying.** In FY26 they bought 5.0% of the company in the market for ₹2,674 cr, 4.5% of it in the March quarter, taking the holding from 46.67% to ${n2(O.jun26.promoters)}%. The company says the average price was 21% above the share price at the end of March 2026. Owners spending that much of their own money above the market price is the strongest signal in this chapter.` },
  { p: `**The fall in December 2024 needs explaining.** The promoter holding was 58.47% in September 2024 and 46.50% in December 2024. The new shares sold to institutions that month account for about 4.5 points. The rest coincides with Godrej & Boyce and related family members no longer being counted as promoters after the Godrej family settlement of October 2024. That is our inference from two disclosures; we found no disclosure of a sale and do not describe it as one. We found no pledge of promoter shares in the sources we read, and did not check the exchange filing separately.` },
  { callout: '**So what:** control sits with the Godrej Industries group, which has just raised its stake with cash. Foreign funds have gone the other way, from 30.5% to 25.3% in a year. A stock held this way can stay cheap for some time while one large group of holders sells to another.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a respected group and an executive promoter in the chair, paid above the legal limit in FY26',
  blocks: [
    { p: `${MG.chair.split(' (')[0]} leads the company; he is a member of the promoter family. ${MG.ceo.split(';')[0]}, was re-appointed for three years from January 2026, and ${MG.cfo} is chief financial officer. The board had ${MG.boardSize} directors at 31 March 2026: the two executives and ${MG.nonExecutive} non-executive directors, of whom ${MG.independent} are independent. In his letter in the FY26 annual report Pirojsha Godrej says he is preparing to become chairperson of the Godrej Industries group later in 2026.` },
    { h: 'The chairperson\'s pay' },
    { p: `The FY26 accounts state that the remuneration of the executive chairperson exceeded the limit in section 197 of the Companies Act by ₹21.57 cr, "in view of the inadequate profits of the Company" as the Act computes them, and that shareholders' approval would be sought at the annual general meeting. The auditor drew attention to this in an emphasis-of-matter paragraph; the audit opinion is not qualified. The meeting was held on 4 August 2026; we have not seen the voting result. Pay to all key managers was ₹${n1(f26.kmpPay)} cr in FY26 (₹${n1(f26.kmpPayFy25)} cr in FY25).` },
    { p: '**How we read it.** Nothing here is hidden or unlawful: the Act allows higher pay if shareholders approve, and the company disclosed the excess and asked. But the reason is telling. By the Act\'s own measure, which leaves out gains such as those on buying out partners, the company\'s profit was too small to support the pay. That is the same point this report makes about earnings quality, made by the statute.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board', `${MG.boardSize} directors: ${MG.executive} executive, ${MG.nonExecutive} non-executive, ${MG.independent} independent. The chairperson is an executive and a promoter, so the board has no independent chair`, 'AMBER'],
      ['Audit', 'Unqualified opinion for FY26 from BSR & Co. LLP, with an emphasis of matter on managerial pay', 'GREEN'],
      ['Pay', 'Executive chairperson\'s FY26 remuneration ₹21.57 cr above the section 197 limit; approval sought from shareholders (annual report, note 61)', 'AMBER'],
      ['Promoters\' money', 'Bought 5.0% in the market in FY26 for ₹2,674 cr. No pledge found in the sources we read', 'GREEN'],
      ['Dealings with the wider Godrej family', 'The company develops Godrej & Boyce\'s land at Vikhroli for a fee. Godrej & Boyce stopped being a related party on 22 October 2024, so these dealings no longer appear in the related-party note. We could not find the size of the arrangement', 'AMBER'],
      ['Capital allocation', `Sold shares at about ₹2,595 in December 2024; the stock is at ₹${n0(price)}. Good for the company, costly for those who bought. Added twice the guided value of projects in FY26 while net debt doubled. First dividend in a decade: ₹${f26.dividendPerShare} a share`, 'AMBER'],
      ['Disclosure', 'Detailed presentations: project-by-project tables, an imputed profit statement, cash flow on a consistent format. But the headline "EBITDA" includes other income, and the Q1FY27 presentation does not split other income', 'AMBER'],
      ['Management time', 'The executive chairperson is to chair the whole group as well from later in 2026', 'AMBER'],
    ], source: 'Annual report FY26 (corporate governance report p.244; note 61; auditor\'s report; chairperson\'s letter; related-party note); Q4FY26 presentation (p.13)' } },
    { callout: '**Verdict: AMBER.** The group\'s reputation is good, the audit is clean and the owners are buying. Against that: no independent chair, pay above the statutory limit in a year when profit was mostly accounting gains, and a habit of presenting numbers in their most flattering form. None of this is a red flag by itself. Together they say: check the audited lines.' },
  ],
};

const dv = run(seg('dev')), sv = run(seg('svc'));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: net profit of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr in FY27-29E',
  blocks: [
    { p: `We forecast two revenue lines from the annual report's revenue note, put our own gross margin on homes, and show selling and other overheads as a separate cost. Our profit forecast feeds the target through book value: Sep-28E book of ₹${n0(bvSep28)} a share is March 2026 book plus two and a half years of retained profit.` },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Homes handed over: revenue**', `${c3(dv)} (${g3(seg('dev').growth)})`, fx(seg('dev')._why)], ['**Homes: gross margin after project interest**', m3(seg('dev').marginPct), fx(seg('dev')._marginWhy)],
      ['**Fees and hotel: revenue**', `${c3(sv)}`, fx(seg('svc')._why)], ['**Employee, selling and other overheads**', c3(AS.unallocated), fx(AS._unallocWhy)],
      ['**Other income**', c3(AS.otherIncome), fx(AS.oiBuild._why)], ['**Interest charged to profit**', c3(AS.interest), fx(AS._interestWhy)], ['**Tax rate**', m3(AS.taxRate), fx(AS._taxWhy)], ['**Dividend payout**', m3(AS.payout), fx(AS._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', ...Y], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][b]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[b])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[b]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[b]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity', `${n1(A.roe[b])}%`, ...F.roe.map(v => `${n1(v)}%`)],
    ], source: 'Screener.in (consolidated); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our numbers against BOB Capital, the one broker whose full estimates we could read', head: ['', ...Y.map(y => `GAM ${y}`), ...Y.map(y => `BOB ${y}`), 'GAM vs BOB'], rows: [
      ['Revenue (₹ cr)', ...F.sales.map(n0), ...Y.map(y => n0(BOB.revenue[y])), vs('sales', 'revenue').join(' / ')], ['Operating profit before other income (₹ cr)', ...F.ebitda.map(n0), ...Y.map(y => n0(BOB.ebitda[y])), vs('ebitda', 'ebitda').join(' / ')], ['Other income (₹ cr)', ...F.otherIncome.map(n0), ...Y.map(y => n0(BOB.otherIncome[y])), vs('otherIncome', 'otherIncome').join(' / ')],
      { hl: true, cells: ['**Net profit (₹ cr)**', ...F.pat.map(v => `**${n0(v)}**`), ...Y.map(y => n0(BOB.pat[y])), vs('pat', 'pat').join(' / ')] }, ['EPS (₹)', ...F.eps.map(n1), ...Y.map(y => n1(BOB.eps[y])), vs('eps', 'eps').join(' / ')], ['Book value per share (₹)', ...F.bvps.map(n0), ...Y.map(y => n0(BOB.bvps[y])), vs('bvps', 'bvps').join(' / ')],
    ], source: `GAM estimates; BOB Capital Markets result review, 5-Aug-2026. The same note prints Bloomberg consensus EPS of ₹${BOB.consensusEps.FY27E} for FY27E and ₹${BOB.consensusEps.FY28E} for FY28E; ours are ₹${n1(F.eps[0])} and ₹${n1(F.eps[1])}` } },
    { p: `**Where we differ.** For FY27 we are ${n0((1 - F.pat[0] / BOB.pat.FY27E) * 100)}% below BOB Capital and ${n0((1 - F.eps[0] / BOB.consensusEps.FY27E) * 100)}% below consensus EPS: we expect more revenue than BOB but far less other income after the first quarter, because we do not forecast buy-out gains. For FY28 we are ${n0((F.pat[1] / BOB.pat.FY28E - 1) * 100)}% above BOB and ${n0((1 - F.eps[1] / BOB.consensusEps.FY28E) * 100)}% below consensus: our revenue is about twice BOB's, because we take the company's own note on when sold homes will be booked and cut it by a quarter, but BOB assumes other income keeps rising to ₹${n0(BOB.otherIncome.FY28E)} cr and we assume it falls to ₹${n0(F.otherIncome[1])} cr. Our book value per share is ${n0((1 - F.bvps[1] / BOB.bvps.FY28E) * 100)}% below BOB's in FY28E, which makes our target lower than it would be on BOB's book.` },
    { callout: '**What our model cannot show.** The engine cannot forecast a developer\'s inventory, customer advances or project debt. We have switched its working-capital line off, so we publish no cash-flow, net-debt or DCF figure from it. It has no line for joint-venture profit (we carry it inside other income) and none for interest added to project cost (it is inside our gross margin). Revenue timing is the largest uncertainty: a quarter\'s delay in handovers moves hundreds of crores of profit between years.' },
  ],
};

const bRow = s => [`**${s.broker}**`, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, pc1(up(s.tp)), fx(s.multiple || 'Not disclosed in what we read'), s.verified ? (/^Full note|^Note read/.test(s.note) ? 'Note read' : 'Summaries read') : `Secondary report only${s.stale ? '; before the June-quarter results' : ''}`];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: five targets of ₹${n0(X.tps[0])}-${n0(X.tps[X.tps.length - 1])} after the June quarter, built on NAV, set when the stock was at ₹2,034`,
  blocks: [
    { p: fx(S.method) },
    { exhibit: { type: 'table', title: 'Broker targets dated on or before 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs ₹{{P.last|num}}', 'Method', 'What we read'], wide: [5], rows: [...ST.map(bRow), { hl: true, cells: [`**Median of the ${LIVE.length} post-result targets**`, '', '', `**₹${n0(medTp)}**`, `**${pc1(up(medTp))}**`, `With the three May targets included the median is ₹${n0(medAll)}`, ''] }], source: 'BOB Capital and Choice notes (5-Aug-2026); DSIJ and Investment Guru India summaries of Motilal Oswal (4-Aug-2026); Investing.com table for Nomura, Kotak and Axis Capital; Business Today (5-May-2026) for HSBC and Jefferies. ' + fx(S.aggregator) } },
    { p: `**Read the targets against the price they were set at.** The August notes were written with the stock at about ₹2,034. Against that price the median target of ₹${n0(medTp)} was only ${pc1((medTp / 2034 - 1) * 100)}: two buys, two holds and a sell. The stock then fell ${n0((1 - price / 2034) * 100)}% in eight weeks to ₹${n0(price)}, and we found no new note in that period. The ${pc1(up(medTp))} gap to the median today is the fall in the price, not a show of confidence by brokers.` },
    { p: `**What the street's ₹${n0(medTp)} implies.** On our Sep-28E book it is ${n2(medTp / bvSep28)} times, against the ${n2(MULT.base)} times we derive. BOB Capital's target at 1.2 times NAV implies a NAV of about ₹${n0(N.bobImpliedNavPerShare)} a share (our arithmetic); our own NAV is ₹${n0(NAV.navPs)}, and ₹${n0(NAV_MOSL.navPs)} if we use Motilal Oswal's 10.6% discount rate and 15% premium.` },
    { h: 'Our critique of the street' },
    { bullets: [
      '**The premium follows the price.** BOB Capital valued the stock at 1.9 times NAV before the June quarter and 1.2 times after. A NAV is meant to be the anchor; a premium that changes this much in one quarter is the share price by another name.',
      '**A premium on top of NAV.** Motilal Oswal adds 15% to a NAV that already includes projects not yet launched. Such a premium is usually explained as payment for projects still to be added; those have to be bought with capital the company does not yet have.',
      '**Counting profit before it is earned.** Jefferies (May 2026) puts 12 times on the profit "embedded" in pre-sales. That treats management\'s imputed margin as fact. It has not yet been seen in a full year of reported results.',
      `**Where the street may be right.** If the imputed margin of about 15% after tax holds on ₹${n0(f26.unrecognisedRevenue)} cr of sold homes, profit in FY28 will be well above our forecast, and consensus EPS of ₹${BOB.consensusEps.FY28E} would be nearer the truth than our ₹${n1(F.eps[1])}.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** ₹${n0(f26.otherIncomeSplit.fairValueGainOnAcquiringControl[0])} cr of FY26 profit before tax was a gain on buying out partners. Without it the company earned under ₹500 cr before tax on ₹${n0(f26.equityOwners)} cr of equity.`,
      `**Bear:** audited operating cash flow has been negative for seven years; net debt has gone from ₹${n0(f26.netDebtFy25)} cr to ₹${n0(q1.netDebt)} cr in fifteen months after a ₹6,000 cr share sale.`,
      `**Bear:** our own NAV, with no premium, is ₹${n0(NAV.navPs)} a share, below the price.`,
      `**Bull:** ₹${n0(f26.unrecognisedRevenue)} cr of homes are sold and waiting to be booked, fifteen times FY26 revenue, and buyers in the current projects have paid ₹${n0(q1.portfolio.collectedToDate)} cr so far.`,
      '**Bull:** the promoters bought 5% of the company for ₹2,674 cr at prices above today\'s.',
      `**Bull:** the stock is at ${n2(pbNowFwd)} times next year's book against a median of ${n2(HPB_NEU.med)} since 2021 on a like-for-like basis, and at ${n0((1 - price / 2595) * 100)}% below the price institutions paid in December 2024.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

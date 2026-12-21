// PRESTIGE report, part B-5: ownership, governance, forecasts, street view.
const X = require('./PRESTIGE.ctx');
const { C, D, AS, ASJ, A, F, V, N, n0, n1, n2, fx, chg, price, SH, b, mcap, ST, ALLST, medTp, medTpAll, avgTp, nBuy, nHold, nSell, BK, shortDate, bvSep28, HPB, MOSL_LAND, PL_LAND } = X;
const O = D.ownership, GV = C.governance, PAY = GV.pay, P = C.profile, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, G = C.guidance, NB = N.now.by, claim = t => GV.claims.find(c => c.topic.startsWith(t));
const MO = BK('Motilal Oswal'), PLC = BK('PL Capital'), AX = BK('Axis'), ps = k => Math.round(NB[k].v / SH), first = s => s.replace(/ \(.*/, '');

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Prestige (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n2(p)}%`, 'Promoter']), { hl: true, cells: ['**Promoter and promoter group**', `**${n2(O.promoterPct)}%**`, 'No shares pledged. 65.48% before the September 2024 share issue; the family did not sell'] },
    ...O.public1pct.slice(0, 5).map(([n, p]) => [n, `${n2(p)}%`, 'Public holder above 1%']),
    ['Foreign institutions (all)', `${n2(O.fiiPct)}%`, `${n2(O.mar26.fiiPct)}% at March 2026; 16.64% at June 2025`], ['Domestic institutions (all)', `${n2(O.diiPct)}%`, `Mutual funds ${n2(O.mutualFundsPct)}%; 19.63% in all at June 2025`], ['Public and others', `${n2(O.publicPct)}%`, `${n0(O.shareholders)} shareholders (${n0(O.mar26.shareholders)} at March 2026)`],
  ], source: 'Shareholding pattern for the June 2026 quarter as reproduced by Trendlyne and Screener.in (the exchange filing itself could not be opened)' } },
  { p: `**The family owns three-fifths; institutions own almost all the rest.** The Razack Family Trust holds ${n2(O.named[0][1])}% and the three brothers ${n2(O.named[1][1])}% each. The shares in other hands are worth about ₹${n0(Math.round((100 - O.promoterPct) * mcap / 100 / 100) * 100)} cr, and ordinary investors hold only ${n2(O.publicPct)}%. Over the year to June 2026 foreign funds cut their holding by ${n1(16.64 - O.fiiPct)} points and Indian institutions raised theirs by ${n1(O.diiPct - 19.63)}. A share owned this heavily by funds can move sharply when they change their minds together.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family firm with its founders still in charge, professional managers below them, and a tax search still open',
  blocks: [
    { p: `${first(P.chairman)} is chairman and managing director; his brothers ${first(P.jointMd)} and ${first(P.wtd[0])} are joint managing director and whole-time director, and his daughter ${first(P.wtd[1])} is a whole-time director. Four of the eight directors are independent. The next generation (${P.nextGen.map(first).join(', ')}) holds executive posts. ${first(P.cfo)} has been with the company since 2014 and is chief financial officer; each business has a professional chief executive.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter alignment', `${n2(O.promoterPct)}% holding, none pledged. The family did not sell into the 2024 share issue`, 'GREEN'],
      ['Capital allocation', `₹5,000 cr of new shares issued in September 2024 at ₹${n0(C.qip.price)}; net debt has since risen to ₹${n0(q1.netDebt)} cr as the company spends on land and rental buildings. Dividend ₹${f26.dps} a share, ${n0(f26.dps * SH / f26.patOwners * 100)}% of profit. Growth has come first; returns to shareholders are still to be shown`, 'AMBER'],
      ['Board', `Four family members hold all four executive seats; four independent directors. The chairman is also managing director`, 'AMBER'],
      ['Pay', `The chairman and the joint managing director were each paid ₹${n2(PAY.cmdFy26Cr)} cr in FY26 (₹${n2(PAY.cmdFy25Cr)} cr in FY25, +${n0(PAY.increasePct)}%), ${PAY.timesMedian} times the median employee. Small against profit. ${fx(claim('Pay').wording)}`, 'AMBER'],
      ['Dealings with related parties', `${n1(GV.rpt.loansToRelatedPctOfLoans[0])}% of loans and advances are to related parties; the parent guarantees ₹${n0(GV.contingent.guaranteesSubsJvStandalone[0])} cr of subsidiaries' and joint ventures' debt. Sales to related parties were ${n2(GV.rpt.salesPct[0])}% of sales. The company says all such dealings were at arm's length and approved by the audit committee`, 'AMBER'],
      ['Income-tax search (open)', fx(claim('Income-tax').wording), 'AMBER'],
      ['Legal', fx(claim('Joint-development').wording), 'AMBER'],
      ['Political donations', `₹${n1(GV.political.fy26)} cr in FY26 and ₹${n0(GV.political.fy25)} cr in FY25, disclosed in the accounts (${fx(GV.political.note)})`, 'AMBER'],
      ['Regulators', fx(claim('Penalties').wording), 'GREEN'],
      ['Audit', `${P.auditor}. Opinion not modified; an emphasis-of-matter paragraph points to the legal and tax-search note`, 'GREEN'],
      ['Disclosure', 'Quarterly presentations give project-by-project cash flows, the launch plan and a rent schedule to FY31: better than most developers. Weak spots: hotels were left out of the segment table while the IPO filing was open, hotel debt is not shown, and the land bank is given in acres only', 'GREEN'],
    ], source: 'FY26 annual report (board report, corporate governance report, audit report and notes; PDF pp.73, 81, 84-88, 103, 148, 170, 200); shareholding pattern, June 2026; company presentations' } },
    { callout: '**Verdict: AMBER.** The founders own most of the company, have not pledged shares and have built a business others trust with their land. Against that: the family holds every executive board seat, an income-tax search from FY25 has not been closed, dealings with related entities are large, and the record on returns to outside shareholders is thin (one large share issue, a small dividend). None of these is, on what we have read, a reason to avoid the stock.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1, pc = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), cr = a => a.map(v => '₹' + n0(v) + ' cr').join(' / ');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: net profit of ₹${n0(F.pat[0])} cr, ₹${n0(F.pat[1])} cr and ₹${n0(F.pat[2])} cr for FY27-29E as the backlog is handed over and the new offices start paying rent`,
  blocks: [
    { p: 'Our profit forecasts do not set the target directly; forecast book value does (see Valuation). They matter because they show what the reported numbers will look like, and because the profit kept each year builds the book value we apply the multiple to.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Revenue from homes handed over**', pc(blk('dev').growth), fx(blk('dev')._why)], ['**Operating margin on it**', blk('dev').marginPct.map(g => g + '%').join(' / '), fx(blk('dev')._marginWhy)], ['**Rent**', pc(blk('rental').growth), fx(blk('rental')._why)], ['**Hotels and services**', pc(blk('services').growth), fx(blk('services')._why)],
      ['**Other income**', cr(AS.otherIncome), fx(ASJ._otherIncomeWhy)], ['**Interest**', cr(AS.interest), fx(ASJ._interestWhy)], ['**Tax and partners\' share**', AS.taxRate.map(t => t + '%').join(' / '), 'Tax at about 25.5% of profit before tax plus 6.5-7.5% for partners in subsidiaries (FY26: 23.8% and 6.4%). The model has no separate line for partners, so the two are combined'],
      ['**Capital spending**', cr(AS.capex), fx(ASJ._capexWhy)], ['**Dividend per share**', F.dps.map(v => '₹' + n1(v)).join(' / '), fx(ASJ._payoutWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Depreciation', 'dep'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit to shareholders**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)], ['Return on equity (%)', n1(A.roe[L]), ...F.roe.map(n1)],
    ], source: 'Screener.in (consolidated; net profit after partners\' share); GAM estimates. The CPP Investments money for the hotel arm is not included' } },
    { exhibit: { type: 'table', title: 'Ours against the broker estimates we could read (₹ crore)', head: ['', 'GAM', 'Motilal Oswal (28-Sep)', 'PL Capital (31-Jul)', 'Axis Securities (26-Aug)'], rows: [
      ...[['Revenue', 'sales', 'revenue'], ['Operating profit', 'ebitda', 'ebitda'], ['Net profit', 'pat', 'pat']].flatMap(([t, k, e]) => [0, 1].map(i => [`${t}, FY${27 + i}E`, n0(F[k][i]), n0(MO.estimates[e][i]), n0(PLC.estimates[e][i]), n0(AX.estimates[e][i])])),
    ], source: 'Broker notes as dated; GAM estimates. We found no dated consensus for 30-Sep-2026. Axis figures are from a summary of its note' } },
    { p: `**Where we stand.** On revenue and operating profit we are close to Motilal Oswal and PL Capital for FY27E and a little above both for FY28E. On FY27E net profit we sit between PL Capital (₹${n0(PLC.estimates.pat[0])} cr) and Motilal Oswal (₹${n0(MO.estimates.pat[0])} cr); for FY28E we are between them again. Axis is far higher on profit with lower revenue, which we cannot reconcile. Our disagreement with the street is therefore not about earnings. It is about what to pay for them and for the assets behind them.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project cash, so we publish no cash-flow or net-debt forecast from it. It has no line for partners\' share of profit, so that sits inside the tax rate. Joint ventures that are not consolidated (some of the new offices) are outside revenue; we allow for them in our asset value.' },
  ],
};

const meth = s => (s.method && s.method !== 'n.d.' ? `${s.method}${s.multiple ? ': ' + s.multiple : ''}` : 'Not disclosed in what we read');
const stRows = ST.slice().sort((a, c) => c.tp - a.tp).map(s => [s.broker, shortDate(s.date), s.rating, `₹${n0(s.tp)}`, chg((s.tp / price - 1) * 100), meth(s), /^PDF read/.test(s.verified) ? 'Yes' : 'No']);
const others = ALLST.filter(s => !s.inMedian), moP = MO.parts, cmp = [['Homes (launched and pipeline)', moP.residential + moP.residentialPremium, PLC.parts.residential, ps('launched') + ps('pipe')], ['Offices and malls', moP.office + moP.retail, PLC.parts.office + PLC.parts.retail, ps('rentOp') + ps('rentNew')], ['Hotels and services', moP.hotels + moP.services, PLC.parts.hotels + PLC.parts.services, ps('hotels') + ps('serv')], ['Land bank', moP.land, PLC.parts.land, ps('land')], ['Net debt', moP.netDebt, PLC.parts.grossDebt + PLC.parts.cash, ps('debt')]];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: all ${ST.length} brokers we found say buy, median target ₹${n0(medTp)}; we are ${n0((1 - V.tp / medTp) * 100)}% below it`,
  blocks: [
    { p: `${fx(D.street.methodFinding)} We found ${ST.length} targets dated between 22 May and 28 September 2026 that we could tie to a date: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell. The median is ₹${n0(medTp)} and the average ₹${n0(avgTp)}, against a share price of ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Date', 'Rating', 'Target', 'vs price', 'Method', 'Note read at source?'], wide: [5], rows: [...stRows, { hl: true, cells: ['**Median**', '', '', `**₹${n0(medTp)}**`, `**${chg((medTp / price - 1) * 100)}**`, '', ''] }, { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${X.rating}**`, `**₹${n0(V.tp)}**`, `**${chg(V.upside)}**`, 'P/B on Sep-28E book from the stock\'s own history and peers; NAV at no premium as cross-check', ''] }], source: `Broker notes and press summaries as dated. Left out of the median: ${others.map(s => `${s.broker} ₹${n0(s.tp)} (${s.date ? shortDate(s.date) : 'undated'}; ${fx(s.verified)})`).join('; ')}. With these the median is ₹${n1(medTpAll)}. Targets dated after 30-Sep-2026 are left out` } },
    { h: 'Why we are lower' },
    { exhibit: { type: 'table', title: 'Asset value by part: two brokers and us (₹ a share)', head: ['Part', 'Motilal Oswal (28-Sep)', 'PL Capital (31-Jul)', 'GAM'], rows: [...cmp.map(r => [r[0], ...r.slice(1).map(n0)]), { hl: true, cells: ['**Total before any premium on the whole**', `**${n0(cmp.reduce((s, r) => s + r[1], 0))}**`, `**${n0(cmp.reduce((s, r) => s + r[2], 0))}**`, `**${n0(N.now.navPs)}**`] }, ['Premium added', 'In the homes line (15%)', `20% of gross value: +₹${n0(PLC.parts.gross * 0.2)}`, 'None'], { hl: true, cells: ['**Target**', '**₹1,830**', '**₹1,800**', `**₹${n0(V.tp)}** (set on P/B, not on this table)`] }], source: 'Motilal Oswal and PL Capital notes; GAM Research. Motilal Oswal\'s homes line includes its 15% premium (₹137)' } },
    { bullets: [
      `**Homes: the brokers count about twice what we do.** Management's own figure for the cash still to come from launched and planned homes is ₹${n0(C.resi.total / SH)} a share before overheads, tax and time. Motilal Oswal's ₹${n0(moP.residential)} (before its premium) keeps ${n0(moP.residential / (C.resi.total / SH) * 100)}% of that; ours keeps ${n0((ps('launched') + ps('pipe')) / (C.resi.total / SH) * 100)}%, after overheads of 5-8% of sales, tax at 25% and a ${N.BASE.r}% discount rate over five to eight years. Neither broker note prints its discount rate.`,
      `**Land: ₹${MOSL_LAND} or ₹${PL_LAND}.** The two brokers differ from each other by more than either differs from us (see Land bank).`,
      `**Rent and hotels: we are higher.** We count ₹${n0(cmp[1][3] + cmp[2][3])} a share for offices, malls, hotels and services against ₹${n0(cmp[1][1] + cmp[2][1])} and ₹${n0(cmp[1][2] + cmp[2][2])}, because we give credit for management's rent schedule to FY31. So our lower total is not a matter of being harsh everywhere.`,
      `**The premium.** PL Capital and Nuvama add 20% to NAV and Motilal Oswal 15% to homes, to pay for projects not yet signed. BOB Capital cut its premium from 20% to nil in May 2026. We add none: a NAV that already counts a launch pipeline of ₹${n0(C.resi.upcoming.saleValue)} cr and the land bank is paying for growth once.`,
      `**What the market has actually paid.** To reach the street median of ₹${n0(medTp)} on September 2028 book the market would have to pay ${n2(medTp / bvSep28)} times, against a median of ${n2(HPB.med)} times since April 2021, at a time when peers have been marked down.`,
      '**Where the street may be right.** Brokers talk to the company and may know more than filings show about launch timing. Every target we found is above the price. And on the multiples of the past three years alone the stock is a HOLD, not a SELL (see Valuation). We take that seriously: read our sensitivity table before acting on our rating.',
    ] },
    { h: 'What the bulls and bears argue' },
    { bullets: [
      `**Bull (Motilal Oswal, 28-Sep-2026):** ${fx(MO.thesis)}.`, `**Bull (PL Capital, 31-Jul-2026):** ${fx(PLC.thesis)}.`, `**Bull (Nuvama, May 2026):** ${fx(BK('Nuvama').thesis)}.`,
      `**Cautious (BOB Capital, 25-May-2026):** ${fx(BK('BOB').thesis)}.`, `**Cautious (Jefferies, May 2026, weakly sourced):** ${fx(BK('Jefferies').thesis)}.`,
      `**Bear (ours):** nothing is wrong with the business. But net debt is rising, the return on equity is ${n1(A.roe[b])}%, FY27 depends on approvals that were late in the first quarter, and at ₹${n0(price)} the market pays ${n2(price / bvSep28)} times September 2028 book for a company whose peers have been marked down by a sixth.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

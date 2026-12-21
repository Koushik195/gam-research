// NBCC report, part 4: Q1FY27 and outlook, earnings quality, ownership (government stake), governance scorecard, forecasts.
const X = require('./NBCC.ctx');
const { C, D, A, F, AS, n0, n1, n2, pc, rup, b, Q1, FY26, BL, YRS, LINES, blSum, SQ, QL, qq, oiTreasury, treStart, TRE0, mcap, SA, yr, nuvama, nuvamaEps, ourDec27, shares, excAfterTax } = X;
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeBreakup, M = C.management, OH = D.ownership, QS = Q1.standalone;
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26');
const own26 = 61, tre26 = own26 + OI.seedMoneyInterest + OI.mutualFund, oneoff26 = OI.assetSale + OI.forex, rest26 = FY26.otherIncome - tre26 - oneoff26;
const stakeTo51 = (OH.categoriesPct.promoter - 51) / 100 * mcap;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const mid = s => { const m = String(s).match(/([\d,]+)-([\d,]+)/); return m ? (+m[1].replace(/,/g, '') + +m[2].replace(/,/g, '')) / 2 : +String(s).match(/[\d,]+/)[0].replace(/,/g, ''); };
const gRev = [mid(G.fy27Revenue), mid(G.fy28Revenue), mid(G.fy29Revenue)], gPat = [mid(G.fy27Pat), mid(G.fy28Pat), mid(G.fy29Pat)];

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: `Q1FY27: revenue down ${n1(-(Q1.revenue / Q1.revenuePrev - 1) * 100)}%, profit up ${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}% on marketing fees; guidance far above our numbers`,
  blocks: [
    { p: `Results for the June 2026 quarter came on 11-Aug-2026. Consolidated revenue was ₹${n0(Q1.revenue)} cr against ₹${n0(Q1.revenuePrev)} cr: the parent grew ${n1((QS.revenue / QS.revenuePrev - 1) * 100)}% to ₹${n0(QS.revenue)} cr while the subsidiaries' revenue fell from about ₹${n0(Q1.subsidiariesRevenuePrev)} cr to ₹${n0(Q1.subsidiariesRevenue)} cr. EBITDA was ₹${n0(Q1.ebitdaCompany)} cr (${n2(Q1.marginCompany)}% of revenue) against ₹${n0(Q1.ebitdaCompanyPrev)} cr (${n2(Q1.marginCompanyPrev)}%), profit before tax ₹${n0(Q1.pbt)} cr (₹${n0(Q1.pbtPrev)} cr) and profit after tax ₹${n0(Q1.pat)} cr (₹${n0(Q1.patPrev)} cr); after minorities, ₹${n0(Q1.patOwners)} cr, EPS ₹${Q1.eps.toFixed(2)} (₹${q1p.eps.toFixed(2)}). New business secured was ₹${n0(Q1.businessSecured)} cr and the order book ended at ₹${n0(Q1.orderBook)} cr. The board declared an interim dividend of ₹${Q1.interimDividend.toFixed(2)} a share.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: the March quarter is always the largest', unit: 'Consolidated revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Quarterly net profit after minorities', unit: '₹ crore; Q4FY25 and Q3FY26 include exceptional items', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (12-Aug-2026)', 'GAM', 'Why'], wide: [3], rows: [
      ['Revenue, FY27', rup(G.fy27Revenue), '₹{{F.sales.0|num}} cr ({{F.salesGrowth.0|chg}})', `Q1 fell ${n1(-(Q1.revenue / Q1.revenuePrev - 1) * 100)}%; the guidance needs growth of about ${Math.round(((gRev[0] - Q1.revenue) / (A.sales[b] - Q1.revenuePrev) - 1) * 100)}% in the other nine months. ${rup(G.priorMiss)}`],
      ['Revenue, FY28 and FY29', `${rup(G.fy28Revenue)}; ${rup(G.fy29Revenue)}`, '₹{{F.sales.1|num}} cr; ₹{{F.sales.2|num}} cr', `Only ₹${n0(Q1.running)} cr of the order book is running; the rest waits for approvals, seed money and auctions`],
      ['EBITDA margin', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}', `FY26 was ${n1(A.ebitdaMargin[b])}%; Q1FY27's ${n1(q1.ebitda / q1.rev * 100)}% included marketing fees on a one-time sale`],
      ['Profit after tax', `${rup(G.fy27Pat)} (FY27); ${rup(G.fy28Pat)} (FY28); ${rup(G.fy29Pat)} (FY29)`, '₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr after minorities', `Our FY27E is ${Math.round((1 - F.pat[0] / gPat[0]) * 100)}% below the middle of the range; Q1 delivered ₹${n0(Q1.pat)} cr`],
      ['New business, FY27', rup(G.orders), 'Not modelled directly', `₹${n0(Q1.businessSecured)} cr in Q1; about ₹30,000 cr depends on a Cabinet decision`],
      ['Real estate, FY27', rup(G.realEstateFy27), `₹${n0(BL.FY27E.realEstate)} cr`, `₹${n0(FY26.segments.revenue.realEstate)} cr in FY26`],
    ], source: 'NBCC Q1FY27 call (12-Aug-2026); Q3FY26 call (16-Feb-2026); GAM Research' } },
    { callout: `**How much weight to put on the guidance.** The chairman gave the FY27 revenue figure three ways on the same call (₹15,000-17,000 cr, "precisely" ₹16,000-17,000 cr, and later ₹15,000-16,000 cr). Six weeks before the end of FY26 he said that year's turnover would be "around ₹14,000 crores as earlier we have committed"; it was ₹${n0(A.sales[b])} cr. The direction is credible: the parent is growing, sales of redevelopment property were strong in 2026 and the subsidiaries are dropping thin contracts. The size is not something we can underwrite, so our FY29E revenue is about ${Math.round((1 - F.sales[2] / gRev[2]) * 100)}% below management's and our FY29E profit about half.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: an exceptional item in each of the last five years, and a third of profit from interest',
  blocks: [
    { exhibit: { type: 'table', title: 'Reported EPS and EPS before exceptional items (₹)', head: ['', ...L5], rows: [
      ['Exceptional items before tax (₹ cr)', ...L5.map(l => n0(yr(l).exceptional))],
      ['Net profit after minorities (₹ cr)', ...L5.map(l => n0(yr(l).pat))],
      ['Reported EPS', ...L5.map(l => yr(l).eps.toFixed(2))],
      { hl: true, cells: ['**EPS before exceptional items**', ...L5.map(l => `**${yr(l).epsBefore.toFixed(2)}**`)] },
      ['Difference', ...L5.map(l => pc((yr(l).eps / yr(l).epsBefore - 1) * 100))],
    ], source: 'Screener.in (exceptional items FY22-24); NBCC AR FY26 (FY25-26); GAM arithmetic: exceptional items taxed at 25.17%, 270 crore shares' } },
    { bullets: [
      `**Exceptional items recur.** They were losses in FY22-25 (provisions and write-downs on NBCC's own housing projects, chiefly Green View in Gurugram and the Kochi stock) and a gain in FY26 (the Kochi write-down of ₹${n0(FY26.exceptional)} cr reversed). Reported EPS understated the business by 19-32% in FY22-24 and overstated it by ${Math.round((A.eps[b] / yr('FY26').epsBefore - 1) * 100)}% in FY26. We therefore measure the stock's own valuation history on EPS before exceptional items, and show the result on reported EPS beside it in the valuation chapter.`,
      `**FY26 also had a ₹${n0(OI.assetSale)} cr gain on a plot sale** inside other income. Without it and the reversal, FY26 profit before tax was about ₹${n0(FY26.pbtBeforeExceptional - OI.assetSale)} cr against ₹${n0(FY26.pbtBeforeExceptionalPrev)} cr in FY25: growth of ${Math.round(((FY26.pbtBeforeExceptional - OI.assetSale) / FY26.pbtBeforeExceptionalPrev - 1) * 100)}%, not the ${Math.round((FY26.pbt / FY26.pbtPrev - 1) * 100)}% reported.`,
      `**Old balances pass through revenue.** "Unadjusted credit balances written back" were ₹${n0(FY26.creditBalancesWrittenBack)} cr in FY26 and ₹${n0(FY26.creditBalancesWrittenBackPrev)} cr in FY25, shown within revenue; write-offs of old debit balances were ₹${n0(FY26.writeOffs)} cr and ₹${n0(FY26.writeOffsPrev)} cr, and reversals of impairment ₹${n0(FY26.impairmentReversal)} cr and ₹${n0(FY26.impairmentReversalPrev)} cr. Net, these added about ₹${n0(FY26.creditBalancesWrittenBack - FY26.writeOffs + FY26.impairmentReversal)} cr to FY26 EBITDA of ₹${n0(A.ebitda[b])} cr and ₹${n0(FY26.creditBalancesWrittenBackPrev - FY26.writeOffsPrev + FY26.impairmentReversalPrev)} cr to FY25's. They are a normal part of closing old projects, but they are large and their timing is in management's hands.`,
      `**A third of profit is interest.** Other income before exceptional items was ₹${n0(FY26.otherIncome)} cr, ${Math.round(FY26.otherIncome / FY26.pbtBeforeExceptional * 100)}% of profit before tax and exceptional items. ₹${n0(OI.bankInterestKept)} cr of it is bank interest NBCC keeps, earned largely on money that belongs to clients and contractors, and ₹${n0(OI.clientAndSeedInterest)} cr is interest from clients and on seed money.`,
      `**Cash conversion is weak in most years.** Cash from operations over FY22-26 was ₹${n0(L5.reduce((s, l) => s + yr(l).cfo, 0))} cr against net profit of ₹${n0(L5.reduce((s, l) => s + yr(l).pat, 0))} cr. Trade receivables rose from ₹${n0(B.tradeReceivablesPrev)} cr to ₹${n0(B.tradeReceivables)} cr in FY26.`,
      `**The audit report is clean but long.** ${rup(M.auditor)}. The matters include land titles, the Green View and Kochi projects, a Delhi VAT demand and unconfirmed balances at the subsidiaries.`,
      `**Two EBITDA figures.** The company's EBITDA (₹${n0(FY26.ebitdaCompany)} cr in FY26) and Screener's operating profit (₹${n0(A.ebitda[b])} cr) differ slightly. We use Screener's series and quote the company's where we cite management.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The opinion is unmodified and the items above are disclosed. The amber is for exceptional items in five years out of five, write-backs and write-offs that are large against EBITDA, twelve emphasis-of-matter paragraphs, and the absence of any disclosure in the accounts of how much of the cash is the company\'s own.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Housing and Urban Affairs, owns ${OH.categoriesPct.promoter}% (June 2026). Domestic institutions hold ${OH.categoriesPct.dii}%, foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)} Life Insurance Corporation held 5.11% at March 2025 and was below 5% at March 2026.` },
  ...base.blocks,
  { callout: `**Government stake.** The government sold shares between 2017 and 2020 and has held ${OH.categoriesPct.promoter}% since. Public shareholding (${n1(100 - OH.categoriesPct.promoter)}%) is above the 25% minimum, so no sale is required, and we found no announcement of one in the sources we read. Nothing prevents one: a sale down to 51% would be ${n1(OH.categoriesPct.promoter - 51)}% of the company, about ₹${n0(Math.round(stakeTo51 / 100) * 100)} cr at today's price (our arithmetic). The same owner appoints the board, is the main source of work and decides the dividend rule; minority holders gain from the nominated work and bear the delays in appointments.` },
  { exhibit: { type: 'table', title: 'The share price since April 2021', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes (restated for the October 2024 bonus); NSE close on 30-Sep-2026; company filings; press reports' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: government-run, clean audit opinion, and a board short of independent directors for three years',
  blocks: [
    { verdicts: [
      ['Board and control', 'Weak', rup(`${M.board} ${M.boardGap}`), 'The owner has not filled the seats the listing rules require; the exchanges fine the company each quarter'],
      ['Management', 'Adequate', rup(`${M.cmd} ${M.directors}`), 'Career public-works engineers; one of three executive director posts vacant'],
      ['Pay', 'Strong', 'Directors are paid on government pay scales', 'No pay conflict with minority shareholders'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Clean opinion; the emphasis-of-matter list is long and worth reading each year'],
      ['Related parties', 'Mixed', `The controlling shareholder's ministries and companies are the main clients; the two largest customers gave ${n1(FY26.segments.topTwoCustomersPct)}% of FY26 revenue`, 'Inherent in what NBCC is; fees are agreed with government clients, not set by a market'],
      ['Capital allocation', 'Mixed', `Payout ${FY26.dividend.payoutPct}% of FY26 profit; about ₹1,374 cr committed to a tower in a project NBCC itself is selling; ₹${n0(B.greenViewCumulative)} cr of cumulative provisions on Green View`, 'Dividends are reliable; own real-estate ventures have a poor record so far'],
      ['Guidance and disclosure', 'Weak', 'FY26 revenue guidance missed within six weeks; FY27 guidance stated three ways on one call; own cash not disclosed in the accounts; fee rates not published', 'Investors have to estimate the fee margin and the free cash themselves'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'NBCC AR FY26 (corporate governance report, auditor\'s reports, notes); Q3FY26 and Q1FY27 calls; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: AMBER.** No audit qualification and no pledge; the Comptroller and Auditor General made no comments on the FY26 accounts. The amber is for a board that, in the annual report\'s own words, "could not meet the prescribed requirements relating to Board composition under Regulation 17(1)" and has paid exchange fines for it in each of the last three years, for short director terms set by the ministry, and for guidance that has not been reliable.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +9% then +14-15%, margin 5.8-6.3%; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue by segment, then one company-level EBITDA margin (Screener basis, before other income), depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income in two parts (below), tax at ${AS.taxRate[0]}% including minorities and a ${AS.payout[0]}% payout. No exceptional items are forecast. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by segment (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
      ['Management guidance (middle of range)', '', '', ...gRev.map(n0), ''],
    ], source: 'NBCC AR FY26 (segments); Q1FY27 call (guidance); Screener.in; GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit after minorities', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (consolidated), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: what is in it (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Return on own cash and seed money (${AS.treasuryYield[0]}% / ${AS.treasuryYield[1]}% / ${AS.treasuryYield[2]}% of opening net treasury of ₹${n0(treStart[0])} / ${n0(treStart[1])} / ${n0(treStart[2])} cr)`, `~${n0(tre26)}`, ...oiTreasury.map(n0)],
      ['Interest kept on client and contractor money, interest on advances to contractors and from clients, rent', `~${n0(rest26)}`, ...AS.otherIncome.map(n0)],
      ['Gain on sale of a plot; exchange gain', n0(oneoff26), '0', '0', '0'],
      ['Exceptional items (Screener shows them here)', n0(FY26.exceptional), '0', '0', '0'],
      { hl: true, cells: ['**Other income (Screener basis)**', `**${n0(A.otherIncome[b])}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: `NBCC AR FY26 (note 34); GAM Research. The FY26 split of bank interest between own cash (about ₹${own26} cr, 6.5% of ₹939 cr) and client money is our estimate. Q1FY27 other income: ₹${n0(Q1.otherIncome)} cr` } },
    { exhibit: { type: 'table', title: 'GAM vs the street and management', head: ['', 'Basis', 'Figure', 'GAM on the same basis'], wide: [1], rows: [
      [`${nuvama.broker} (${X.sd(nuvama.date)})`, 'EPS implied by its target: ₹139 ÷ 45x, for the twelve months to December 2027 (our arithmetic; the note was read only in press summaries)', `₹${n2(nuvamaEps)}`, `₹${n2(ourDec27)}`],
      ['Ventura (reported 4-Feb-2026)', 'FY28E revenue', '₹21,341 cr', '₹{{F.sales.1|num}} cr'],
      ['Management (12-Aug-2026)', 'FY28 profit after tax', rup(G.fy28Pat), '₹{{F.pat.1|num}} cr'],
    ], source: 'Business Today (17-Feb-2026, 4-Feb-2026); NBCC Q1FY27 call; GAM Research. No broker estimates dated after the Q1FY27 results were found' } },
    { callout: `**Where we differ.** Our EPS for calendar 2027 (₹${n2(ourDec27)}) is close to what Nuvama's February target implies (₹${n2(nuvamaEps)}); the difference between its ₹139 and our target is the multiple, 45x against ours. Against Ventura and management we are far lower on revenue. EPS grows ${Math.round(X.epsCagr)}% a year from FY26's reported ₹${A.eps[b].toFixed(2)} to FY29E, or ${Math.round(X.epsCagrX)}% a year from the ₹${yr('FY26').epsBefore.toFixed(2)} before exceptional items; FY27E growth looks small ({{F.epsGrowth.0|chg}}) only because FY26 included the reversal and the plot sale, about ₹${n2((excAfterTax('FY26') + OI.assetSale * (1 - X.TAXR)) / shares)} a share after tax.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

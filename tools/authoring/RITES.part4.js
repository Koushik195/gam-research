// RITES report, part 4: Q1FY27 and outlook, earnings quality, ownership (government stake and sale risk), governance, forecasts.
const X = require('./RITES.ctx');
const { C, D, A, F, AS, n0, n1, pc, rup, sd, b, Q1, FY26, BL, YRS, LINES, blSum, qq, oiTreasury, treStart, TRE0, mcap, ST, MIN, JV_SHARE } = X;
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeBreakup, OH = D.ownership, GV = C.governance, SS = Q1.standaloneSegments;
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26');
const stakeTo51 = (OH.categoriesPct.promoter - 51) / 100 * mcap;
const PL = ST.find(s => s.broker === 'PL Capital'), AX = ST.find(s => s.broker === 'Axis Securities');
const g = (a, c) => `${pc((a / c - 1) * 100)}`;
const oi26tre = OI.interestTotal + FY26.jvShare;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +9%, profit +9%; exports slipped to Q2 and the consultancy margin fell again',
  blocks: [
    { p: `Results for the June 2026 quarter came on 4-Aug-2026. Revenue was ₹${n0(Q1.revenue)} cr, up ${n1((Q1.revenue / Q1.revenuePrev - 1) * 100)}%. On Screener's definition, which we use for history, EBITDA was ₹${q1.ebitda} cr (${n1(q1.opm)}% of revenue) against ₹${q1p.ebitda} cr (${n1(q1p.opm)}%); the company's own figure, which adds the joint ventures' share, was ₹${Q1.ebitdaCompany} cr. Other income rose from ₹${q1p.otherIncome} cr to ₹${q1.otherIncome} cr. Profit attributable to shareholders was ₹${Q1.patOwners} cr (EPS ₹${Q1.eps.toFixed(2)}) against ₹${q1p.pat} cr (₹${q1p.eps.toFixed(2)}). By segment (standalone): consultancy ₹${SS.consultancy[0]} cr (${g(SS.consultancy[0], SS.consultancy[1])}) at a ${Q1.standaloneSegmentMargins.consultancy[0]}% margin (${Q1.standaloneSegmentMargins.consultancy[1]}%), leasing ₹${SS.leasing[0]} cr (${g(SS.leasing[0], SS.leasing[1])}), turnkey ₹${SS.turnkey[0]} cr (${g(SS.turnkey[0], SS.turnkey[1])}), exports ₹${SS.exports[0]} cr: the first Bangladesh rake moved into the September quarter. The board declared an interim dividend of ₹${Q1.interimDividend.toFixed(2)} a share.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is usually the largest', unit: 'Consolidated revenue (₹ crore)', x: X.QL, series: [{ name: 'Revenue', values: X.SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Quarterly EBITDA margin: 20-24% except Q4FY25', unit: 'Consolidated EBITDA margin (%)', x: X.QL, series: [{ name: 'EBITDA margin', values: X.SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (May / Aug-2026)', 'GAM', 'Why'], wide: [3], rows: [
      ['Revenue growth, FY27', rup(G.revenue), '{{F.salesGrowth.0|pct}}', `Q1 grew ${n1((Q1.revenue / Q1.revenuePrev - 1) * 100)}%; exports and turnkey drive it`],
      ['Profit', rup(G.profit), '{{F.epsGrowth.0|chg}} / {{F.epsGrowth.1|chg}} EPS (FY27-28E)', 'Growth comes mostly in low-margin lines; employee cost rises'],
      ['Margins', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (before the JV share)', `${n1(X.jvAdj[0])}% / ${n1(X.jvAdj[1])}% / ${n1(X.jvAdj[2])}% on the company's definition`],
      ['Exports', rup(G.exports), `₹${BL.FY27E.exports} / ${BL.FY28E.exports} / ${BL.FY29E.exports} cr`, 'Allows for slippage; FY29E needs new orders'],
      ['Order book', rup(G.orderBook), 'Not modelled directly', 'Our revenue path needs a steady consultancy book'],
      ['Turnkey', rup(G.turnkey), `${SB(0)}% margin; ₹${BL.FY27E.turnkey} / ${BL.FY28E.turnkey} / ${BL.FY29E.turnkey} cr`, 'Book of ₹4,718 cr; execution has lagged'],
      ['Employee cost', rup(G.employee), 'Inside the consultancy margin (38.5% then 37.5%)', 'Pay revision due; PL Capital expects it from January 2027'],
      ['Dividend', rup(G.dividend), `${AS.payout[0]}% payout`, 'FY26: 93% of consolidated EPS'],
    ], source: 'RITES Q4FY26 call (20-May-2026), Q1FY27 call (5-Aug-2026); PL Capital (5-Aug-2026); GAM Research' } },
    { callout: `**Management's own caution.** On the Q1FY27 call management said orders won in competition, travel cost and the pay revision "will always" keep pressure on EBITDA margins, and set "red lines" of 20% EBITDA and 15% PAT margin rather than a target. In May it said profit would grow in FY27 but not past the record ₹571 cr of FY23 (consolidated, before minorities). We read that as guidance for modest profit growth, and our forecasts are in line with it.` },
  ],
};
function SB(i) { return AS.segmentBuild.margins[YRS[i]].turnkey; }

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts; watch the float income, the minority and two EBITDA definitions',
  blocks: [
    { bullets: [
      `**Interest on money that is partly clients'.** Interest income was ₹${n1(OI.interestTotal)} cr in FY26, ₹${n1(OI.bankInterest)} cr of it on bank deposits. RITES's owned cash was ₹${n0(B.ownCash)} cr; at 7% that would earn about ₹${n0(B.ownCash * 0.07)} cr, so part of the interest comes from client balances on which RITES keeps the interest (our inference; the notes do not split it). If clients ask for interest or draw down their funds faster, this income falls.`,
      `**A minority that matters.** REMC's outside shareholder (the Ministry of Railways, 49%) took ₹${n0(FY26.minorities)} cr of FY26 profit, ${n1(FY26.minorities / FY26.pat * 100)}% of the total. Screener's "Net Profit" line is before it; reported EPS (₹${FY26.eps}) is after it. We use profit after minorities throughout. Our engine has no minority line, so our forecast tax rate (${AS.taxRate[0]}%) includes REMC's outside share (₹${n0(MIN[0])} / ${n0(MIN[1])} / ${n0(MIN[2])} cr for FY27-29E) on top of a 25.2% tax charge.`,
      `**Two EBITDA figures.** The company's FY26 EBITDA of ₹${n0(FY26.ebitdaCompany)} cr (23.5%) adds the ₹${n0(FY26.jvShare)} cr share of joint ventures' profit. Screener's annual figure (₹583 cr) also differs, because it puts ₹29 cr of stores and spares into its interest line; we correct that, so our FY26 EBITDA is ₹${n0(A.ebitda[b])} cr (${n1(A.ebitdaMargin[b])}%), equal to the sum of Screener's four quarters and to PL Capital's figure.`,
      `**Turnkey revenue is gross.** On turnkey projects RITES books the whole project cost as revenue and earns 1.5-2%. Revenue growth from turnkey says little about profit; we look at segment profit.`,
      `**Receivables are old in part.** ₹${n1(B.receivablesOver2yrsStandalone)} cr of standalone receivables were over two years old and ₹${n1(B.receivablesImpairedStandalone)} cr were credit-impaired at March 2026. Cash from operations was ₹${n0(FY26.cashflow.cfo)} cr in FY26 against ₹${n0(FY26.patOwners)} cr of profit, as receivables rose by ₹${n0(-FY26.cashflow.receivablesChange)} cr.`,
      `**Small one-offs both ways.** Exchange gains were ₹${n1(OI.exchange)} cr in FY26 (₹${n1(OI.exchangePrev)} cr in FY25); FY25 other income included ₹18.5 cr from an insurance claim on a damaged locomotive. Screener records exceptional items of ₹2 cr, ₹1 cr and nil in FY24-26.`,
      `**Tax.** The charge was ${n1(FY26.tax / FY26.pbt * 100)}% of profit before tax in FY26. Screener's tax-rate and payout rows are not out of line for this company (we checked them against the annual report).`,
    ] },
    { callout: '**Accounting flag: GREEN.** Unqualified audit with one emphasis of matter (a joint venture being wound up, no impairment seen), supplementary audit by the Comptroller and Auditor General, no borrowings, clients\' money disclosed separately, and a dividend paid in cash from cash earnings. The points above are about reading the numbers, not about their reliability.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Railways, owns ${OH.categoriesPct.promoter}% (June 2026). Domestic institutions hold ${OH.categoriesPct.dii}%, including Life Insurance Corporation (${OH.namedMar26[1][1]}% at March 2026); mutual funds hold ${OH.mutualFundsJun26}%. Foreign investors hold ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { callout: `**Government stake and the risk of another sale.** The government sold shares at the 2018 listing and again in FY20, and has held ${OH.categoriesPct.promoter}% since the FY21 buyback. Public shareholding (${n1(100 - OH.categoriesPct.promoter)}%) meets the 25% minimum, so no sale is required, and we found no announcement of one in the sources we read. But the government could sell ${n1(OH.categoriesPct.promoter - 51)}% of the company, about ₹${n0(Math.round(stakeTo51 / 100) * 100)} cr at today's price, and still hold 51%: our arithmetic, not a stated plan. Domestic institutions have cut their holding from ${'16.9'}% (March 2022) to ${OH.categoriesPct.dii}%, so a large sale would need buyers who have recently been sellers.` },
  { exhibit: { type: 'table', title: 'Holders above 5% (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([n, p]) => [n, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price since April 2021', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes (bonus-adjusted); NSE close on 30-Sep-2026; company filings' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean audit and a generous dividend, but a board short of independent directors and exchange fines',
  blocks: [
    { verdicts: [
      ...GV.scorecard.map(r => [r[0], r[1], rup(r[2]), { 'Board independence': 'The owner, which appoints the board, has not kept the independent seats filled', 'Controlling shareholder as customer': 'Terms are set by the government; its 2023 decision on inspection cost RITES margin', 'Audit': 'No modification; follow the joint venture\'s winding-up', 'Capital allocation': 'Cash goes to shareholders, the government first', 'Disclosure': 'Segment margins and order book by segment are enough to model the business', 'Management tenure': 'Continuity through the order-book rebuild' }[r[0]] || '']),
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'RITES AR FY26 (Directors\' Report, secretarial audit, corporate governance report, auditor\'s reports, notes); GAM Research' },
    { p: `**What the filings say.** ${rup(GV.boardObservation.text)} (AR FY26, ${GV.boardObservation.page}). ${rup(GV.fines.text)} (AR FY26, ${GV.fines.page}). ${rup(GV.auditEmphasis.text)} (AR FY26, ${GV.auditEmphasis.page}). ${rup(GV.relatedParty.text)} (AR FY26, ${GV.relatedParty.page}).` },
    { exhibit: { type: 'table', title: 'Management', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(r => r.map(rup)), source: 'RITES AR FY26 and AGM notice' } },
    { callout: '**Governance flag: AMBER.** No audit qualification, no borrowings, no pledges and no regulatory order beyond the exchange fines in the sources we read. The amber is for a board that did not meet the listing rules on independence for much of FY26 (the fines were levied on RITES for appointments only the government can make), and for an owner that is also the largest client and decides how work is awarded.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +10% / +21% / +3%, margin about 20-21%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue segment by segment, then segment margins less un-allocable expenses (the Segment margins chapter), which gives one company EBITDA margin for the model; depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income and finance costs line by line (below), tax and REMC's minority at ${AS.taxRate[0]}-${AS.taxRate[2]}% of profit before tax, and a ${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by segment (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'RITES AR FY26 decade table; quarterly presentations and calls; GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit (after minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (consolidated, after our patch), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: why it falls a little (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Interest and joint ventures' share (${AS.treasuryYield[0]}% of opening treasury of ₹${n0(treStart[0])} / ${n0(treStart[1])} / ${n0(treStart[2])} cr)`, n0(oi26tre), ...oiTreasury.map(n0)],
      ['Rent, exchange gains and other items', n0(A.otherIncome[b] - oi26tre), ...AS.otherIncome.map(n0)],
      { hl: true, cells: ['**Other income (Screener basis)**', `**${n0(A.otherIncome[b])}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: `RITES AR FY26 (note 31); GAM Research. Treasury = owned cash plus joint ventures at book, less leases; it drifts down because dividends exceed free cash flow in our model. Joint ventures' share about ₹${JV_SHARE} cr a year` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (consolidated EPS, ₹)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', ''] },
      ...[PL, AX].map(s => [`${s.broker} (${sd(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'PL Capital (5-Aug-2026), Axis Securities (6-Aug-2026): the notes after the Q1FY27 results that we could read' } },
    { callout: `**Where we differ from the street.** Our revenue is close to the brokers' (₹{{F.sales.1|num}} cr in FY28E against ₹${n0(PL.sales.FY28E)} cr at PL Capital and ₹${n0(AX.sales.FY28E)} cr at Axis Securities). The difference is margin: PL Capital has ${PL.margin.FY27E}% and ${PL.margin.FY28E}% for FY27-28E, we have {{F.ebitdaMargin.0|pct}} and {{F.ebitdaMargin.1|pct}}, because we put more of the growth in exports and turnkey and assume the pay revision lands in FY28. **Engine limits:** the model holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue and pays out ${AS.payout[0]}%, so owned treasury falls from ₹${n0(TRE0)} cr to ₹{{F.treasury.2|num}} cr and interest income with it. FY26 shows why we keep the ratio: revenue rose ₹219 cr and trade receivables ₹198 cr. If consultancy growth needs less working capital than that, cash and the DCF would be higher than we show.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

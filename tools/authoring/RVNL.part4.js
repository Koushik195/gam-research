// RVNL report, part 4: Q1FY27 and outlook, earnings quality, ownership (government stake and offer-for-sale risk),
// governance scorecard, forecasts.
const X = require('./RVNL.ctx');
const { C, D, A, F, AS, n0, n1, n2, pc, rup, sd, b, Q1, FY26, BL, YRS, LINES, blSum, SQ, QL, qq, oiTreasury, morRecovery, netOther, treStart, TRE0, mcap, price, ST } = X;
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeBreakup, M = C.management, OH = D.ownership, QS = Q1.standalone;
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26'), net26 = A.otherIncome[b] - A.interest[b];
const oi26 = { treasury: OI.bankInterest + FY26.jvShare, mor: OI.morRecovery, rest: OI.otherInterest + OI.hiring + OI.misc + OI.amortisation };
const stakeTo51 = (OH.categoriesPct.promoter - 51) / 100 * mcap;
const PL = ST.find(s => s.broker === 'PL Capital');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: profit up 19% on a very weak base; other income fell by more than a third',
  blocks: [
    { p: `Results for the June 2026 quarter came on 11-Aug-2026. Revenue was ₹${n0(Q1.revenue)} cr, up ${n1((Q1.revenue / Q1.revenuePrev - 1) * 100)}%. EBITDA on the company's definition was ₹${n0(Q1.ebitdaCompany)} cr (${n2(Q1.marginCompany)}% of revenue) against ₹${n0(Q1.ebitdaCompanyPrev)} cr (${n2(Q1.marginCompanyPrev)}%) a year earlier; on Screener's definition, which we use for history, it was ₹${q1.ebitda} cr (${n1(q1.opm)}%) against ₹${q1p.ebitda} cr. Other income fell from ₹${n0(Q1.otherIncomePrev)} cr to ₹${n0(Q1.otherIncome)} cr because cash balances were lower, and the joint ventures' share of profit was ₹${n1(Q1.jvShare)} cr (₹${n1(Q1.jvSharePrev)} cr). Net profit was ₹${n1(Q1.pat)} cr (EPS ₹${Q1.eps.toFixed(2)}), up ${n1((Q1.pat / Q1.patPrev - 1) * 100)}%. Bid work was ${n1(Q1.bidSharePct)}% of standalone revenue. The stock fell after the results.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is always the largest', unit: 'Consolidated revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Other income less finance costs: ₹119-203 cr a quarter, then −₹9 cr and ₹49 cr', unit: '₹ crore (other income incl. joint-venture share, less finance costs)', x: QL, series: [{ name: 'Net other income', values: SQ.map(q => q.netOther), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (Aug-2026)', 'GAM', 'Why'], wide: [3], rows: [
      ['Revenue growth, FY27', rup(G.revenue), '{{F.salesGrowth.0|pct}}', `Q1 grew ${n1((Q1.revenue / Q1.revenuePrev - 1) * 100)}%; only about ₹${n0(Q1.orderBookUnderExecution)} cr of the book is being executed; revenue fell 9% in FY25 and grew 2.5% in FY26`],
      ['Profit growth, FY27', rup(G.profit), '{{F.epsGrowth.0|chg}} (EPS)', `EBITDA grows {{F.ebitdaGrowth.0|pct}} on our numbers, but other income less finance costs falls from ₹${n0(net26)} cr to ₹${n0(netOther[0])} cr`],
      ['EBITDA margin', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}', `FY26 was ${n1(A.ebitdaMargin[b])}%, Q1FY27 ${n1(q1.opm)}%; the bid share keeps rising`],
      ['New orders, FY27', rup(G.orders), 'Not modelled directly', 'Our revenue path needs about ₹20,000 cr a year of executable orders'],
      ['Mix', rup(G.mix), `Bid work ${Math.round(BL.FY29E.bid / (BL.FY29E.bid + BL.FY29E.nomination) * 100)}% of standalone revenue by FY29E`, 'In line with management'],
      ['Borrowing', rup(G.debt), 'None assumed', 'The IRFC loan is repaid by the Ministry'],
      ['Loss-making contracts', rup(G.onerous), 'None assumed', `The provision rose from ₹${n1(FY26.onerousProvision.mar25)} cr to ₹${n1(FY26.onerousProvision.mar26)} cr in FY26; our bear case carries more`],
    ], source: 'RVNL Q1FY27 call (13-Aug-2026); AR FY26; GAM Research' } },
    { callout: `**What management named as its challenges (13-Aug-2026):** ${rup(Q1.challenges.replace(' (management, 13-Aug-2026)', ''))}. The annual report, written three weeks earlier, speaks of "10% sustainable growth in both revenue and profitability"; the call said about 15%. We forecast near the annual report's figure.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: over a third of profit comes from interest and joint ventures, not from building',
  blocks: [
    { bullets: [
      `**Other income is grossed up.** FY26 other income of ₹${n0(A.otherIncome[b])} cr (Screener, including the joint ventures' share) contains ₹${n0(OI.morRecovery)} cr that is the Ministry's reimbursement of IRFC interest; the same amount is in finance costs. Net of finance costs, other income was ₹${n0(net26)} cr, ${Math.round(net26 / A.pbt[b] * 100)}% of profit before tax (₹${n0(A.otherIncome[b - 2] - A.interest[b - 2])} cr, ${Math.round((A.otherIncome[b - 2] - A.interest[b - 2]) / A.pbt[b - 2] * 100)}%, in FY24).`,
      `**Much of it is earned on other people's money.** Bank interest was ₹${n0(OI.bankInterest)} cr in FY26 and ₹${n0(OI.bankInterestPrev)} cr in FY25, earned largely on clients' advances and contractors' deposits held between receipt and spending. Cash fell from ₹${n0(A.cash[b - 1])} cr to ₹${n0(A.cash[b])} cr in FY26, so this income is lower in FY27: Q1FY27 other income was down ${Math.round((1 - Q1.otherIncome / Q1.otherIncomePrev) * 100)}%.`,
      `**Interest booked but not collected.** Of the ₹${n0(B.krclReceivable)} cr owed by Krishnapatnam Railway Company, ₹${n0(B.krclInterest)} cr is interest RVNL has charged for late payment. The joint venture disputes the basis, and the auditor draws attention to the matter without qualifying the accounts.`,
      `**Margins rest on cost estimates the auditor flagged.** Revenue is booked as work proceeds, against the estimated cost to complete. The auditor's report on internal financial controls found them adequate "except control over monitoring of the estimated cost of completion of project". Provisions for loss-making contracts rose from ₹${n1(FY26.onerousProvision.mar25)} cr to ₹${n1(FY26.onerousProvision.mar26)} cr in the same year. On fixed-price bid work an error in that estimate is RVNL's loss; on nominated work it was the Ministry's cost.`,
      `**Unbilled revenue rose.** Revenue booked but not yet billed was ₹${n0(B.unbilled)} cr at March 2026 against ₹${n0(B.unbilledPrev)} cr a year earlier; trade receivables rose from ₹${n0(B.tradeReceivablesPrev)} cr to ₹${n0(B.tradeReceivables)} cr. Most is due from the Ministry, so collection is a matter of time, but cash from operations was −₹${n0(-FY26.cashflow.cfo)} cr.`,
      `**"One-off" costs.** Management put about ₹100 cr of FY26 costs down to one-off items (see the margin chapter). We accept that for the SPV reconciliation and the property taxes; provisions for loss-making contracts are a normal cost of bidding and may recur.`,
      `**Tax.** The charge was ${n1(FY26.tax / FY26.pbt * 100)}% of profit before tax in FY26 and ${Q1.taxRate}% in Q1FY27. We use ${AS.taxRate[0]}%. Screener's annual tax-rate and payout rows are one column late for RVNL; our build realigns them.`,
      `**Two EBITDA figures.** The company's EBITDA (₹${n0(Q1.ebitdaCompany)} cr in Q1FY27) and Screener's operating profit (₹${q1.ebitda} cr) differ slightly in what they include. We use Screener's series throughout and quote the company's figure only where we cite management.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The audit opinion is unmodified and the gross-up of IRFC interest is disclosed. The amber is for the auditor\'s exception on monitoring cost-to-complete estimates, ₹890 cr of disputed interest carried as a receivable from a joint venture, and a profit that depends on float income as much as on contracting.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Government of India, through the Ministry of Railways, owns ${OH.categoriesPct.promoter}% (June 2026). Domestic institutions hold ${OH.categoriesPct.dii}%, nearly all of it Life Insurance Corporation (${OH.namedMar26[1][1]}% at March 2026); mutual funds hold ${OH.mutualFundsJun26}%. Foreign investors hold ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { callout: `**Government stake and the risk of another sale.** The government has reduced its holding three times: at the 2019 listing, in FY21 and in July 2023, when it sold 5.36% at a floor price of ₹119, about 11% below the previous day's price. Public shareholding (27.16%) already meets the 25% minimum, so no sale is required, and we found no announcement of one in the sources we read. But nothing prevents one: the government could sell ${n1(OH.categoriesPct.promoter - 51)}% of the company, about ₹${n0(Math.round(stakeTo51 / 100) * 100)} cr at today's price, and still hold 51%. That is our arithmetic, not a plan anyone has stated. For a stock owned mainly by small shareholders, with mutual funds at ${OH.mutualFundsJun26}%, a large sale would need institutional buyers who have so far stayed away.` },
  { exhibit: { type: 'table', title: 'Holders above 5% (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([n, p]) => [n, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price since April 2021', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings; press reports' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: government-run, clean audit, but one independent director on a board of eight',
  blocks: [
    { verdicts: [
      ['Board and control', 'Weak', rup(`${M.board}. ${M.boardGap}`), 'The owner, which is also the main customer, has not filled the independent seats'],
      ['Management', 'Adequate', rup(`${M.cmd}. ${M.directors}. ${M.vacancies}`), 'Career railway and public-works officers; the chairman and two directors are new since mid-2025'],
      ['Pay', 'Strong', 'Directors are paid on government pay scales', 'No pay conflict with minority shareholders'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Clean opinion; two matters to follow (Krishnapatnam interest, cost-to-complete controls)'],
      ['Related parties', 'Mixed', `${n1(C.profile.singleCustomerPct.FY26)}% of revenue from the controlling shareholder's ministry; ₹${n0(B.receivablesRelated)} cr of receivables from related parties; ₹${n0(B.krclReceivable)} cr due from a joint venture`, 'Inherent in what RVNL is; terms are set by the government, not negotiated'],
      ['Capital allocation', 'Mixed', `₹${n0(B.jvInvestments)} cr in joint ventures earning 3.6% on book; payout ${FY26.dividend.payoutPct}% of FY26 profit under the government's dividend rule; an office bought in FY25`, 'Dividends are reliable; returns on invested capital are low'],
      ['Guidance and disclosure', 'Weak', 'No margin by type of work; growth of "10%" in the annual report and "15%" on the call three weeks later; the BharatNet length is 8,206 km in one document and 82,000 km in another', 'Investors must estimate the one number that matters, the margin on bid work'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'RVNL AR FY26 (corporate governance report, auditor\'s reports, notes); Q4FY26 and Q1FY27 calls; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: AMBER.** No audit qualification, no pledge and no regulatory action in the sources we read. The amber is for a board short of independent directors, an owner that is also customer and paymaster, and disclosure that leaves out the margin on bid work.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +9-10% a year, margin 4.5-4.8%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue by how the work is won, then one company-level EBITDA margin (RVNL does not disclose margin by type), depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income and finance costs line by line (below), tax at ${AS.taxRate[0]}% and a ${AS.payout[2]}-${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by type of work (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'RVNL Q4FY26 and Q1FY27 calls (bid revenue); Screener.in; GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (consolidated), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income and finance costs: why profit grows less than EBITDA (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Bank interest and joint ventures' share of profit (${AS.treasuryYield[0]}% of opening net treasury of ₹${n0(treStart[0])} / ${n0(treStart[1])} / ${n0(treStart[2])} cr)`, n0(oi26.treasury), ...oiTreasury.map(n0)],
      ['IRFC interest recovered from the Ministry of Railways', n0(oi26.mor), ...morRecovery.map(n0)],
      ['Interest from project companies and on advances, hiring charges, miscellaneous', n0(oi26.rest), ...AS.otherIncome.map((v, i) => n0(v - morRecovery[i]))],
      { hl: true, cells: ['**Other income (Screener basis)**', `**${n0(A.otherIncome[b])}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Finance costs (IRFC interest plus about ₹15 cr)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Other income less finance costs**', `**${n0(net26)}**`, ...netOther.map(v => `**${n0(v)}**`)] },
    ], source: `RVNL AR FY26 (note on other income); GAM Research. FY26: bank interest ₹${n0(OI.bankInterest)} cr and joint-venture share ₹${n0(FY26.jvShare)} cr. Twelve months to June 2026: other income ₹${n0(X.ttm('otherIncome'))} cr, finance costs ₹${n0(X.ttm('interest'))} cr` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (consolidated EPS, ₹)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', ''] },
      [`${PL.broker} (${sd(PL.date)})`, n1(PL.eps.FY27E), n1(PL.eps.FY28E), pc((F.eps[1] / PL.eps.FY28E - 1) * 100)],
    ], source: 'PL Capital (13-Aug-2026): the only broker with published estimates after the Q1FY27 results that we could read' } },
    { callout: `**Where we differ from PL Capital, and from management.** PL assumes revenue growth of about 15% and a 4.2% EBITDA margin; we assume slower growth ({{F.salesGrowth.0|pct}}) and a higher margin ({{F.ebitdaMargin.0|pct}}), and end ${Math.round((1 - F.eps[1] / PL.eps.FY28E) * 100)}% below PL on FY28E EPS. Against management's 15-20% profit growth for FY27 we have {{F.epsGrowth.0|chg}}: the contracting business does recover (EBITDA {{F.ebitdaGrowth.0|chg}}), but the income RVNL earned on its cash in FY26 does not come back while receivables stay high. **Engine limits:** the model holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue, so cash does not rebuild in our numbers (net treasury ₹${n0(TRE0)} cr to ₹{{F.treasury.2|num}} cr); if the Ministry returns to paying on time, other income would be higher than we show. Money put into joint ventures (₹131 cr in FY26) is not modelled.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

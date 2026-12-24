// IRCON report, part 4: Q1FY27 and outlook, earnings quality, ownership (government stake and offer-for-sale risk),
// governance scorecard, forecasts.
const X = require('./IRCON.ctx');
const { C, D, A, F, AS, n0, n1, pc, rup, sd, b, Q1, FY26, BL, YRS, LINES, blSum, SQ, QL, qq, OIP, saEbitda, netOther, TRE0, mcap, ST } = X;
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeBreakup, M = C.management, OH = D.ownership, QS = Q1.standalone, SAL = FY26.standalone, PLE = D.street.plEstimates;
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26'), net26 = A.otherIncome[b] - A.interest[b];
const stakeTo51 = (OH.categoriesPct.promoter - 51) / 100 * mcap;
const PL = ST.find(s => s.broker === 'PL Capital');
const g = (a, z) => n1((a / z - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: the parent grew; the group\'s profit fell 44% on interest, depreciation and joint-venture losses',
  blocks: [
    { p: `Results for the June 2026 quarter came on ${sd(Q1.resultsDate)}. Consolidated revenue was ₹${n0(Q1.revenue)} cr, up ${g(Q1.revenue, Q1.revenuePrev)}%. EBITDA before the joint ventures' share was ₹${n1(Q1.coreEbitdaExJv)} cr (₹${n1(Q1.coreEbitdaExJvPrev)} cr); the joint ventures lost about ₹${n1(-Q1.jvShareDerived)} cr against a ₹${n1(Q1.jvShareDerivedPrev)} cr profit a year earlier (our arithmetic: Ircon-Soma's concession ended in May). Other income fell to ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr), finance costs rose to ₹${n0(Q1.financeCosts)} cr (₹${n1(Q1.financeCostsPrev)} cr) and depreciation to ₹${n1(Q1.depreciation)} cr (₹${n1(Q1.depreciationPrev)} cr) as solar capacity was commissioned. Net profit was ₹${n0(Q1.pat)} cr (EPS ₹${Q1.eps.toFixed(2)}), down ${Math.round((1 - Q1.pat / Q1.patPrev) * 100)}%. The parent alone did better: revenue ₹${n0(QS.revenue)} cr (+${g(QS.revenue, QS.revenuePrev)}%), core margin ${QS.margin}% (${QS.marginPrev}%), net profit ₹${n1(QS.pat)} cr (+${g(QS.pat, QS.patPrev)}%) on higher other income.` },
    { pair: [
      { type: 'column', title: 'Quarterly net profit: ₹224 cr (Q1FY25) to ₹92 cr (Q1FY27)', unit: 'Consolidated net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Other income less finance costs: ₹59 cr (Q1FY25) to −₹20 cr (Q1FY27)', unit: '₹ crore (other income incl. joint-venture share, less finance costs)', x: QL, series: [{ name: 'Net other income', values: SQ.map(q => q.otherIncome - q.interest), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (25-May-2026)', 'GAM', 'Why'], wide: [3], rows: [
      ['Revenue, FY27', rup(G.fy27Revenue), '{{F.salesGrowth.0|pct}} growth', `Q1 grew ${g(Q1.revenue, Q1.revenuePrev)}% on a weak base; the order book fell in the quarter`],
      ['Parent core EBITDA margin', rup(G.standaloneCoreMargin), saEbitda.map((v, i) => `${n1(v / BL[YRS[i]].contract * 100)}%`).join(' / '), `FY26 ${n1(SAL.coreEbitda / SAL.revenue * 100)}%, Q1FY27 ${QS.margin}%`],
      ['Consolidated profit margin, FY27', rup(G.consolPatMargin), `${n1(F.pat[0] / F.sales[0] * 100)}%`, 'Interest and depreciation of the concessions, and joint-venture losses, are now inside group profit'],
      ['Joint ventures\' share of profit', rup(G.jvShare), `₹${OIP.jvShare.map(v => (v < 0 ? '−' : '') + n0(Math.abs(v))).join(' / ')} cr`, `Without Ircon-Soma the joint ventures lost ₹${n1(-C.jvs.exSoma)} cr in FY26 and about ₹${n1(-Q1.jvShareDerived)} cr in Q1FY27`],
      ['Equity into SPVs', rup(G.spvEquity), 'Funded from own cash; lowers interest income', 'Not capex; outside the model\'s capex line'],
      ['Routine capex', rup(G.capex), `₹${AS.capex.map(n0).join(' / ')} cr`, 'FY27E includes the last 100 MW of the solar plant'],
    ], source: 'Ircon Q4FY26 call (25-May-2026); Q1FY27 presentation (12-Aug-2026); GAM Research' } },
    { callout: '**No call after Q1FY27.** Ircon holds analyst calls after the second and fourth quarters only, so the guidance above dates from 25-May-2026. Since then the chairman has retired and Rail Vikas Nigam\'s chairman has taken additional charge; we have no newer statement of targets.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: FY26 profit was flattered by a toll joint venture that has ended and by exchange gains',
  blocks: [
    { bullets: [
      `**Non-recurring income in FY26.** Other income of ₹${n0(FY26.otherIncome)} cr included exchange gains of ₹${n1(OI.exchangeGain)} cr (₹${n1(OI.exchangeGainPrev)} cr in FY25) and a reclassified exchange gain of ₹${n1(OI.exchangeReclass)} cr. The joint ventures' ₹${n1(FY26.jvShare)} cr share of profit included ₹${n1(C.jvs.rows[0][2])} cr from Ircon-Soma Tollway, whose concession ended on 14-May-2026. Together that is about ₹${n0(OI.exchangeGain + OI.exchangeReclass + C.jvs.rows[0][2])} cr of FY26's ₹${n0(A.pbt[b])} cr profit before tax that will not recur.`,
      `**Interest earned on other people's money.** Bank interest was ₹${n1(OI.bankInterestGross)} cr gross, of which ₹${n1(OI.passedToClients)} cr was passed to clients; much of the rest is earned on project funds and advances held before they are paid out. It falls as Ircon puts its own cash into SPVs.`,
      `**Standalone profit is not cleaner.** The parent's other income (₹${n1(SAL.otherIncome)} cr) is higher than the group's (₹${n1(FY26.otherIncome)} cr) because it includes interest and fees from its own subsidiaries. Brokers who value the parent separately should not also add the subsidiaries at book.`,
      `**Hybrid-annuity accounting.** The road subsidiaries book construction revenue and a margin as they build, and then interest on a financial asset (₹${n0(B.hamAsset)} cr at Mar-26); the cash comes years later from the National Highways Authority. Profit arrives before cash.`,
      `**A restatement in a joint venture.** ${rup(C.jvs.restatement.split('. The auditor')[0])}.`,
      `**Emphasis of matter.** The auditor's opinion is unmodified, with an emphasis of matter on Ircon-Soma Tollway and IRSDC, accounted for on a liquidation basis with no impairment seen (Ircon's share of Ircon-Soma's net worth ₹${n1(C.jvs.rows[0][1])} cr at Mar-26; ₹108 cr in PL Capital's later figure).`,
      `**Tax.** ${n1(FY26.tax / FY26.pbt * 100)}% of profit before tax in FY26 and ${Q1.taxRate}% in Q1FY27, when the joint ventures lost money (their share is after tax). We use ${AS.taxRate.join(' / ')}%. Screener's annual tax-rate and payout rows are one column late for Ircon; our build realigns them.`,
      `**Two EBITDA figures.** The company's "core EBITDA" (₹${n1(Q1.coreEbitda)} cr in Q1FY27) includes the joint ventures' share; Screener's operating profit (₹${q1.ebitda} cr) is close to it in recent quarters. We use Screener's series for history and quote the company's figure only where we cite management.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The audit opinion is unmodified and the items above are disclosed. The amber is for profit that ran ahead of cash for four years (operating cash negative in FY23-26), annuity and liquidation-basis accounting that rests on estimates, a restatement in a joint venture, and a FY26 profit that included about ₹225 cr of income that will not recur.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Railways, owns ${OH.categoriesPct.promoter}% (June 2026). Foreign investors hold ${OH.categoriesPct.fii}%, domestic institutions ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFundsMar26}% and insurers ${OH.insuranceMar26}% at March 2026) and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { callout: `**Government stake and the risk of another sale.** The government has sold twice since the 2018 listing: 16% in March 2021 and 8.01% in December 2023. Public shareholding (${n1(100 - OH.categoriesPct.promoter)}%) already meets the 25% minimum, so no sale is required, and we found no announcement of one in the sources we read. But the government could sell ${n1(OH.categoriesPct.promoter - 51)}% and still hold 51%: about ₹${n0(Math.round(stakeTo51 / 100) * 100)} cr at today's price (our arithmetic, not a stated plan). With institutions holding under 7%, a large sale would need buyers who have so far stayed away. A merger with Rail Vikas Nigam was reported in the press; the company said on 25-May-2026 it had no official communication.` },
  { exhibit: { type: 'table', title: 'Holders above 1% (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([nm, p]) => [nm, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price: key moments', head: ['Date', 'Event'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings; PL Capital; Business Today' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an audit committee without quorum all year, five empty board seats, and a chairman borrowed from the closest rival',
  blocks: [
    { verdicts: [
      ['Board and control', 'Weak', rup(M.boardGap), 'Independent oversight was absent in FY26; the owner, which is also the main customer, appoints the board'],
      ['Management', 'Uncertain', rup(`${M.cmd} ${M.directors}.`), 'An interim chairman who runs the closest competitor; two of three functional directors joined in 2025-26'],
      ['Merger talk', 'Open question', rup(M.mergerTalk), 'A merger would change what minority shareholders own; nothing has been announced'],
      ['Pay', 'Strong', 'Directors are paid on government pay scales', 'No pay conflict with minority shareholders'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Clean opinion; liquidation-basis joint ventures and a restatement to follow'],
      ['Related parties', 'Mixed', `${n1(C.profile.singleCustomerPct.FY26)}% of revenue from the controlling shareholder's ministry; ₹${n0(B.ocd)} cr of ${B.ocdRate}% debentures in the solar subsidiary held by its partner; ₹${n0(B.corporateGuarantee)} cr of guarantees for subsidiaries`, 'Terms set by the government or by project agreements, not negotiated by minorities'],
      ['Capital allocation', 'Weak', `₹${n0(FY26.subsidiaries.sumEquity)} cr in subsidiaries that lost money in FY26; dividend ${FY26.dividend.pctOfNetWorth}% of net worth against the 4% guideline`, 'Returns on the concessions are below the cost of their debt so far'],
      ['Guidance and disclosure', 'Weak', 'A 6.1-6.3% FY27 profit margin guided in May; Q1 delivered 4.5%. Two different railway-budget figures on the same call. No call after Q1', 'Investors must rebuild the joint-venture result and the parent\'s margin themselves'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Ircon AR FY26 (corporate governance report, secretarial audit, auditor\'s report); Q4FY26 call; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: RED.** No audit qualification, no pledge and no fraud allegation in the sources we read. The red is for an audit committee that met all year without the required quorum (the secretarial auditor\'s finding), five vacant independent-director seats, an interim chairman who heads a direct competitor, and capital put into loss-making concessions with parent guarantees.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +4-8% a year, EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, below FY26's ₹6.33 throughout`,
  blocks: [
    { p: `We forecast revenue by type, one group EBITDA margin built from the parent's core margin and the subsidiaries' EBITDA, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income and finance costs line by line (below), tax at ${AS.taxRate[0]}-${AS.taxRate[2]}% and a ${AS.payout[2]}-${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by type (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'Ircon AR FY26 (note 26); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (consolidated), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income and finance costs: why profit falls while EBITDA rises (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Other income without exchange gains (bank interest, mutual funds, other interest)', n0(OI.exFx), ...OIP.proper.map(n0)],
      ['Exchange gains', n0(OI.exchangeGain + OI.exchangeReclass), '0', '0', '0'],
      ['Share of joint ventures\' profit (Ircon-Soma ₹111 cr in FY26, ended May-2026)', n0(FY26.jvShare), ...OIP.jvShare.map(n0)],
      { hl: true, cells: ['**Other income (Screener basis)**', `**${n0(A.otherIncome[b])}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Finance costs (subsidiaries\' project loans)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Other income less finance costs**', `**${n0(net26)}**`, ...netOther.map(v => `**${n0(v)}**`)] },
    ], source: `Ircon AR FY26 (note on other income); GAM Research. Twelve months to June 2026: other income ₹${n0(X.ttm('otherIncome'))} cr, finance costs ₹${n0(X.ttm('interest'))} cr` } },
    { exhibit: { type: 'table', title: 'GAM vs PL Capital (the only broker with published estimates after Q1FY27)', head: ['', 'PL FY27E', 'GAM FY27E', 'PL FY28E', 'GAM FY28E'], rows: [
      ['Parent revenue / our contract revenue (₹ cr)', n0(PLE.FY27E.rev), n0(BL.FY27E.contract), n0(PLE.FY28E.rev), n0(BL.FY28E.contract)],
      ['Parent core EBITDA (₹ cr)', n0(PLE.FY27E.ebitda), n0(saEbitda[0]), n0(PLE.FY28E.ebitda), n0(saEbitda[1])],
      ['EPS (₹): PL standalone, GAM consolidated', n1(PL.eps.FY27E), '{{F.eps.0|n2}}', n1(PL.eps.FY28E), '{{F.eps.1|n2}}'],
    ], source: 'PL Capital (13-Aug-2026); GAM Research. The EPS lines are on different bases and are not comparable' } },
    { callout: `**Where we differ.** On the contracting business we are close to PL in FY27E and ${Math.round((1 - BL.FY28E.contract / PLE.FY28E.rev) * 100)}% below on FY28E revenue (PL assumes ₹${n0(PLE.FY28E.inflow)} cr of inflow). The large gap is in EPS and comes from basis: PL forecasts the parent, whose profit includes interest from its subsidiaries (other income ₹${n0(PLE.FY27E.otherIncome)} cr in FY27E); we forecast the group, which bears the subsidiaries' ₹{{F.interest.0|num}} cr of finance costs, their depreciation and the joint ventures' losses. **Engine limits:** the model holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue (Screener counts annuity receivables and construction work in progress as working capital), so net debt grows a little (₹${n0(TRE0)} cr to ₹{{F.treasury.2|num}} cr) and free cash flow is negative; equity put into SPVs and the annuity receivables are not modelled separately.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

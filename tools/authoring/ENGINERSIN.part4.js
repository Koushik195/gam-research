// Engineers India report, part 4: Q1FY27 and outlook, earnings quality, ownership (government stake), governance, forecasts.
const X = require('./ENGINERSIN.ctx');
const { C, D, A, F, AS, n0, n1, n2, pc, rup, b, Q1, FY26, BL, YRS, LINES, MB, blSum, SQ, QL, qq, oiTreasury, treStart, TRE0, mcap, yr, shares, coreF, ST, OB, segProfit } = X;
const G = Q1.guidance, OI = FY26.otherIncome, GV = FY26.governance, OH = D.ownership, QS = Q1.standalone, LU = FY26.lumpy;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const pl = ST.find(s => s.broker === 'PL Capital'), ic = ST.find(s => s.broker === 'ICICI Direct');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: `Q1FY27: revenue −${n1(-(Q1.revenue / Q1.revenuePrev - 1) * 100)}%, EBITDA +${Math.round((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)}%, profit more than doubled with Ramagundam`,
  blocks: [
    { p: `Results for the June 2026 quarter came on ${Q1.resultDate}. Consolidated revenue was ₹${n0(Q1.revenue)} cr (₹${n0(Q1.revenuePrev)} cr): consultancy rose and turnkey fell by a third (parent: consultancy ₹${n0(QS.consultancy)} cr against ₹${n0(QS.consultancyPrev)} cr; turnkey ₹${n0(QS.turnkey)} cr against ₹${n0(QS.turnkeyPrev)} cr). EBITDA was ₹${n0(Q1.ebitda)} cr (${n1(qq('Q1FY27').opm)}% of revenue) against ₹${n0(Q1.ebitdaPrev)} cr, as the mix moved to consultancy and its margin rose to ${n1(qq('Q1FY27').consMargin)}% from ${n1(qq('Q1FY26').consMargin)}%. Profit after tax was ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrev)} cr), EPS ₹${Q1.eps.toFixed(2)}; ₹${n1(Q1.jvShare)} cr of it was the share of Ramagundam (a loss of ₹${n1(-Q1.jvSharePrev)} cr a year earlier). Without that swing profit rose about ${Math.round(((Q1.pat - Q1.jvShare) / (Q1.patPrev - Q1.jvSharePrev) - 1) * 100)}%.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: 'Consolidated revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Quarterly net profit: Q4FY25 and Q3FY26 carry one-offs', unit: '₹ crore', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarters); AR FY26 note 48' },
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (14-Aug-2026)', 'GAM', 'Why'], wide: [3], rows: [
      ['Revenue, FY27', rup(G.revenueFY27), '₹{{F.sales.0|num}} cr ({{F.salesGrowth.0|chg}})', `Q1 fell; guidance needs about ${Math.round(((4200 - QS.turnover) / (3849.85 - QS.turnoverPrev) - 1) * 100)}% growth in the other nine months (standalone). FY26's base includes the ₹227 cr one-off`],
      ['Revenue, FY28', rup(G.revenueFY28), '₹{{F.sales.1|num}} cr', 'Needs a turnkey recovery that the order book does not yet show'],
      ['Margins', rup(G.margins), `Consultancy ${MB.consMargin[0]}%, turnkey ${MB.turnMargin[0]}%; EBITDA {{F.ebitdaMargin.0|pct}}`, `Our EBITDA margin is before other income; management's "operating margin" figure is not on the same basis`],
      ['Order inflow, FY27', rup(G.inflowFY27), 'Not modelled directly', `₹${n0(Q1.inflowYtdMidAug)} cr by mid-August`],
      ['Write-backs', rup(G.writeBacks), 'None', 'Consistent'],
      ['Ramagundam', rup(G.rfcl), `Share of profit ₹${OB.rfclShare.join(' / ')} cr`, 'Q1 alone was ₹43 cr; a single urea plant has stoppages'],
      ['Middle East', rup(G.middleEast), 'In our bear case', ''],
    ], source: 'Q1FY27 call (14-Aug-2026); Q4FY26 call (22-May-2026); GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: three kinds of profit that are not the core business',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to core EPS (₹ per share)', head: ['', ...L5], rows: [
      ['Reported EPS', ...L5.map(l => yr(l).eps.toFixed(2))],
      ['less share of Ramagundam', ...L5.map(l => n2(-yr(l).jvShare / 56.204))],
      ['less Numaligarh dividend', ...L5.map(l => n2(-yr(l).nrlDividend / 56.204))],
      ['less lumpy contract items after tax', ...L5.map(l => n2(-yr(l).lumpyPreTax * (1 - 0.2517) / 56.204))],
      { hl: true, cells: ['**Core EPS before lumpy items**', ...L5.map(l => `**${yr(l).coreEpsBefore.toFixed(2)}**`)] },
    ], source: 'Screener.in; AR FY22, FY24, FY26 (joint-venture share, other-income note, note 48); GAM arithmetic (56.204 crore shares; lumpy items taxed at 25.17%; no tax taken off the dividend, our inference from the tax charge)' } },
    { bullets: [
      `**Provision write-backs.** ${rup(LU.turnkeyWhat)}. Management calls such releases "routine practice"; we treat this one as non-recurring because of its size and because management expects none in FY27.`,
      `**Change orders booked before the client agrees.** ${rup(LU.variableWhat)}. ${rup(LU.hrrlClaim)}. The auditor's emphasis of matter does not qualify the opinion, but ₹86 cr is 15% of FY25 profit.`,
      `**Receivables provisions rising.** The allowance against receivables rose from ₹${n0(FY26.balance.receivablesAllowancePrev)} cr to ₹${n0(FY26.balance.receivablesAllowance)} cr in FY26; unbilled revenue rose ${Math.round((FY26.balance.unbilledRevenue / FY26.balance.unbilledRevenuePrev - 1) * 100)}% to ₹${n0(FY26.balance.unbilledRevenue)} cr on revenue growth of ${n1(A.salesGrowth[b])}%.`,
      `**Other income is real but rate-sensitive.** ₹${n0(OI.total)} cr in FY26: bank interest ₹${n0(OI.bankInterest)} cr, Numaligarh dividend ₹${n0(OI.nrlDividend)} cr, rent ₹${n0(OI.rent)} cr, employee-loan interest ₹${n0(OI.employeeLoanInterest)} cr, exchange gains ₹${n0(OI.forex)} cr, fund gains ₹${n0(OI.mutualFundGains)} cr.`,
      `**Tax.** FY26 tax of ₹${n0(FY26.tax)} cr was ${n1(FY26.tax / FY26.pbt * 100)}% of profit before tax; the Ramagundam share is already after tax and the dividend appears to be offset by the dividend paid out (our inference), so the rate on the rest is about 25%.`,
    ] },
    { callout: `**Accounting flag: AMBER.** The audit opinion is unmodified (two emphasis-of-matter paragraphs). The amber is for profit that depends on when provisions are released and when change orders are recognised, which management controls, and for a FY25-26 record in which these items were ${Math.round(yr('FY25').lumpyPreTax / FY26.pbtPrev * 100)}% and ${Math.round(yr('FY26').lumpyPreTax / FY26.pbt * 100)}% of profit before tax.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Petroleum and Natural Gas, owns ${OH.categoriesPct.promoter}% (June 2026); no other holder had 5% or more at March 2026 (AR FY26 note 17). Domestic institutions hold ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFundsPct}% according to PL Capital), foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { callout: `**Government stake.** At ${OH.categoriesPct.promoter}% the government is just above the 51% it needs to keep EIL a government company, so a large sale is unlikely without a policy change; we found no announcement of one. The same owner appoints the board, owns most of the clients and sets the dividend rule. Minority holders benefit from steady dividends and access to public-sector work, and bear slow board appointments.` },
  { exhibit: { type: 'table', title: 'The share price since April 2021', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: government-run, clean audits, a board short of independent directors and a four-month gap at the top',
  blocks: [
    { verdicts: [
      ['Board and control', 'Weak', rup(`${GV.board}. ${GV.nonCompliance}. ${GV.newIndependents}.`), 'The owner fills seats slowly; new appointments in August 2026 help'],
      ['Management', 'Adequate', rup(`${GV.cmd}. CFO: ${GV.cfo}.`), 'Career engineers; continuity from inside the company'],
      ['Audit and accounts', 'Adequate', rup(GV.auditor), 'Read the emphasis-of-matter paragraphs each year'],
      ['Related parties', 'Mixed', 'The controlling shareholder\'s companies are the main clients; Ramagundam and Numaligarh are partnerships with other government companies', 'Inherent in what EIL is'],
      ['Capital allocation', 'Adequate', `Payout ${FY26.dividend.payoutOfStandalonePct}% of standalone FY26 profit; buybacks in 2017 and 2021; ₹${n0(FY26.rfcl.eilCost)} cr into Ramagundam and ₹${n0(FY26.nrl.cost)} cr into Numaligarh`, 'Cash is returned steadily; investments are in client industries'],
      ['Guidance and disclosure', 'Adequate', 'Order book, segment results and inflow disclosed each quarter; margin guidance moved between calls (20-25%, then 24-25%)', 'Good segment disclosure; one-offs explained in notes rather than up front'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, directors\' report, auditor\'s report); Q1FY27 call; GAM Research' },
    { callout: '**Governance flag: AMBER.** No audit qualification, no pledge and no regulatory action against the company in what we read. The amber is for a board that the annual report itself says "is not in conformity with SEBI (Listing Regulations)", a chairman\'s post held as an additional charge by a ministry official from March to June 2026, and profit items whose timing management controls.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +{{F.salesGrowth.0|pct}} then +{{F.salesGrowth.1|pct}}; core EPS ₹${n2(coreF[0])} / ${n2(coreF[1])} / ${n2(coreF[2])}`,
  blocks: [
    { p: `We forecast revenue by segment, then segment margins less unallocated costs, which give one company-level EBITDA margin (before other income). Depreciation is ${AS.depRateOnGrossBlock}% of gross block. Other income is built from interest on cash, the Numaligarh dividend, the Ramagundam share and other items; tax is ${AS.taxRate.join('% / ')}% of profit before tax (25.17% on the rest); payout ${AS.payout[0]}%. No lumpy items are forecast. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build (₹ crore, consolidated)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Consultancy segment profit', n0(FY26.segments.consultancyProfitPrev), n0(FY26.segments.consultancyProfit), ...segProfit.map(s => n0(s.cons))],
      ['Turnkey segment profit', n0(FY26.segments.turnkeyProfitPrev), n0(FY26.segments.turnkeyProfit), ...segProfit.map(s => n0(s.turn))],
      ['Unallocated costs', n0(-FY26.segments.unallocablePrev), n0(-FY26.segments.unallocable), ...MB.unallocated.map(v => n0(-v))],
      { hl: true, cells: ['**EBITDA (segments + depreciation − unallocated)**', `**${n0(A.ebitda[b - 1])}**`, `**${n0(A.ebitda[b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
    ], source: 'AR FY26 note 47; Screener.in; GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: what is in it (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest on deposits and liquid funds', n0(OI.bankInterest + OI.mutualFundGains), ...OB.deposits.map(n0)],
      ['Numaligarh dividend', n0(OI.nrlDividend), ...OB.nrlDividend.map(n0)],
      ['Share of Ramagundam profit', n0(FY26.jvShare), ...OB.rfclShare.map(n0)],
      [`= treasury yield ${AS.treasuryYield.join('% / ')}% on opening treasury of ₹${treStart.map(n0).join(' / ')} cr`, '', ...oiTreasury.map(n0)],
      ['Rent, employee-loan interest, exchange and other', n0(A.otherIncome[b] - OI.bankInterest - OI.mutualFundGains - OI.nrlDividend - FY26.jvShare), ...AS.otherIncome.map(n0)],
      { hl: true, cells: ['**Other income (Screener basis)**', `**${n0(A.otherIncome[b])}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: `AR FY26 (note 25, joint-venture note); GAM Research. Four quarters to June 2026: ₹${n0(X.ttm('otherIncome'))} cr` } },
    { exhibit: { type: 'table', title: 'GAM vs the street', head: ['', 'FY27E revenue (₹ cr)', 'FY28E revenue (₹ cr)', 'FY27E EPS (₹)', 'FY28E EPS (₹)'], rows: [
      [`PL Capital (${X.sd(pl.date)})`, n0(pl.fy27Sales), n0(pl.fy28Sales), n2(pl.fy27Eps), n2(pl.fy28Eps)],
      [`ICICI Direct (${X.sd(ic.date)}; revenue standalone)`, n0(ic.fy27Sales), n0(ic.fy28Sales), n2(ic.fy27Eps), n2(ic.fy28Eps)],
      { hl: true, cells: ['**GAM**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**'] },
    ], source: 'PL Capital Q1FY27 update (15-Aug-2026); ICICI Direct Q1FY27 update (18-Aug-2026); GAM Research' } },
    { callout: `**Where we differ.** Our FY27E EPS is in line with ICICI Direct and ${Math.round((1 - F.eps[0] / pl.fy27Eps) * 100)}% below PL Capital; for FY28E we are ${Math.round((1 - F.eps[1] / pl.fy28Eps) * 100)}% below PL and ${Math.round((1 - F.eps[1] / ic.fy28Eps) * 100)}% below ICICI Direct, because we assume revenue of ₹{{F.sales.1|num}} cr against management's ₹5,000 cr target: the turnkey book does not support it yet. FY27E EPS growth looks flat ({{F.epsGrowth.0|chg}}) because FY26 included the ₹214 cr one-off; core EPS grows ${pc((coreF[0] / yr('FY26').coreEpsBefore - 1) * 100)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

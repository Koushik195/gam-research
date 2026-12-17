// Prime Focus report, part 4: latest quarter and what management says, earnings quality, ownership, governance, forecasts.
const X = require('./PFOCUS.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc, Q1, FY26, BAL, YRS, sh, price, E28, cagr } = X;
const G = C.governance, CAP = C.capital, OH = D.ownership, K = C.kpis, seg = AS.segments[0];
const r0 = a => a.map(v => n0(v)), chg = (a, c) => pc((a / c - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Latest quarter & outlook', kicker: 'Q1FY27', title: 'Q1FY27: revenue +24% and a flat margin, but a loss after the ₹71 cr insolvency settlement; management gives no numerical guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(Q1.revenuePy), n0(Q1.revenue), chg(Q1.revenue, Q1.revenuePy)], ['Employee cost', n0(Q1.employeeCostPy), n0(Q1.employeeCost), chg(Q1.employeeCost, Q1.employeeCostPy)],
      ['Operating EBITDA', n0(Q1.ebitdaPy), n0(Q1.ebitda), chg(Q1.ebitda, Q1.ebitdaPy)], ['EBITDA margin', Q1.marginPyPct + '%', Q1.marginPct + '%', '–'],
      ['Depreciation', n0(Q1.depPy), n0(Q1.dep), chg(Q1.dep, Q1.depPy)], ['Finance costs', '114', n0(Q1.financeCost), chg(Q1.financeCost, 114)],
      ['Exceptional items', '–', n0(Q1.exceptional).replace('-', '−'), '–'], ['Profit before tax', '164', n1(Q1.pbt).replace('-', '−'), '–'],
      { hl: true, cells: ['**Profit to owners**', '62', `**${n0(Q1.patOwners).replace('-', '−')}**`, '–'] }, ['EPS (₹); before exceptional items', '–', `${n2(Q1.eps).replace('-', '−')}; ${n2(Q1.epsBeforeExceptional)}`, '–'],
    ], source: 'Q1FY27 results and presentation (6-Aug-2026); Screener.in for Q1FY26 finance cost, pre-tax profit and profit to owners. Q1FY26 pre-tax profit included ₹167 cr of other income (its nature not checked)' } },
    { p: `The operating line was sound: revenue ₹${n0(Q1.revenue)} cr (+${Math.round(Q1.growthPct)}%), EBITDA ₹${n0(Q1.ebitda)} cr. Below it, depreciation rose 35% as last year's equipment and software spending came through, and the company charged ₹${n1(Q1.settlementCharge)} cr for the settlement that ended the insolvency case. Before exceptional items, profit for shareholders was about ₹24 cr, or ₹${n2(Q1.epsBeforeExceptional)} a share, in a quarter with 24% revenue growth. That shows how little of each rupee of EBITDA reaches the shareholder at today's level of debt and depreciation.` },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'What was said', 'Where'], wide: [1], rows: [
      ['Order book', K.orderBookNote.replace(/ \(q1deck.*\)$/, ''), 'Presentations, 6-Aug and 29-Sep-2026'],
      ['Seasonality', 'The fourth quarter "is typically the biggest quarter of the year".', 'Q1FY27 presentation'],
      ['Costs', 'Personnel cost rose 29%, "driven by headcount scale up across geographies to deliver marquee projects such as Ramayana 1 and Dune 3".', 'Q1FY27 presentation'],
      ['Working capital', 'The FY26 outflow "is primarily towards content investments" and "is expected to significantly come down over the next twelve months driven by the release and monetisation of such key projects".', 'Q4FY26 presentation, 29-May-2026'],
      ['Debt', '"Raised a new 3-year term loan and 3-year revolving credit facility (RCF) in Q1FY27 to refinance existing debt and for use towards general corporate purposes."', 'Presentation, 29-Sep-2026'],
      ['Equity', 'Enabling approval sought to raise up to ₹3,000 cr.', 'Board outcome, 4-Sep-2026'],
    ], source: 'Company presentations and filings. The company has held no earnings call with a published transcript since 2017, and gives no revenue or margin guidance' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: four things make the reported profit softer than it looks',
  blocks: [
    { exhibit: { type: 'table', title: 'What to adjust for in your own mind', head: ['Item', 'The facts', 'Why it matters'], wide: [1, 2], rows: [
      ['Revenue not yet billed', `Unbilled revenue ₹${n0(BAL.FY26.unbilledCurrent + BAL.FY26.unbilledNonCurrent)} cr at Mar-2026 (57% of revenue), up ₹${n0(BAL.FY26.unbilledCurrent + BAL.FY26.unbilledNonCurrent - BAL.FY25.unbilledCurrent - BAL.FY25.unbilledNonCurrent)} cr in the year; trade receivables only ₹${n0(BAL.FY26.receivables)} cr.`, 'Revenue is recognised as work is done, on the company\'s estimate of progress. About half of the unbilled amount is the Ramayana-related customer.'],
      ['Software capitalised', `₹${n0(FY26.capitalisedSoftware)} cr of internally developed software was added to assets in FY26 (₹${n0(FY26.capitalisedSoftwarePy)} cr in FY25).`, `Equal to ${Math.round(FY26.capitalisedSoftware / FY26.ebitda * 100)}% of FY26 EBITDA. It is a cash cost that does not pass through EBITDA; in FY25 ₹176 cr of older software was written off.`],
      ['Exceptional items most years', 'Screener shows exceptional items in seven of the last eight years (a gain in one): −₹180 cr in FY22, −₹372 cr in FY25, −₹65 cr in Q1FY27 alone.', 'Items that recur are a cost of the business. "Profit before exceptional items" has overstated what shareholders kept.'],
      ['Incentives and currency', `Government incentives of ₹${n0(C.revenueMix.FY26.incentives)} cr are inside FY26 revenue and EBITDA. A foreign-exchange gain of ₹${n0(FY26.fxGain)} cr is outside EBITDA but inside profit: equal to a third of FY26 profit to owners.`, 'Incentives depend on foreign governments\' budgets; the currency gain can reverse.'],
      ['EPS and the share count', `The audited FY26 EPS is ₹${n2(FY26.epsBasic)}, on a weighted ${n1(FY26.weightedShares)} cr shares. ${n1(sh)} cr shares are now in issue.`, `On today's count FY26 EPS is ₹${n2(A.eps[X.b])}; we use that throughout.`],
    ], source: 'AR FY26 (PDF p304-305, p330, p346-352); Q1FY27 results; Screener.in schedules' } },
    { callout: `**Auditor.** M S K A & Associates LLP has audited the company since September 2023. We found no qualification in the FY26 report (28-May-2026) or the Q1FY27 review; the report notes exceptions in the audit trail (edit log) of some accounting software. We did not extract the key audit matters, which is a gap in our work. We rate accounting **amber, close to red**: nothing we read is wrong, but an unusually large part of the profit rests on estimates.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.history.replace(/\bRs(?=\d)/g, '₹')}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (30-Jun-2026)', head: ['Holder', 'Type', '% of shares'], rows: [...OH.promoters.map(h => [h[0], 'Promoter', h[1].toFixed(2) + '%']), ...OH.public.map(h => [h[0], 'Public (non-promoter)', h[1].toFixed(2) + '%']), ['Mutual funds (10 schemes)', 'Institution', OH.categoriesPct.mf.toFixed(2) + '%'], ['Foreign portfolio investors', 'Institution', OH.categoriesPct.fii.toFixed(2) + '%']], source: 'Shareholding pattern filed 17-Jul-2026' } },
  { callout: `**What the register tells you.** ${OH.note} No promoter shares are pledged; ${OH.lockedIn} are locked in. Novator, the largest outside holder with ${OH.public[0][1]}%, came in through the swap at ₹120. With so few institutions and ${n0(OH.shareholders)} shareholders in all, the share price is set by a small free float.` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: the company said no money was ever lent, then paid ₹408 cr to end an insolvency case; control of Brahma is being handed to its founder',
  blocks: [
    { h: 'The insolvency episode' },
    { p: `${G.insolvency.facts.replace(/\bRs(?=\d)/g, '₹')}` },
    { p: `On 7-May-2026 the company told the exchanges that it "has consistently maintained, and continues to maintain, that no amount was ever disbursed by the Petitioner to the Company under the Loan Agreement in question". Nine weeks later it agreed to pay ₹408 cr. Both can be true (a settlement is not an admission), but investors learned of a ₹354-408 cr liability from a tribunal order, not from the company's earlier accounts as far as we could see. We did not check every earlier annual report for a contingent-liability note, so we state this as our reading and not as a finding.` },
    { h: 'Capital raising and related parties' },
    { bullets: [
      `**The 2025 share issue.** ${n1(CAP.preferential.shares)} cr shares were issued at ₹${CAP.preferential.price} in September 2025, ${n1(CAP.preferential.swapShares)} cr of them in exchange for DNEG shares. The secretarial audit report records that the NSE "issued an Advisory Letter for non-compliance" with a lock-in rule by one allottee, Chartered Finance and Leasing Ltd, which had bought 22,000 shares before the allotment; the company says "the trade was inadvertently executed by a broker". The matter is small; we record it because it is in the audit report.`,
      `**Pay and loans.** ${G.pay.replace(/\bRs(?=\d)/g, '₹').replace(/ \(ar26.*\)$/, '')}`,
      `**Board.** ${G.board.replace(/ \(ar26.*\)$/, '')}`,
      `**Pledges and guarantees.** ${G.pledge.replace(/ \(ar26 PDF p368\)/, '')}`,
      `**Brahma AI.** ${C.brahma.wording}`,
    ] },
    { callout: '**Our rating: amber, with one red item.** The red item is disclosure around the insolvency claim. The ambers are the layered structure with outside holders at two levels, the size of balances with a film the group itself produces, the chief executive\'s pay (about 10% of profit to owners) alongside his absence from half the board meetings, and the proposal to give up control of Brahma. We do not change the multiple for governance; the house method has no such adjustment. We say it so the reader can.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +${Math.round(cagr(A.sales[X.b], F.sales[2], 3))}% a year, margin held at ${seg.marginPct[1]}%; EPS reaches only ₹${n1(F.eps[2])} by FY29E because debt does not fall`,
  blocks: [
    { p: 'The company reports one segment, so we forecast one line: revenue and operating EBITDA. Below EBITDA we forecast depreciation on the asset base, finance costs, other income, and one rate for tax and the outside holders\' share together, so that net profit is what belongs to Prime Focus shareholders. Brahma AI stays consolidated in our numbers because its deal had not completed on 30-Sep-2026; technology is 6% of revenue. Every assumption and its reason is in the Assumptions sheet of the Excel model.' },
    { exhibit: { type: 'table', title: 'Build-up (₹ crore)', head: ['', 'FY25', 'FY26', ...YRS], rows: [
      ['Revenue', n0(A.sales[10]), n0(A.sales[11]), ...r0(F.sales)], ['growth', pc(A.salesGrowth[10]), pc(A.salesGrowth[11]), ...seg.growth.map(g => pc(g))],
      { hl: true, cells: ['**Operating EBITDA**', `**${n0(A.ebitda[10])}**`, `**${n0(A.ebitda[11])}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] }, ['EBITDA margin', n1(K.ebitdaMarginCo.FY25) + '%', n1(K.ebitdaMarginCo.FY26) + '%', ...seg.marginPct.map(m => n1(m) + '%')],
      ['Depreciation', n0(A.dep[10]), n0(A.dep[11]), ...r0(F.dep)], ['Finance costs', n0(A.interest[10]), n0(A.interest[11]), ...r0(AS.interest)],
      ['Other income, FX and exceptional items', n0(A.otherIncome[10]).replace('-', '−'), n0(A.otherIncome[11]), ...AS.otherIncome.map(v => n0(v).replace('-', '−'))],
      ['Profit before tax', n0(A.pbt[10]).replace('-', '−'), n0(A.pbt[11]), ...r0(F.pbt)], ['Tax and outside holders\' share (% of pre-tax profit)', '–', '34%', ...AS.taxRate.map(t => t + '%')],
      { hl: true, cells: ['**Profit to owners**', `**${n0(A.pat[10]).replace('-', '−')}**`, `**${n0(A.pat[11])}**`, ...F.pat.map(v => `**${n0(v)}**`)] }, ['EPS (₹), on 77.9 cr shares from FY26', n1(A.eps[10]).replace('-', '−'), n2(A.eps[11]), ...F.eps.map(v => n2(v))],
      ['Capex incl. lease renewals', n0(A.capex[10]), n0(A.capex[11]) + ' (+190 leases)', ...r0(F.capex)], ['Increase in working capital', n0(-A.wcChange[10]), n0(-A.wcChange[11]), ...r0(F.owcChange)], ['Net debt at year end (incl. leases)', n0(A.netDebt[10]), n0(A.netDebt[11]), ...F.treasury.map(v => n0(-v))],
    ], source: 'Screener.in; AR FY26; GAM estimates. FY25 EPS is on 30 cr shares. FY26 tax and outside holders: (334 − 219) ÷ 334; outside holders owned 41% of DNEG until September 2025' } },
    { exhibit: { type: 'table', title: 'Why each driver', head: ['Driver', 'Assumption', 'Reason'], wide: [2], rows: [
      ['Revenue growth', seg.growth.map(g => `+${g}%`).join(' / '), seg._why], ['EBITDA margin', seg.marginPct.map(m => `${m}%`).join(' / '), seg._marginWhy],
      ['Capex', r0(AS.capex).join(' / '), AS._capexWhy], ['Finance costs', r0(AS.interest).join(' / '), AS._interestWhy], ['Tax and minorities', AS.taxRate.map(t => t + '%').join(' / '), AS._taxWhy],
      ['Working capital', `${Math.round(F.owcPct)}% of revenue`, 'Held at the March 2026 share of revenue: new projects replace Ramayana. Management expects a release; we wait to see it.'],
    ].map(r => r.map(c => String(c).replace(/\bRs(?=\d)/g, '₹'))), source: 'GAM estimates (assumptions.json)' } },
    { callout: `**No street numbers to compare with.** We found no broker forecast dated on or before 30-Sep-2026. The test we can offer is the company's own record: our FY28E EBITDA of ₹${n0(F.ebitda[1])} cr is ${Math.round((F.ebitda[1] / A.ebitda[X.b] - 1) * 100)}% above the FY26 record and ${n1(F.ebitda[1] / A.ebitda[8])} times the pre-strike peak of FY23. Sep-28E EBITDA, the figure our valuation uses, is ₹${n0(E28)} cr.` },
  ],
};
module.exports = { guidance, quality, ownership, governance, forecasts };

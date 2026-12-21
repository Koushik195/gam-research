// NCC report, part 4: Q1FY27 and outlook, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./NCC.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, blSum, sd, Q1, FY26, GD, avgGD, intParts } = X;
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeBreakup, J = Q1.jjm;
const q0 = SQ.find(q => q.q === 'Q1FY26');
const NAME = { buildings: 'Buildings', transport: 'Transportation', water: 'Water & environment', electrical: 'Electrical (T&D)', irrigation: 'Irrigation', mining: 'Mining' };
const lc = s => rup(s.charAt(0).toLowerCase() + s.slice(1));
const owed = Q1.unbilled + Q1.retention + Q1.tradeReceivables;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +12% after four falling quarters, margin 9.0%, profit flat; guidance is back',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, standalone)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(Q1.revenuePrev), n0(Q1.revenue), pc((Q1.revenue / Q1.revenuePrev - 1) * 100)],
      ['EBITDA', n0(Q1.ebitdaPrev), n0(Q1.ebitda), pc((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)],
      ['EBITDA margin', `${n1(Q1.ebitdaMarginPrev)}%`, `${n1(Q1.ebitdaMargin)}%`, 'flat'],
      ['Finance costs', n0(Q1.interestPrev), n0(Q1.interest), pc((Q1.interest / Q1.interestPrev - 1) * 100)],
      ['Depreciation', n0(Q1.depreciationPrev), n0(Q1.depreciation), pc((Q1.depreciation / Q1.depreciationPrev - 1) * 100)],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.patPrev)}**`, `**${n0(Q1.pat)}**`, `**${pc((Q1.pat / Q1.patPrev - 1) * 100)}**`] },
      ['Order inflow (consolidated)', n0(Q1.orderInflowPrev), n0(Q1.orderInflow), pc((Q1.orderInflow / Q1.orderInflowPrev - 1) * 100)],
      ['Net debt (company definition)', n0(Q1.netDebtPrev), n0(Q1.netDebt), pc((Q1.netDebt / Q1.netDebtPrev - 1) * 100)],
      ['Receivable days', Q1.recvDaysPrev, Q1.recvDays, `−${Q1.recvDaysPrev - Q1.recvDays} days`],
      ['Net working capital (days)', q0.nwcDays, Q1.wcDays, `−${q0.nwcDays - Q1.wcDays} days`],
    ], source: 'NCC Q1FY27 results and presentation (6-Aug-2026); call (7-Aug-2026); Screener.in (standalone quarter)' } },
    { bullets: [
      `**What changed.** States began paying for water work. NCC collected ₹${n0(J.collectedQ1)} cr of Jal Jeevan Mission dues in the quarter and ₹${n0(J.collectedJuly)} cr in July; ₹${n0(J.totalReceivableAndUnbilled)} cr of receivables and unbilled revenue remained at June 2026 (₹${n0(J.upOutstanding)} cr of it billed to Uttar Pradesh). ${J.note}. Profit did not grow with revenue because depreciation rose 23%, other income fell and the tax rate was ${Q1.taxRate}% against 21%.`,
      `**Guidance.** Revenue growth: ${lc(G.revenueGrowth)}. ${rup(G.margin)}. Order inflow: ${lc(G.orderInflow)}. Capex: ${lc(G.capex)}. ${rup(G.fy28)}.`,
      `**Debt.** Standalone gross debt was ₹${n0(Q1.grossDebt)} cr and net debt ₹${n0(Q1.netDebt)} cr at June 2026, up from ₹${n0(B.grossDebt)} cr and ₹${n0(B.netDebt)} cr at March. ${rup(G.debt)}. Net debt peaked at ₹2,846 cr in December 2025.`,
      `**BharatNet.** ${rup(Q1.bharatNet.note)}. ₹${n0(Q1.bharatNet.executedToDate)} cr has been executed and ₹${n0(Q1.bharatNet.balanceOrder)} cr remains. An analyst on the call asked whether the contract would lose money at present cable prices; management did not rule it out.`,
      `**Smart meters (subsidiaries).** ${rup(C.q1fy27.smartMeters)}.`,
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (Aug-2026)', 'GAM FY27E', 'Why'], wide: [3], rows: [
      ['Revenue growth', '8-10%', '{{F.salesGrowth.0|pct}}', 'Q1 grew 12% and the next two quarters have weak bases (−16%, −13%); we take the top of the range'],
      ['EBITDA margin', '8.5-9.0%', '{{F.ebitdaMargin.0|pct}}', 'Q1 was 9.0%; FY26 was 8.3%; BharatNet cable prices are a risk to the top of the range'],
      ['Capex', '₹500 cr', `₹${n0(F.capex[0])} cr`, 'As budgeted; ₹170 cr spent in Q1'],
      ['Gross debt, Mar-27', 'Stable or modestly lower than ₹2,410 cr', `₹${n0(GD[1])} cr`, 'Our engine keeps working capital at FY26\'s share of revenue, so debt rises with revenue (see forecasts)'],
      ['Finance costs', 'About the same share of revenue', `₹${n0(F.interest[0])} cr (${n1(F.interest[0] / F.sales[0] * 100)}% of revenue)`, `FY26 was ₹${n0(FY26.financeCosts)} cr, ${n1(FY26.financeCosts / FY26.revenue * 100)}%; Q1FY27 ₹${n0(Q1.interest)} cr, ${n1(Q1.interest / Q1.revenue * 100)}%`],
    ], source: 'NCC Q1FY27 call (7-Aug-2026); PL Capital (8-Aug-2026) for the debt comment; GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: profit is booked well before the cash arrives',
  blocks: [
    { bullets: [
      `**Revenue runs ahead of bills.** NCC books revenue as work is done, on its estimate of cost to complete. Unbilled revenue was ₹${n0(B.unbilled)} cr at March 2026 (₹${n0(B.unbilledPrev)} cr a year earlier, on lower revenue) and ₹${n0(Q1.unbilled)} cr at June 2026. With retention (₹${n0(Q1.retention)} cr) and receivables (₹${n0(Q1.tradeReceivables)} cr), clients owed ₹${n0(owed)} cr, ${n1(owed / B.netWorth)} times net worth. The allowance for expected credit loss on unbilled revenue is ₹${n0(B.unbilledEcl)} cr, about 2% of it.`,
      `**The auditor's key matter is the same.** S R Batliboi & Associates (EY network) gave an unmodified opinion and named the recoverability of trade receivables and contract assets as the key audit matter.`,
      `**Cash flow looks better than it is.** Cash from operations was ₹${n0(A.cfo[b - 2])} cr, ₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr in FY24-26 against net profit of ₹${n0(A.pat[b - 2])} cr, ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr. But that is before finance costs of ₹595 cr, ₹653 cr and ₹645 cr, and FY26 was helped by client advances rising from ₹${n0(B.mobilisationAdvancePrev)} cr to ₹${n0(B.mobilisationAdvance)} cr. Those advances are borrowed money: most carry interest and are repaid out of future bills.`,
      `**Other income leans on subsidiaries.** FY26 other income of ₹${n0(FY26.otherIncome)} cr included ₹${n0(OI.dividend)} cr of dividends from subsidiaries (₹${n0(OI.dividendPrev)} cr in FY25) and a ₹${n1(OI.buybackProfit)} cr profit on a subsidiary's share buyback. Together that is ${Math.round((OI.dividend + OI.buybackProfit) / FY26.pbt * 100)}% of profit before tax. We assume ₹${n0(AS.otherIncome[0])} cr of other income in FY27E.`,
      `**Write-downs recur below the line.** ${rup(FY26.exceptionalNote)}. Screener shows FY26 other income as ₹151 cr because it nets these ₹54.65 cr of exceptional items; profit is the same.`,
      `**Tax.** The FY26 tax charge was ${FY26.taxRate}% of profit before tax, helped by tax-free dividends from subsidiaries and earlier-year items; Q1FY27 was ${Q1.taxRate}%. We use ${AS.taxRate[0]}%. Disputed tax demands not provided for were ₹${n0(B.contingentTax)} cr.`,
      `**Three measures of net debt.** The company deducts only cash (₹${n0(B.netDebt)} cr at March 2026). Screener's cash line includes margin-money deposits with banks (₹1,086 cr). Our model also counts ₹${n0(B.investments)} cr of investments in subsidiaries as a financial asset (₹219 cr). We label each use.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The audit opinion is clean and nothing in the notes suggests misstatement. The amber is structural: a third of a year\'s revenue is unbilled, the allowance against it is thin, and reported profit depends on government clients certifying and paying work already booked.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Raju family and its companies own ${n1(OH.categoriesPct.promoter)}% (June 2026), a small stake for a promoter-run company. Domestic institutions hold ${OH.categoriesPct.dii}% (mutual funds were ${OH.mutualFundsMar26}% at March 2026), foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders above 5% (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([n, p]) => [n, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price since April 2021', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const M = C.management;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run board with a small stake and large pay; accounts are clean',
  blocks: [
    { verdicts: [
      ['Board and control', 'Adequate', rup(`${M.board}. Chairman: ${M.chairman}.`), 'An independent chairman, but five family executives sit on the board'],
      ['Management', 'Adequate', rup(`${M.md}; ${M.executives}. CFO: ${M.cfo}.`), 'Experienced builders; succession stays in the family'],
      ['Pay', 'Weak', rup(M.kmpPay), 'High against a 23% stake and a return on equity of 8%'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Clean opinion; the risk is in unbilled revenue (see earnings quality)'],
      ['Capital allocation', 'Mixed', 'Debt was cut and non-core assets sold in FY16-20; since FY24 equity has gone into smart meters (₹460 cr), a tunnel-boring machine and mining equipment; payout about 24%', 'Capital-heavy projects again, at a time working capital is stretched'],
      ['Subsidiaries', 'Weak', 'An investment in a subsidiary impaired in FY25 (₹38.63 cr) and a loan to the Oman subsidiary provided for in FY26 (₹21.50 cr); loans to group companies ₹' + n0(B.loansGroup) + ' cr at Mar-2026', 'Small sums, but they repeat'],
      ['Guidance and disclosure', 'Weak', 'Guidance withdrawn in Nov-2025 and withheld in Feb and May-2026; restored on 6-Aug-2026. No standalone revenue or margin by division', 'Investors had no numbers to work with for three quarters'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'NCC AR FY26 (corporate governance report, remuneration annexure, notes 4 and 40); Q4FY26 and Q1FY27 calls; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: AMBER.** We found no audit qualification and no pledge of promoter shares in the sources we read. The amber is for family pay that is large against the family\'s stake and the company\'s returns, repeated write-downs on overseas and group investments, and nine months without guidance.' },
  ],
};

const SE = X.withEps, I26 = FY26.financeBreakup, loan26 = I26.termLoans + I26.wcLoans;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +9% then 11-13%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, below the street`,
  blocks: [
    { p: `We forecast standalone revenue division by division from the order book and what each division did in FY26 and Q1FY27, then one company-level EBITDA margin, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income of ₹${n0(AS.otherIncome[0])}-${n0(AS.otherIncome[2])} cr, finance costs in two parts (below), tax at ${AS.taxRate[0]}% and a ${AS.payout[1]}-${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by division (₹ crore)', head: ['', 'FY26 (est. split)', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'NCC Q4FY26 presentation (consolidated mix; standalone split estimated); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, standalone)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (standalone), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance costs: the line that decides EPS (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gross debt, year end', ...GD.map(n0)], ['Average gross debt', '', ...avgGD.map(n0)],
      [`Interest on loans (${AS._interestRate}% of average debt)`, n0(loan26), ...intParts.map(p => n0(p[1]))],
      [`Advances, guarantees, letters of credit, bank charges (${AS._interestNonDebtPct}% of revenue)`, n0(FY26.financeCosts - loan26), ...intParts.map(p => n0(p[0]))],
      { hl: true, cells: ['**Finance costs**', `**${n0(FY26.financeCosts)}**`, ...F.interest.map(v => `**${n0(v)}**`)] }, ['Finance costs ÷ EBITDA', `${Math.round(FY26.financeCosts / FY26.ebitda * 100)}%`, ...F.interest.map((v, i) => `${Math.round(v / F.ebitda[i] * 100)}%`)],
    ], source: `NCC AR FY26 note on finance costs (FY26 split); GAM Research. Forecast totals are rounded to ₹5-10 cr. FY26 loan interest was ${n1(loan26 / ((1484 + 2251) / 2) * 100)}% of average year-end debt; debt during the year was higher than at either year end` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (standalone EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''] },
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'PL Capital (8-Aug-2026), ICICI Direct (10-Aug-2026), Elara (6-Feb-2026, before the Q1FY27 results)' } },
    { callout: `**Why we are below the street.** Brokers publish FY28E EPS of ₹13.0-13.9; ours is ₹${n1(F.eps[1])}. Revenue and margin are not the reason: PL has ₹21,765 cr at 8.8% and ICICI Direct ₹21,768 cr at 9.0%, against our ₹${n0(F.sales[1])} cr at {{F.ebitdaMargin.1|pct}}. The gap is below EBITDA. For FY28E, PL has finance costs of ₹773 cr and other income of ₹226 cr, with debt falling to ₹1,901 cr; ICICI Direct has ₹720 cr and ₹227 cr, with debt flat at ₹2,251 cr. We have ₹${n0(F.interest[1])} cr and ₹${n0(F.otherIncome[1])} cr, with gross debt rising to ₹${n0(GD[2])} cr, because our engine keeps working capital at FY26's ${n1(F.owcPct)}% of revenue and so every ₹100 of new revenue needs ₹32 of funding. If debt stayed at ₹${n0(GD[0])} cr, FY28E finance costs would be about ₹${n0((avgGD[1] - GD[0]) * AS._interestRate / 100)} cr lower and EPS about ₹${n1((avgGD[1] - GD[0]) * AS._interestRate / 100 * (1 - AS.taxRate[1] / 100) / F.shares)} higher. We do not assume it: debt rose ₹767 cr in FY26 on falling revenue, and collections have only just resumed.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

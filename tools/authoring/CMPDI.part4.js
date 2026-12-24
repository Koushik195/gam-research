// CMPDI report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts.
const X = require('./CMPDI.ctx');
const { C, D, A, F, AS, n0, n1, n2, rup, b, Q1, FY26, LINES, LAB, BL, YRS, blSum, treStart, oiTreasury, HD, epsX26, oneOffAT, shares, pc, ttm } = X;
const OI = FY26.otherIncomeBreakup, B = FY26.balance, GV = C.governance, OH = D.ownership, DR = C.drilling27;
const yoy = (a, z) => `${(a / z - 1) * 100 >= 0 ? '+' : '−'}${Math.abs((a / z - 1) * 100).toFixed(1)}%`;
const q1Ebitda = Q1.revenue - (Q1.expenses - Q1.dep - 0.02), q1EbitdaPrev = Q1.revenuePrev - (Q1.expensesPrev - 8.44 - 0.02);

const quarter = {
  id: 'quarter', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue ${yoy(Q1.revenue, Q1.revenuePrev)}, profit ${yoy(Q1.pat, Q1.patPrev)}, on a weak base`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Change', 'FY26'], rows: [
      ['Revenue from operations', n2(Q1.revenue), n2(Q1.revenuePrev), yoy(Q1.revenue, Q1.revenuePrev), n2(FY26.revenue)],
      ['Employee costs', n2(Q1.employee), n2(Q1.employeePrev), yoy(Q1.employee, Q1.employeePrev), n2(FY26.employee)],
      ['Exploration (outsourced drilling) costs', n2(Q1.exploration), n2(Q1.explorationPrev), yoy(Q1.exploration, Q1.explorationPrev), n2(FY26.contractual)],
      ['Other expenses', n2(Q1.otherExp), n2(Q1.otherExpPrev), yoy(Q1.otherExp, Q1.otherExpPrev), n2(FY26.otherExp)],
      ['EBITDA (revenue less costs before depreciation; our definition)', n1(q1Ebitda), n1(q1EbitdaPrev), yoy(q1Ebitda, q1EbitdaPrev), n1(A.ebitda[b])],
      ['Other income', n2(Q1.otherIncome), n2(Q1.otherIncomePrev), yoy(Q1.otherIncome, Q1.otherIncomePrev), n2(FY26.otherIncome)],
      ['Profit before tax', n2(Q1.pbt), n2(Q1.pbtPrev), yoy(Q1.pbt, Q1.pbtPrev), n2(FY26.pbt)],
      { hl: true, cells: ['**Net profit**', `**${n2(Q1.pat)}**`, `**${n2(Q1.patPrev)}**`, `**${yoy(Q1.pat, Q1.patPrev)}**`, `**${n2(FY26.pat)}**`] },
      ['EPS (₹)', n2(Q1.eps), n2(Q1.epsPrev), yoy(Q1.eps, Q1.epsPrev), n2(FY26.eps)],
    ], source: 'CMPDI Q1FY27 results presentation (20-Jul-2026), p.6-8. The company\'s own "EBITDA" of ₹168.10 cr adds other income' } },
    { p: `**What drove it.** ${rup(Q1.drivers)} Employee cost rose only ${yoy(Q1.employee, Q1.employeePrev)} although the new pay scales applied (Q1FY26 was on the old ones): the deck credits fewer employees and a lower actuarial charge. Interest rose with fixed deposits (₹${Q1.fdBalancePrev} cr to ₹${n0(Q1.fdBalance)} cr). Tax was ${n1(Q1.tax / Q1.pbt * 100)}% of profit before tax. The board declared a first interim dividend of ₹${Q1.dividend} a share (record date ${Q1.recordDate}).` },
    { p: `**Guidance.** CMPDI holds no earnings calls and gives no revenue or margin guidance. The one target it publishes is drilling: ${DR.targetLakhM} lakh m for FY27 (${DR.departmental} lakh m with its own rigs, ${DR.outsourced} lakh m outsourced), against 11.505 lakh m achieved in FY26; to August it had drilled ${n2(DR.achievedToAugLakhM)} lakh m, ${DR.achievedPct}% of the pro-rata target, and 150.6 line km of seismic survey against 475 for the year (board meeting of 17-Sep-2026). Drilling is billed as it is done, so this is the best lead indicator for exploration revenue.` },
    { callout: `**Our reading:** a good quarter on a weak base (Q1FY26 margin was 22%). Q1 is about 18% of a year's revenue, so the run-rate tells little; the drilling progress (on target) and the absence of any order-book disclosure mean our forecasts rest on Coal India's and the Ministry's budgets more than on company guidance.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean and simple; watch the one-off pay, the receivables and the transfer prices',
  blocks: [
    { bullets: [
      `**A one-off that is partly permanent.** FY26 carries ₹${n1(FY26.oneOff.payRevisionArrears)} cr of back pay (August 2023 to December 2025) after the Jabalpur High Court's January 2026 order on executives' pay scales. That part will not recur; the higher pay from January 2026 will. FY26 EPS before the back pay would have been ₹${n2(epsX26)} (our calculation at a ${AS.taxRate[0]}% tax rate), still above FY25's ₹9.34 only modestly. The annual report records no exceptional items.`,
      `**Revenue is billed to related parties.** The Coal India group is CMPDI's parent and main client; prices are agreed within the group and the RHP describes work given "on a nomination basis". Margins could change if Coal India changed how it pays its subsidiary; we have no sign of that.`,
      `**Outsourced drilling is pass-through work.** CMPDI books outsourced drilling as revenue and the contractor's bill (₹${n0(FY26.contractual)} cr in FY26) as cost; growth there adds revenue faster than profit.`,
      `**Receivables are slow.** ₹${n0(B.receivables)} cr at March 2026, ${Math.round(B.receivables / A.sales[b] * 365)} days of revenue; ₹${n0(B.debtors.over6m)} cr over six months. Operating cash was ₹${n0(FY26.cashflow.cfo)} cr in FY26, above profit, helped by the unpaid back pay (employee liabilities up ₹${n0(B.employeeLiab - B.employeeLiabPrev)} cr), which will flow out in FY27.`,
      `**Other income is interest.** ₹${n1(OI.interest)} cr of FY26's ₹${n1(FY26.otherIncome)} cr; FY25 included ₹${n1(OI.liabilitiesWrittenBackPrev)} cr of liabilities written back, which we do not forecast.`,
      `**Data fixes.** Screener's annual tax-rate row arrives one column late and its dividend-payout row is wrong (0% in years CMPDI paid); CMPDI.patch.js corrects both from the annual report and the RHP. Screener's consolidated page stopped at FY25; we use the standalone accounts (CMPDI has no subsidiaries).`,
    ] },
    { callout: '**Accounting flag: GREEN.** Simple accounts: no debt, no subsidiaries, no exceptional items, no capitalised development cost; an unmodified statutory audit as far as we could read (the C&AG comment page is a scan we could not read: a gap). The things to watch are economic, not accounting: related-party pricing and slow government payment.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Coal India owns ${OH.jun26.promoter}% (June 2026), after selling 15% in the IPO; the Government of India holds 61.13% of Coal India. Domestic institutions hold ${OH.jun26.dii}% (mutual funds ${OH.jun26.mf}%, insurers ${OH.jun26.insurance}%), down from ${OH.mar26.dii}% at March (our inference: some IPO and anchor buyers sold after the lock-ins); foreign investors hold ${OH.jun26.fii}% and the public ${OH.jun26.public}%, across ${n0(OH.jun26.shareholders)} shareholders (${n0(OH.mar26.shareholders)} at March).` },
  ...base.blocks,
  { callout: `**The overhang.** Public shareholding is 15%; listing rules require 25%, and a newly listed company has a period to get there (up to five years for large issues; the government can relax this for public-sector companies). So Coal India is likely to sell up to another 10% (about ₹${n0(X.price * shares * 0.10)} cr at today's price) over the next few years, by offer for sale or otherwise. We found no announcement of a sale in sources to 30-Sep-2026. ${rup(OH.gap)}.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean accounts and a large dividend, but a board with no independent directors in FY26',
  blocks: [
    { verdicts: [
      ['Board independence', 'RED', 'No independent director for all of FY26; two appointed from 15-Jul-2026; no woman independent director', 'Appointments are made by the Ministry of Coal; the company cannot fix it'],
      ['Audit committee', 'AMBER', 'Did not have the required independent members in FY26 (secretarial audit)', 'Should be repaired by the July 2026 appointments'],
      ['Controlling shareholder as customer', 'AMBER', 'Coal India owns 85% and gives two-thirds of the revenue, mostly on nomination', 'Prices and volumes are set inside the group'],
      ['Audit', 'GREEN', 'Statutory audit by Deoki Bijay & Co.; C&AG supplementary audit', 'No qualification found in the text we could read'],
      ['Capital allocation', 'GREEN', 'No debt; FY26 dividend ₹4.21 a share (49% payout); capex ₹66 cr', 'Cash builds up; payout could rise'],
      ['Disclosure', 'AMBER', 'Quarterly presentations with service-line profit; no earnings calls, no order book', 'Less than listed peers give'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'CMPDI AR FY26 (Directors\' Report, secretarial audit and management response, auditor\'s report, notes); RHP; GAM Research' },
    { p: `**What the filings say.** "${rup(GV.board.text)}" (${GV.board.page}). The secretarial auditor: "${rup(GV.secretarial.text)}"; management's response: "${rup(GV.secretarial.response)}" (${GV.secretarial.page}). ${rup(GV.relatedParty.text)}` },
    { exhibit: { type: 'table', title: 'Management and board', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(r => r.map(rup)), source: 'CMPDI AR FY26 and AGM notice (25-Jul-2026)' } },
    { callout: '**Governance flag: AMBER.** No debt, no pledges, simple accounts and no regulatory order against the company in the sources we read. The amber is for a listed company that had no independent directors for its first year, for an owner that is also the customer and sets the terms, and for thin disclosure. The July 2026 appointments are a start.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +11% / +9% / +8%, margin about 34-35%; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue by service line, then a segment margin for each line (Service lines chapter), which gives one company EBITDA margin for the model; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income as ${AS.treasuryYield[0]}% on opening treasury plus ₹${AS.otherIncome[0]} cr of other items; tax at ${AS.taxRate[0]}%; a ${AS.payout[0]}% payout. Capex ₹${AS.capex.join(' / ')} cr.` },
    { exhibit: { type: 'table', title: 'Revenue build by service line (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [LAB[k], n0(BL.FY25[k]), n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY25'))}**`, `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'Results presentations; RHP; GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (standalone), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Other income: interest on a growing cash pile (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Interest (${AS.treasuryYield[0]}% of opening treasury of ₹${n0(treStart[0])} / ${n0(treStart[1])} / ${n0(treStart[2])} cr)`, n1(OI.interest), ...oiTreasury.map(n1)],
      ['Miscellaneous income, write-backs and other items', n1(FY26.otherIncome - OI.interest), ...AS.otherIncome.map(n1)],
      { hl: true, cells: ['**Other income**', `**${n1(FY26.otherIncome)}**`, ...F.otherIncome.map(v => `**${n1(v)}**`)] },
    ], source: `AR FY26 note 12.2; GAM Research. Four quarters to June 2026: ₹${n0(ttm('otherIncome'))} cr` } },
    { exhibit: { type: 'table', title: 'GAM vs the street', head: ['', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['HDFC Securities revenue (₹ cr, 2-Aug-2026)', n0(HD.revenue.FY27E), n0(HD.revenue.FY28E), pc((F.sales[1] / HD.revenue.FY28E - 1) * 100)],
      ['GAM revenue', '{{F.sales.0|num}}', '{{F.sales.1|num}}', ''],
      ['HDFC Securities EBITDA (₹ cr)', n0(HD.ebitda.FY27E), n0(HD.ebitda.FY28E), pc((F.ebitda[1] / HD.ebitda.FY28E - 1) * 100)],
      ['GAM EBITDA', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', ''],
      ['HDFC Securities EPS (₹)', n1(HD.eps.FY27E), n1(HD.eps.FY28E), pc((F.eps[1] / HD.eps.FY28E - 1) * 100)],
      { hl: true, cells: ['**GAM EPS (₹)**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'HDFC Securities Pick of the Week (2-Aug-2026); GAM Research. The only broker with published estimates by 30-Sep-2026' } },
    { callout: `**Where we differ.** We are close to HDFC Securities on FY27E and about ${Math.abs(Math.round((F.eps[1] / HD.eps.FY28E - 1) * 100))}% below on FY28E EPS, because we have revenue growth slowing to 9% as Coal India's output falls, against their 11.5%. Our EPS grows about ${Math.round(X.epsCagr)}% a year from FY26 to FY29E (about ${Math.round((Math.pow(F.eps[2] / epsX26, 1 / 3) - 1) * 100)}% from FY26 before the back pay).` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

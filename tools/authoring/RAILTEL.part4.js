// RailTel report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./RAILTEL.ctx');
const { C, D, F, A, AS, A26, T, n0, n1, pc, pc1, b, tre0, ttmOI, oi26, q, isec } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const Q = C.q1fy27, yoy = (a, p) => pc1((a / p - 1) * 100), q1 = q('Q1FY27'), q0 = q('Q1FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +20%, EBITDA +14%, profit flat after a provision for old receivables',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n0(Q.revenuePrior), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrior)],
      ['  Telecom services', n0(Q.telecomRevPrior), n0(Q.telecomRev), yoy(Q.telecomRev, Q.telecomRevPrior)],
      ['  Project work services', n0(Q.projectRevPrior), n0(Q.projectRev), yoy(Q.projectRev, Q.projectRevPrior)],
      ['EBITDA', n0(Q.ebitdaPrior), n0(Q.ebitda), yoy(Q.ebitda, Q.ebitdaPrior)],
      ['EBITDA margin', `${n1(Q.ebitdaPrior / Q.revenuePrior * 100)}%`, `${n1(Q.ebitda / Q.revenue * 100)}%`, ''],
      ['Segment margins: telecom EBITDA / project result', `${q0.telEbitdaMargin}% / ${q0.projMargin}%`, `${q1.telEbitdaMargin}% / ${q1.projMargin}%`, ''],
      ['Profit before tax and exceptional items', n0(Q.pbtBeforeExceptionalPrior), n0(Q.pbtBeforeExceptional), yoy(Q.pbtBeforeExceptional, Q.pbtBeforeExceptionalPrior)],
      ['Exceptional item (ECL provision; Q1FY26 a write-back)', '+3', `−${n0(Q.ecl)}`, ''],
      { hl: true, cells: ['**Net profit**', `**${n0(Q.patPrior)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrior)}**`] },
      ['Orders received / order book', '721 / 7,197', `${n0(Q.ordersReceived)} / ${n0(Q.orderBook)}`, ''],
    ], source: 'Q1FY27 results (30-Jul-2026) and call (31-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said (May to Jul-2026)', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [shortDate(g.date), g.item, rup(g.said), rup(g.outcome || '–')]), source: 'Q1FY26 (29-Jul-2025), Q4FY26 (1-May-2026) and Q1FY27 (31-Jul-2026) calls' } },
    { callout: 'Q1 is always the smallest quarter, so we read it for direction: project revenue is running ahead of the 20% guidance, the project margin improved to 4.5%, and pure telecom was weak (NLD down on delayed renewals). The ECL charge is the recurring catch: every year RailTel provides for receivables that are more than a year old, and every year a new batch ages.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but receivables grow with every project and the ECL charge recurs',
  blocks: [
    { bullets: [
      `**Cash conversion is uneven.** Cash from operations was ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of net profit in FY26 (₹${n0(A.cfo[b])} cr) and ${Math.round(A.cfo[b - 1] / A.pat[b - 1] * 100)}% in FY25, but after capex free cash flow was only ₹${n0(A.fcf[b])} cr and −₹${n0(-A.fcf[b - 1])} cr. Receivables were ₹${n0(C.workingCapitalMar26.tradeReceivables)} cr (175 days) plus ₹898 cr of unbilled revenue.`,
      `**The 'exceptional' item is not exceptional.** RailTel books its expected-credit-loss provision below the line: ₹26.7 cr (FY24), ₹21.7 cr (FY25), ₹24.4 cr (FY26), ₹7.0 cr (Q1FY27). Management says it is non-cash and reverses on collection; the allowance still rose from ₹98 cr (Mar-24) to ₹143 cr (Mar-26). We treat it as a recurring cost in our forecasts and in the P/E history.`,
      `**Other income is small.** FY26 other income was ₹47.9 cr (deposit interest ₹31.5 cr, miscellaneous ₹13.6 cr, mutual funds ₹2.7 cr), ₹${n1(oi26)} cr after ECL. We build FY27E as ${AS.treasuryYield[0]}% on opening net treasury (₹${n0(tre0)} cr) plus ₹${AS.otherIncome[0]} cr of other items (misc. income less ECL) = ₹{{F.otherIncome.0|num}} cr, against ₹${n1(ttmOI)} cr in the twelve months to Jun-26.`,
      '**A reclassification to watch:** at Mar-26 telecom receivables jumped to ₹1,287 cr (₹331 cr a year earlier) while project receivables fell to ₹766 cr (₹1,250 cr); management linked the telecom jump to railway revisions and called it one-off (Q1FY27 call).',
      '**Revenue recognition:** project revenue is booked on milestones; telecom on accrual once purchase orders are in place, which can shift revenue between quarters (Q4FY26 catch-up billing).',
    ] },
    { callout: '**Accounting flag: AMBER.** The audit is clean (CAG-appointed auditor; CAG "nil comments" on FY26) and there is no debt. But profit converts poorly into free cash, receivables keep rising, and a recurring credit-loss charge sits below the line as "exceptional".' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India (through the Ministry of Railways) owns ${OH.categories.promoters}% (Jun-2026), unchanged since the 2021 IPO. Foreign portfolio investors own ${OH.categories.fpi}%, domestic institutions ${OH.categories.dii}% (mutual funds ${OH.categories.mutualFunds}%) and ~${(OH.shareholders / 1e5).toFixed(1)} lakh mostly retail shareholders the rest. Nothing is pledged. ${OH.trend}` },
  ...base.blocks,
  { callout: `**OFS risk:** ${rup(OH.ofs)} At 72.84% the government can sell up to ~22 percentage points and keep 51%. A 5% OFS would be ~1.6 crore shares, about ₹${n0(0.05 * X.shares * X.price)} cr at the ${X.ASOF_TXT} price; floor prices are usually set at a discount. **Dividend:** ₹3.25 a share for FY26 (yield ${n1(X.dy)}%).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean PSU audit, a thin board, and an owner who is also the biggest customer',
  blocks: [
    { p: rup(`Board: ${D.governance.board} ${C.management.cmd}; ${C.management.cfo}; ${C.management.projects}; ${C.management.marketing}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', rup(D.governance.auditor), 'No qualification; ECL presentation is the only quibble.'],
      ['Board independence', 'Weak', 'Two independent directors on an eight-member board (Mar-2026 presentation).', 'The Ministry appoints the board; minority voice is limited.'],
      ['Owner = customer', 'Watch', rup(D.governance.relatedParty), 'Railway budgets and policy drive a quarter of the order book and the right of way itself.'],
      ['Capital allocation', 'Moderate', rup(D.governance.capitalAllocation), 'Sensible but passive; cash sits in bank deposits earning ~4%.'],
      ['Disclosure', 'Moderate', 'Calls every quarter; segment results reported; data-centre revenue and telecom sub-lines only on calls; order-book split only in occasional presentations.', 'Enough to model, not enough to track margins by contract.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; investor presentation (Mar-2026); Q4FY26 and Q1FY27 calls' },
  ],
};

const gap = (g, s) => Math.round((g / s - 1) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, ~8% below the only broker for FY28E',
  blocks: [
    { p: `We forecast each segment's revenue and margin and subtract an unallocated line to reach reported EBITDA: telecom +10% / +12% / +11% at a 37.5-38% EBITDA margin (segment result + depreciation); projects +24% / +17% / +14% at a 4.3-4.4% result margin; unallocated ₹${AS.unallocated.join(' / ')} cr. Revenue grows {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and the EBITDA margin settles at ~{{F.ebitdaMargin.2|pct}}. Capex ₹300-320 cr; depreciation 6.1% of gross block; other income ${AS.treasuryYield[0]}% on opening net treasury less ~₹14-18 cr of ECL net of misc. income; tax 25.5%; payout 31%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. ECL)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', `${isec.short} FY28E (implied)`], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', 'not public'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', 'not public'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', `**${n1(isec.epsImplied.FY28E)}**`] },
      ['Gap (GAM vs ICICI Sec)', '', pc(gap(F.eps[1], isec.epsImplied.FY28E)), ''],
    ], source: 'ICICI Securities target ₹300 at 20x FY28E (Whalesbook, 5-May-2026) implies FY28E EPS of ~₹15.0; its full estimates are behind a login. No dated consensus standing on 30-Sep-2026 was found.' } },
    { callout: `Our EPS compounds ~${Math.round(X.epsCagrFwd)}% a year over FY26-29E (${Math.round(X.epsCagrHist)}% over FY23-26). The swing factors are the telecom margin (each percentage point is ~₹16-20 cr of EBITDA, ~₹0.4-0.5 of EPS) and the project margin (each 0.5 point on FY28E project revenue is ~₹20 cr). The engine's working capital (~4% of revenue, the FY26 level) is kinder than history: if receivables keep growing faster than revenue, free cash flow will be lower than shown.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

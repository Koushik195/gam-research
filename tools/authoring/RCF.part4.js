// RCF report, part B-4: industrial chemicals, trading, projects and Talcher, moat, earnings quality.
const X = require('./RCF.ctx');
const { F, C, D, SA, SQ, QL, FYS, A26, A25, A23, A24, Q1, BS, A, b, n0, n1, SRC, sh, AS, icPt, mcap, netDebtExTfl26 } = X;

const r = v => Math.round(v);
const icQm = SQ.map(q => Math.round(q.icEbit / q.icRev * 1000) / 10);
const cashProfit = F.pat.map((p, i) => p + F.dep[i]);
const pbtUnder = 609.40 - 132.52 - 77.28 - 45.10 + 31.62;

// ---------------------------------------------------------------- Industrial chemicals
const chemicals = {
  id: 'chemicals', nav: 'Industrial chemicals', kicker: 'Segment 2: industrial chemicals', title: 'Industrial chemicals: 9% of revenue, most of the profit, and at a war-time peak',
  blocks: [
    { p: `RCF sells ammonia, nitric acid (dilute and concentrated), ammonium nitrate melt, methylamines, ammonium bicarbonate, argon and a few smaller products, about ${A26.icProdLmt} lakh tonnes in FY26 (${A25.icProdLmt} in FY25). The products share the ammonia plants with urea, so the segment carries only ₹${n0(A26.icCapEmp)} cr of capital. Prices follow imports. The segment result was ₹${n0(A23.icEbit)} cr in FY23 (a ${n1(A23.icMargin)}% margin), ₹${n0(A24.icEbit)} cr in FY24 (${n1(A24.icMargin)}%) and ₹${n0(A26.icEbit)} cr in FY26 (${n1(A26.icMargin)}%). In Q1FY27 alone it was ₹${n0(Q1.segments.icEbit)} cr on revenue of ₹${n0(Q1.segments.icRev)} cr, almost a full normal year's profit in one quarter.` },
    { pair: [
      { type: 'column', title: 'Chemicals revenue by quarter: ₹708 cr in Q1FY27', unit: 'Industrial chemicals revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => r(q.icRev)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Chemicals margin by quarter: 13-27% before, 42% in Q1FY27', unit: 'Segment result (% of revenue)', x: QL, series: [{ name: 'Industrial chemicals margin', values: icQm, fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC },
    ] },
    { p: 'Why Q1FY27 was so strong: Middle East ammonia was US$707-801 a tonne in April-June 2026 against ~US$300-330 a year earlier, and RCF had surplus ammonia to sell from Thal (ICRA cites "the sale of surplus ammonia from the Thal unit to phosphatic fertiliser manufacturers and market-linked ammonia sales from the integrated Trombay unit"). Why we do not carry it forward: (1) ammonia was ~US$600 by end-July and the Tampa contract fell for a fourth month in September, to US$555; (2) gas for chemicals is bought at market prices, which the same conflict has raised, and RCF faced gas-supply cuts and brought forward a shutdown; (3) the annual report says cheaper imports of ammonium nitrate, ammonia and 68% nitric acid "are affecting our sales", and the methanol, DMF, DMAc, formic acid and sodium nitrate/nitrite plants "are shut down due to unviability since long"; (4) no new chemicals capacity is being built.' },
    { exhibit: { type: 'table', title: 'Industrial chemicals: history and our forecast (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', ...SA.slice(1).map(a => n0(a.icRev)), '{{F.seg.ic.revenue.0|num}}', '{{F.seg.ic.revenue.1|num}}', '{{F.seg.ic.revenue.2|num}}'],
      ['Segment result (EBIT)', ...SA.slice(1).map(a => n0(a.icEbit)), '{{F.seg.ic.adjEbitda.0|num}}', '{{F.seg.ic.adjEbitda.1|num}}', '{{F.seg.ic.adjEbitda.2|num}}'],
      ['Margin', ...SA.slice(1).map(a => `${n1(a.icMargin)}%`), '30.0%', '20.0%', '20.0%'],
    ], source: 'Results filings; GAM Research estimates. FY27E = Q1 actual (₹300 cr) plus ~₹120 cr a quarter for Q2-Q4 (Q4FY26: ₹115 cr)' } },
    { callout: `**Our forecast and its weight:** 20% from FY28E is a little under the FY21-26 median margin (22%), on revenue back at the FY24-26 level. Each 1 point of chemicals margin is ~₹${n0(F.seg.ic.revenue[1] / 100)} cr of profit and ~₹${n1(icPt)} of EPS; each 10% of chemicals revenue at a 20% margin is ~₹${n1(icPt * 2)} of EPS. If the Q1FY27 margin lasted a full year on FY28E revenue, EPS would be about ₹${n1(F.eps[1] + icPt * 22)} against our ₹{{F.eps.1|n1}}: that, and no less, is what the bull case needs.` },
  ],
};

// ---------------------------------------------------------------- Trading
const trading = {
  id: 'trading', nav: 'Trading', kicker: 'Segment 3: trading', title: 'Trading: ₹5,900 cr of imported fertiliser, sold on a margin the Government largely decides',
  blocks: [
    { p: `RCF imports DAP, MOP, TSP and NPK grades and sells them through its own dealers, ${A26.tradedSalesLmt} lakh tonnes in FY26. Revenue has grown from ₹${n0(SA[0].tradRev)} cr in FY21 to ₹${n0(A26.tradRev)} cr; the result has been anywhere from −₹172 cr (FY23, when import prices fell after stock was bought) to +₹${n0(A26.tradEbit)} cr (FY26). FY26 revenue included ₹928 cr of special compensation on imported DAP and TSP that RCF booked on an estimated basis under the Government's seasonal guidelines; ₹630 cr of it had not been paid at March 2026. In Q1FY27 trading revenue was ₹${n0(Q1.segments.tradRev)} cr (₹842 cr a year earlier), with ₹515 cr of stock built for the Kharif season, and only ₹28 cr of such compensation was booked.` },
    { pair: [
      { type: 'column', title: 'Trading revenue: 7x in five years', unit: 'Trading revenue (₹ crore)', x: FYS, series: [{ name: 'Trading revenue', values: SA.map(a => r(a.tradRev)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Trading result: from a ₹172 cr loss to a ₹240 cr profit', unit: 'Trading segment result (₹ crore)', x: FYS, series: [{ name: 'Trading EBIT', values: SA.map(a => r(a.tradEbit)), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { callout: 'We forecast trading revenue of ₹{{F.seg.trad.revenue.0|num}} cr in FY27E (−35%) and a 3% margin throughout (FY24-26 average 3.1%), giving ₹{{F.seg.trad.adjEbitda.0|num}}-{{F.seg.trad.adjEbitda.2|num}} cr a year. This is the least predictable line in the model: it needs working capital, depends on import prices between purchase and sale, and its FY26 profit rested on compensation that is still partly unpaid.' },
  ],
};

// ---------------------------------------------------------------- Projects
const projects = {
  id: 'projects', nav: 'Projects & Talcher', kicker: 'Capex', title: 'Projects: ₹4,700 cr of commitments, funded by debt, with returns that are regulated or far off',
  blocks: [
    { exhibit: { type: 'table', title: 'What RCF is building or has promised', head: ['Project', 'Detail'], wide: [1], rows: C.projects.map(p => [`**${p[0]}**`, p[1].replace(/Rs/g, '₹').replace(/ \((ar2026[^)]*)\)/g, '')]), source: 'Annual Report FY26 (directors\' report, notes 42-43)' } },
    { p: `**The sums.** The NPK plant (₹1,494 cr), the ammonia revamp (₹1,308 cr) and the phosphoric acid plant (₹865 cr, not yet approved) come to ₹3,667 cr; capital commitments at March 2026 were ₹3,180 cr. On top is ₹1,068 cr of equity still owed to Talcher Fertilizers. We model capex of ₹${n0(AS.capex[0])} cr, ₹${n0(AS.capex[1])} cr and ₹${n0(AS.capex[2])} cr in FY27-29E against cash profit (net profit plus depreciation) of ₹${cashProfit.map(n0).join(' cr, ₹')} cr. The gap, the Talcher equity and dividends are funded by borrowing: the board approved up to ₹1,100 cr of new bonds on 13-Aug-2026.` },
    { p: `**Talcher** is a ₹19,062 cr plant in Odisha to make urea from coal (2,200 tonnes of ammonia and 3,850 tonnes of urea a day), owned with GAIL and Coal India, built by Wuhuan Engineering of China and "expected by December 2027". RCF's equity share is ₹2,170 cr, of which it had paid ₹1,102 cr by March 2026 (₹200 cr in FY26) while each partner had paid the full ₹2,170 cr; its holding is therefore 20.25%, down from 33.33%. The investment sits on the balance sheet at ₹${n0(BS.tflCarrying)} cr and earns nothing yet (share of loss ₹2 cr in FY26). Coal gasification for urea at this scale is new in India; the plant's economics will depend on a subsidy arrangement that is not yet in RCF's filings. We give it no value above book and no earnings.` },
    { callout: `**Engine note.** Our model does not have a line for equity paid into joint ventures, so the ₹1,068 cr Talcher commitment is reflected in the interest line (₹${AS.interest.join(' / ')} cr in FY27-29E, against ₹293 cr in FY26), not as a cash outflow. The model's net debt therefore understates borrowings by up to that amount by FY29E. This flatters the EV/EBITDA and DCF cross-checks, not the P/E target.` },
  ],
};

// ---------------------------------------------------------------- Moat
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a sovereign balance sheet, old plants, and no say over prices',
  blocks: [
    { verdicts: D.moat.map(m => [m.dimension, m.verdict.charAt(0).toUpperCase() + m.verdict.slice(1), m.evidence.replace(/Rs/g, '₹').replace(/ \(our arithmetic\)/, '').replace(/ar2026 MD&A weaknesses/, 'Annual Report FY26'), '']).map((v, i) => { v[3] = ['The Government resets the norm when plants beat it.', 'Earns well in tight markets; ordinary otherwise.', 'Helps volumes and trading; not margins.', 'Cheap debt, and an owner with other aims.', 'Maintenance capex is high; energy projects are catch-up.'][i]; return v; }), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (Annual Report FY26, ICRA, results filings)' },
    { callout: `**Honest verdict:** RCF has no moat that protects profit. Screener's ROCE has a ten-year median of 8% and was 6-7% in the two normal years FY24-25. Its real advantages (government ownership, a dealer network, ammonia it can switch between products) protect its survival and its borrowing cost, not its returns. Competitive position: weak.` },
  ],
};

// ---------------------------------------------------------------- Earnings quality
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: FY26 profit before tax of ₹609 cr is ~₹${n0(pbtUnder)} cr underneath`,
  blocks: [
    { exhibit: { type: 'table', title: 'FY26 profit before tax, restated for what we now know (₹ crore)', head: ['', '₹ crore'], rows: [
      ['Profit before tax as reported (consolidated)', '609'],
      ['Less: urea subsidy booked in FY26 and reversed in Q1FY27 (Thal norm cut)', '(133)'],
      ['Less: freight subsidy for years up to FY25, booked in Q4FY26', '(77)'],
      ['Less: exceptional gain (fair value of development rights for surrendered land)', '(45)'],
      ['Add: one-off interest on the gas-turbine contract refund', '32'],
      { hl: true, cells: ['**Underlying FY26 profit before tax**', `**${n0(pbtUnder)}**`] },
      ['… per share after 27% tax', `₹${n1(pbtUnder * 0.73 / X.sharesActual)} (reported EPS ₹7.75)`],
    ], source: 'Q4FY26 and Q1FY27 results notes; GAM Research arithmetic' } },
    { bullets: [
      '**Subsidy booked on estimates.** Urea subsidy is recognised at norms the Government can change backwards, as it did in July 2026. ₹928 cr of DAP/TSP compensation was booked in FY26 "on an estimated basis"; ₹630 cr was unpaid at year-end. No credit-loss allowance is made on subsidy receivables because the Government owes them.',
      `**Cash does not follow profit.** FY26 net profit ₹${n0(A.pat[b])} cr; cash from operations −₹471 cr (working capital absorbed ₹1,475 cr). FY25 was the reverse (+₹2,364 cr). Over ten years the two roughly match, but only because of the FY21 arrears clearance.`,
      '**Other income includes market gains.** FY26 other income of ₹211 cr included ₹70 cr of derivative gains, against unrealised foreign-exchange losses of ₹17 cr elsewhere. We forecast ₹140 cr a year.',
      '**Disputes.** Gas-pool dispute: RCF carries ₹80 cr as receivable and disputes a GAIL demand of ₹52 cr; the Q1FY27 review report says total exposure "is about ₹203.41 crore" (emphasis of matter). Gas-turbine contract: ₹218 cr refunded after a High Court order, under appeal. Contingent liabilities ₹437 cr.',
      '**Audit.** Auditors are appointed by the Comptroller and Auditor General. The FY26 audit opinion has no qualifications; the Q1FY27 limited review is unmodified with two emphasis-of-matter paragraphs (the norm revision and gas pooling). Title records for old self-built buildings at Trombay and Thal "are not readily available"; the company relies on a legal opinion.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests the accounts are wrong. But a large share of each year\'s profit is an estimate of what the Government will pay, prior-period items move ₹100-200 cr between years, and FY26 as reported overstates the underlying year by more than a third. We forecast from the restated base.' },
  ],
};

module.exports = { chemicals, trading, projects, moat, quality };

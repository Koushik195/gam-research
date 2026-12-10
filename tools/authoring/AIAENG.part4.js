// AIA Engineering report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./AIAENG.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, latest, epsCagr } = X;
const oi = C.otherIncomeNote;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: volume +7.5%, revenue +12%, profit −1%; still no guidance',
  blocks: [
    { p: `Volume ${n0(Q1.volume)} t (+7.5%; mining +7.8%, others +7.0%), product sales ₹${n0(Q1.productSales)} cr (+12.4%) at ₹${n1(Q1.realisation)}/kg, revenue ₹${n0(Q1.revenue)} cr. EBITDA (Screener basis) ₹${n0(Q1.ebitdaScreener)} cr, ${n1(Q1.opmScreener)}% against ${n1(Q1.opmPrior)}% a year earlier: a less favourable mix (fewer large castings), higher ocean freight and mine-trial costs (Q1FY27 call). Other income ₹${n0(Q1.otherIncomeCompany)} cr (treasury ₹${n1(Q1.treasuryIncome)} cr, FX ₹${n1(Q1.fxGain)} cr), down from ₹132 cr in Q4FY26 as the FX gain fell from ₹64 cr. Net profit ₹${n0(Q1.pat)} cr (₹305 cr), EPS ₹${Q1.eps}; tax ${Q1.taxRate}%. Order book ₹${n0(Q1.orderBook)} cr at 1-Jul-2026 (₹${n0(Q1.orderBookApr26)} cr at 1-Apr). Receivables rose to 90 days. The stock fell 5% on the day (12-Aug-2026).` },
    { exhibit: { type: 'table', title: 'What management said (Aug-2026 and May-2026 calls)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c.replace(/Rs ?(?=\d)/g, '₹')]), source: 'Q1FY27 call (12-Aug-2026); Q4FY26 call (26-May-2026); Q2FY26 call (7-Nov-2025)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Net profit by quarter: Q4FY26 a record on FX', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; a third of pre-tax profit is treasury and currency',
  blocks: [
    { exhibit: { type: 'table', title: 'Other income, FY25 and FY26 (₹ crore)', head: ['Item', 'FY25', 'FY26'], rows: oi.fy26.map(([k, v], i) => [k, oi.fy25.find(r => r[0].split(' ').slice(0, 3).join(' ') === k.split(' ').slice(0, 3).join(' ') || r[0] === k.split(' ')[0])?.[1]?.toFixed(1) ?? '–', v.toFixed(1)]), source: 'AR FY26 note 34 (company basis; Screener adds the JV share)' } },
    { p: `Three points. (1) **Treasury income is market-linked:** ₹194 cr of FY26's other income was fair-value gains on debt funds, which depend on interest rates; it is real cash over time but not operating profit. (2) **FX gains move with the rupee:** ₹53 cr in FY25, ₹170 cr in FY26 (₹64 cr in Q4 alone, which management called a "one-off"), ₹25 cr in Q1FY27. We model ₹65 cr in FY27E and ₹45 cr a year after. (3) **Cash conversion is uneven:** operating cash flow was ₹${n0(A.cfo[b - 1])} cr in FY25 (110% of profit) and ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}%) as receivables jumped. The auditor is B S R & Co. LLP, with an unmodified opinion; exceptional items are small; minorities are negligible; a ₹128 cr inter-corporate deposit at 10% to an unnamed body corporate is the one item we would like explained.` },
    { callout: '**Accounting flag: GREEN.** Conservative, simple accounts. The analytical issue is not accounting but attribution: of FY26 profit before tax of ₹1,592 cr, about ₹474 cr came from other income. On our numbers other income is ~25% of FY27E profit before tax.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${D.ownership.categoriesPct.promoter}% (founder Bhadresh K. Shah ${C.ownershipMar26.bhadreshShah}% directly; AR FY26), foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}%, across ${n0(D.ownership.shareholders)} shareholders. The free float is almost all institutional, so the stock moves on fund flows. The promoter holding rose slightly with the Aug-2024 buyback (58.47% to 58.5%).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-run company with a clean record; disclosure is the weak spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', C.management.cmd, 'Positive: aligned, owns the majority'],
      ['Management', `${C.management.ed}; ${C.management.cfo}; MD pay ${C.management.mdPayToMedian}x the median employee (FY26)`, 'Positive on execution and margins'],
      ['Board', `Independent directors: ${C.management.independents}. Chairman Rajendra Shah stepped down in Apr-2026; the founder is now Chairman and MD`, 'Mixed: combined chair and MD'],
      ['Capital allocation', 'One buyback (₹500 cr, 2024); 12% payout; ~₹4,650 cr held "for a few more quarters"; ₹170-200 cr for a corporate house', 'Weak: too much idle cash'],
      ['Disclosure', 'One segment; no guidance on volume or margin; trial updates withheld ("please help us with not asking specifics")', 'Below par'],
      ['Audit', C.management.auditor, 'Positive'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is ~7% below ICICI Direct: slower volume and less FX',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Volume (t)', n0(FY26.volume), n0(X.BL.FY27E.volume), n0(X.BL.FY28E.volume), n0(X.BL.FY29E.volume)],
      ['Realisation (₹/kg)', n1(FY26.realisation), n1(X.BL.FY27E.realisation), n1(X.BL.FY28E.realisation), n1(X.BL.FY29E.realisation)],
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (treasury, FX, JV)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Investor presentations; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      ['ICICI Direct (2026-05-27)', '144.6', '151.0', `${Math.round((F.eps[1] / 151.0 - 1) * 100)}%`],
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'ICICI Direct (13-Aug-2026 via DSIJ, PAT on 9.33 cr shares; 27-May-2026 note); other brokers do not disclose EPS in the sources we found' } },
    { p: `Why we are lower: (1) volume of ${n0(X.BL.FY28E.volume)} t in FY28E against ICICI Direct's ~305,000 t; (2) FX gains normalise from FY26's ₹170 cr; (3) tax at 22.5% rather than FY26's 20%. FY27E EPS is below FY26 on our numbers; EPS then grows ~${Math.round(epsCagr)}% a year on average from FY26 to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

// TD Power Systems report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./TDPOWERSYS.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, latest, epsCagr, price } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +72%, profit +72%, orders +87%; guidance raised to ₹2,600 cr',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueGrowth)}%; Anand Rathi expected ₹478 cr), on 320 generators executed and some price increases. Gross margin ${Q1.grossMargin}% (${Q1.grossMarginPrior}% a year earlier, 31.4% in Q4FY26, when a Turkish contract paid a large delay penalty). EBITDA ₹${n0(Q1.ebitdaCompany)} cr, ${n1(Q1.ebitdaMarginCompany)}% (company basis; ${Q1.opmScreener}% on Screener's). Employee cost +48% as headcount ramps. PBT ₹${n0(Q1.pbt)} cr, net profit ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrior)} cr), EPS ₹${Q1.eps}. Orders ₹${n0(Q1.orderInflow)} cr (+87%), 93% export; order book ₹${n0(Q1.orderBook)} cr. Receivables rose to ₹${n0(Q1.receivables)} cr and inventory to ₹${n0(Q1.inventory)} cr; customer advances rose too.` },
    { exhibit: { type: 'table', title: 'What management said (May-2026 and Aug-2026 calls)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, rup(c)]), source: 'Q4FY26 call (15-May-2026); Q1FY27 call (12-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹274 cr to ₹640 cr in two years', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Net profit by quarter: a record ₹86 cr', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, real profit, but cash conversion is poor',
  blocks: [
    { p: `Five points. (1) **Audit:** unqualified FY26 opinion from Varma & Varma, one key audit matter (revenue recognition on contracts), internal controls effective (MNCL). (2) **Cash conversion:** cash from operations was ₹${n0(A.cfo[b - 1])} cr in FY25 and ₹${n0(A.cfo[b])} cr in FY26 against profit of ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr; receivables rose from ₹${n0(FY26.receivablesFY25)} cr to ₹${n0(FY26.receivables)} cr and inventory from ₹${n0(FY26.inventoryFY25)} cr to ₹${n0(FY26.inventory)} cr (MNCL). (3) **Related party:** ₹${n0(FY26.relatedPartyUsaSales)} cr of sales to its own US subsidiary in FY26 and ₹${n0(FY26.relatedPartyUsaAdvances)} cr of advances from it (standalone; eliminated on consolidation, MNCL), so consolidated revenue is the right basis. (4) **One-offs:** a large liquidated-damages penalty on a Turkish contract in Q4FY26 (company: "a one-off event"); small exceptional gains in FY21-23; a ₹3 cr provision completed the write-down of the investment in subsidiary D F Power Systems (Q4FY26 call). (5) **Contingent items:** performance guarantees ₹${n0(FY26.performanceGuarantees)} cr and a ₹${n0(FY26.transferPricingDispute)} cr transfer-pricing demand under appeal (MNCL).` },
    { callout: '**Accounting flag: AMBER.** Nothing wrong with the accounts we can see; the amber is for cash: two years in which profit far exceeded operating cash flow, with growth funded partly by new equity.' },
  ],
};

const OW = C.ownershipJun26;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 promoters held ${OW.promoter}%, foreign investors ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}% across ${n0(OW.shareholders)} shareholders; no pledges. The promoters are a small group led by MD Nikhil Kumar (8.47% after the Sep-2026 allotment, filing) and chairman Mohib N. Khericha; we do not have the full named list (gap). Holders above 1% (Q1FY27 presentation): ${OW.over1pct.join(', ')}. Foreign holdings rose from 23.6% (Sep-2025) to 26.2%; domestic funds dipped from 25.4% to 23.9%. Promoters bought ₹75 cr of new shares in Sep-2026; the approved QIP is reserved for institutions ("no QIP allotment to any promoter", EGM notice).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: candid management and a clean audit; a low promoter stake and a cheap promoter allotment',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', `Promoter group ${OW.promoter}% (Jun-2026), no pledges`, 'Mixed: low stake'],
      ['Management', `${C.management.md}; ${C.management.ceo}; ${C.management.cfo}; ${C.management.chair}`, 'Positive: delivered guidance, frank on limits'],
      ['Promoter allotment', `12.5 lakh shares at ₹600 (₹75 cr) on 21-Sep-2026, approved at the EGM; the price was below the market (₹739 post-split on 12-Aug per Anand Rathi; ₹786 on 30-Sep). Our comparison, not a finding: preferential prices follow SEBI's formula on past average prices, which lag a rising stock`, 'Watch'],
      ['Board', C.management.board, 'Neutral: three independents of six'],
      ['Capital allocation', 'Organic capacity; payout ~11%; equity raised in 2026 for growth and working capital; no acquisitions', 'Neutral'],
      ['Disclosure', 'Quarterly order inflow, export share and order book by type; no revenue split by application; no customer names beyond examples', 'Fair'],
      ['Audit', C.management.auditor, 'Positive'],
      ['Credit', 'CRISIL AA/Stable (upgraded Jun-2026, per MNCL)', 'Positive'],
    ], source: 'Q1FY27 presentation and call; allotment filing; MNCL; Anand Rathi' } },
    { callout: '**Governance flag: AMBER.** No red flags in the accounts or the audit; the amber reflects a 27% promoter stake, high customer concentration and the promoter allotment below the market price.' },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our EPS is close to the street: FY28E ₹${n1(F.eps[1])} against ₹${n1(SB.find(s => /Rathi/.test(s.broker)).eps.FY28E)} (Anand Rathi) and ₹${n1(SB.find(s => /MNCL/.test(s.broker)).eps.FY28E)} (MNCL)`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹, 31.37 cr shares)**', `**${A.eps[b].toFixed(2)}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates. FY26 EPS pro forma on the post-allotment count (reported ₹7.64).' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹, post-split)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'Anand Rathi (12-Aug-2026, ₹23.7 / 29.4 pre-split); MNCL (21-Jul-2026, ₹19.7 / 24.6 / 36.0 pre-split, before Q1FY27)' } },
    { p: `We sit between the two: revenue {{F.sales.0|num}} / {{F.sales.1|num}} cr in FY27-28E against Anand Rathi's ₹2,580 / 3,077 cr, at a lower margin ({{F.ebitdaMargin.1|pct}} vs 20.7% in FY28E) because management still guides 18-19% and copper is high; MNCL (pre-Q1) is lower on FY27 and higher on FY29 because it assumes large generators ramp. EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E. None of the street's or our numbers include the QIP's dilution.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

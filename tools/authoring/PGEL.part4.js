// PG Electroplast report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./PGEL.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr, LINES } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +35%, profit +13%; margins still squeezed by copper and the rupee',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'First ₹2,000 cr quarter; volume and price both up double digits'],
      ['Room ACs', n0(Q1.rac), `+${n1(Q1.racYoY)}%`, `Volume ${Q1.racVolYoY}, price ${Q1.racAspYoY}; industry primary value +20-25%`],
      ['Washing machines', n0(Q1.wm), `+${n1(Q1.wmYoY)}%`, 'New DMIC plant; fully automatic +150%'],
      ['Electronics / plastic', `${n0(Q1.electronics)} / ${n0(Q1.plastic)}`, `+${n1(Q1.electronicsYoY)}% / +${n1(Q1.plasticYoY)}%`, 'Job work; stable margins'],
      ['Gross contribution', n0(Q1.grossContribution), `${n1(Q1.grossMarginPct)}% of sales`, `vs ${n1(Q1.grossMarginLastYear)}%: copper >$14,000/t, rupee ~₹95-96; partly passed on`],
      ['Operating EBITDA (excl. other income)', n0(Q1.ebitdaOp), '+22%', `Margin ${n1(Q1.ebitdaOpMargin)}%; company EBITDA incl. other income ₹${n1(Q1.ebitdaCo)} cr (${n1(Q1.ebitdaCoMargin)}%); no PLI in the quarter`],
      ['Net profit', n1(Q1.pat), `+${n1(Q1.patYoY)}%`, `Interest ₹${n1(Q1.interest)} cr, depreciation ₹${n1(Q1.dep)} cr`],
      ['Balance sheet (Jun-2026)', `Cash ${n0(Q1.cash)}`, '', `Debt ₹${n0(Q1.grossDebt)} cr, net cash ₹${n0(Q1.netCash)} cr; inventory ₹${n0(Q1.inventory)} cr (₹1,601 cr at Mar-26)`],
    ], source: 'Q1FY27 presentation (6-Aug-2026) and call (7-Aug-2026); BOB Capital (7-Aug-2026) for electronics and operating EBITDA' } },
    { p: `**FY26 in one paragraph.** ${rup(FY26.why)} ${rup(FY26.guidanceMissed)}.` },
    { exhibit: { type: 'table', title: 'What management has said (28-May and 7-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Growth', rup(G.growth), `Revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (FY27-29E)`],
      ['Margin', rup(G.margin), 'Operating EBITDA margin {{F.ebitdaMargin.0|pct}} in FY27E including ~₹71 cr of PLI (~1pp); ~7.2% without it'],
      ['Profit', rup(G.profit), `Our FY27E net profit ₹{{F.pat.0|num}} cr, slightly below FY25's ₹291 cr`],
      ['Washing machines', rup(G.wm), `₹${n0(LINES.wm[0])} cr in FY27E (+35%)`],
      ['Working capital', rup(G.workingCapital), 'The engine holds working capital at FY26\'s high share of sales: a conservative cash forecast'],
      ['New plants', `Compressors from Dec-2026/Jan-2027; refrigerators Q4FY27; FY27 capex ~₹${C.capacity.capexFy27} cr`, 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr for FY27-29E'],
    ], source: 'Q4FY26 call (28-May-2026); Q1FY27 call (7-Aug-2026)' } },
    { callout: '**So what:** Q1FY27 was the recovery quarter the stock needed: volumes returned and channel inventory normalised. But the margin did not: management\'s own 8% (excluding incentives) is an aspiration "weighted to the fourth quarter", depends on price increases planned for December, and was missed in FY26. The off-season Q2 (₹3 cr profit a year earlier) and the summer of 2027 decide FY27.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Incentives, a catch-up state grant and weak cash conversion',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Green'],
      ['Incentives in revenue', `₹134.9 cr in FY26 (₹36.2 cr in FY25): ${n1(X.incentShare)}% of FY26 operating EBITDA. Excluding them the FY26 operating margin was ~${n1(X.opExIncent)}%`, 'Amber'],
      ['PSI-2019 catch-up', rup(FY26.psiNote), 'Amber'],
      ['PLI timing', `${rup(FY26.pliHistory)}. ${rup(FY26.pliFy26Due)}`, 'Amber'],
      ['Cash conversion', 'Operating cash flow ₹148 cr over FY22-FY26 against net profit of ~₹735 cr; FY25 −₹77 cr and FY26 ₹70 cr as inventory and receivables rose', 'Red'],
      ['Other income', `₹55 cr in FY26, mostly interest on QIP cash now spent; year to Jun-2026 ~₹${n0(ttmOI)} cr. We forecast ₹{{F.otherIncome.0|num}} cr in FY27E including the TV JV share`, 'Green'],
      ['Forex', `Loss ₹${n1(FY26.forexLoss)} cr in FY26 vs gain ₹${n1(FY26.forexGainFy25)} cr in FY25, inside operating costs`, 'Amber'],
      ['Contingent liabilities', `₹${n1(C.contingent.totalCr)} cr (old excise and anti-dumping cases); PG Technoplast capital commitments ₹${n0(C.contingent.pgtCapitalCommitments)} cr`, 'Green'],
    ], source: 'AR FY26 (auditor\'s report and key audit matters; consolidated notes 21, 22, 40); Q4FY26 call; Screener.in cash flow' } },
    { callout: `**Accounting flag: AMBER.** Nothing is hidden: the incentives are disclosed and audited (the subsidiary's auditor lists incentive recognition as a key audit matter). But reported profit leans on them. Taking out the ~₹${n0(X.psiCatch)} cr of the PSI grant that relates to earlier years would cut FY26 EPS from ₹${n2(X.epsRep[2026])} to ~₹${n2(X.epsAdj[2026])}; the valuation chapter shows this changes the multiple derivation very little because those weeks lie well above the median. The bigger issue is cash: five years of growth have produced almost no operating cash.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Gupta family: Anurag, Vishal and Vikas Gupta and relatives) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${rup(OH.trend)} We could not find a dated list of named institutional holders for Jun-2026 (see data gaps). The 27-May-2025 sale of ~5.3% at ~₹755 a share (₹1,132 cr) came after the share price had more than doubled in a year; it now trades at ₹${n0(X.price)}.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Jun-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '53.70', '49.37', '43.72', '43.41', '43.37'], ['Foreign institutions', '11.02', '10.45', '13.02', '9.75', '9.95'], ['Domestic institutions', '10.94', '16.37', '18.09', '24.49', '23.88'], ['Public and others', '24.33', '23.80', '25.17', '22.36', '22.80'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-run company with fast execution, heavy equity raising and an auditor change',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. ${C.management.mdFinance}. ${C.management.mdOps}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. ${rup(C.management.newCeo)}.` },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Unmodified opinions; incentive recognition a key audit matter at the subsidiary; BSR & Co. proposed as auditor from the 2026 AGM', 'A Big-4 network auditor is a positive; watch the first audit.'],
      ['Execution', 'Strong', 'Revenue 7.5x in five years; new plants delivered (Bhiwadi, Supa, DMIC washing machines)', 'The best-proven asset.'],
      ['Capital allocation', 'Moderate', '₹2,000 cr raised in two QIPs; negative free cash flow every year FY22-26; ROE 6.6% in FY26', 'Growth has been paid for by shareholders.'],
      ['Promoter behaviour', 'Moderate', 'Promoters sold ~5.3% (₹1,132 cr) in May-2025 after a strong run; holding 53.6% (Dec-23) to 43.4% (Jun-26)', 'Selling into strength is a signal to watch.'],
      ['Guidance and disclosure', 'Moderate', 'FY26 guidance (₹5,700-5,800 cr, ~₹300 cr profit) missed by a wide margin; formal guidance then withdrawn; an investor complained on the Q1FY27 call about unanswered queries', 'Treat management targets as aspirations.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY24 and FY26; presentations and calls; BSE shareholding; PTI (27-May-2025)' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below both brokers that publish numbers',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (5.5% of gross block, the FY26 rate); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}}. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])}, most of it in FY27-28E. No minorities; shares 28.6 cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. Forecast working capital is held at FY26\'s share of sales (engine), so free cash flow and net cash are conservative.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => n0(s.revenue.FY28E))],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%')],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'ICICI Direct (10-Aug-2026) and BOB Capital (7-Aug-2026) reports read. Anand Rathi (28-May-2026) and Geojit (10-Feb-2026) estimates not available to us.' } },
    { callout: '**Where we differ.** Our revenue is close to the street (FY28E between BOB\'s ₹8,045 cr and ICICI Direct\'s ₹8,827 cr), but we assume a lower margin (8.5% vs 8.8-8.9%), higher interest because working capital stays heavy, and no extra benefit from compressors beyond FY28E. Both brokers model the FY25-style margin returning; FY26 and Q1FY27 say the per-unit fee is renegotiated every season.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

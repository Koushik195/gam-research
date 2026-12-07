// Dixon Technologies report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./DIXON.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOIadj, withEps, epsCagr, epsAdj, aditya } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +21%, adjusted profit −3%; FY27 margins stay low, FY28 should recover',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Higher selling prices on memory and component inflation (pass-through); phone volumes 7.5 mn'],
      ['Mobile & Other EMS', n0(Q1.mob.rev), `+${Q1.mob.yoy}%`, `Margin ${n1(Q1.mob.margin)}% vs ${n1(Q1.mob.marginLastYear)}%: PLI 1.0 ended in March; prices inflate the denominator`],
      ['Consumer Electronics & Appliances', n0(Q1.cea.rev), `+${Q1.cea.yoy}%`, `Margin ${n1(Q1.cea.margin)}%; ODM 72% of the segment`],
      ['Home Appliances', n0(Q1.ha.rev), `+${Q1.ha.yoy}%`, `Margin ${n1(Q1.ha.margin)}% vs ${n1(Q1.ha.marginLastYear)}%: polymer prices, rupee`],
      ['EBITDA (operating)', n0(Q1.ebitda), '−4%', `Margin ${n1(Q1.ebitdaMargin)}% vs ${n1(Q1.ebitdaMarginLastYear)}%; material cost ${n1(Q1.materialCostPct)}% of revenue vs ${n1(Q1.materialCostPctLastYear)}%`],
      ['Adjusted profit to owners', n0(Q1.patAdj), `${Q1.patAdjYoY}%`, `Excludes the ₹${n0(Q1.aditya)} cr Aditya Infotech gain; reported ₹${n0(Q1.patReported)} cr; minorities ₹${n0(Q1.nci)} cr`],
      ['Operating cash flow', n0(Q1.cfo), '', `Inventory ₹${n0(Q1.inventory)} cr (₹3,837 cr at Mar-26): strategic memory stock; capex ₹${n0(Q1.capex)} cr`],
    ], source: 'Q1FY27 presentation and call (31-Jul-2026)' } },
    { p: `**FY26 in one paragraph.** ${rup(FY26.why)}` },
    { exhibit: { type: 'table', title: 'What management has said (31-Jul-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Phones', rup(G.phones), `In our Mobile & EMS revenue of ₹${n0(X.SEG.mob.revenue[0])} cr for FY27E`],
      ['Vivo JV', rup(G.vivo), 'We include ~6 mn Vivo phones in H2FY27 and ~18 mn in FY28E; a slip of one quarter costs ~₹4,000 cr of FY27 revenue but little profit'],
      ['Exports', rup(G.exports), 'Partly in FY28E growth (+{{as.segments.0.growth.1|pct0}}); we do not assume the full ₹18,000-20,000 cr'],
      ['Margins', rup(G.margin), 'Mobile & EMS {{as.segments.0.marginPct.0|pct}} in FY27E, {{as.segments.0.marginPct.1|pct}} in FY28E'],
      ['Components and new lines', rup(G.components), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr for FY27-29E'],
      ['Telecom, IT, appliances', `${rup(G.telecomIt)} ${rup(G.appliances)}`, 'In segment growth'],
    ], source: 'Q1FY27 call (31-Jul-2026); Q1FY27 presentation' } },
    { callout: '**So what:** Q1FY27 was the first quarter without mobile PLI and it showed: rupee operating profit fell 4% on 21% more revenue. Management did not promise a recovery this year. FY27 is a bridge year carried by Vivo and volume; the investment case is about FY28, when the new scheme, components and exports should all be running.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. One-off gains, an unpaid ₹1,110 cr incentive claim, growing minorities',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Amber'],
      ['PLI over-performance receivable', rup(C.pli.receivableEom), 'Red'],
      ['One-off gains', `Aditya Infotech fair-value gains of ₹460 cr (FY25), ₹665 cr (FY26) and ₹519 cr (Q1FY27), plus ₹28 cr on lighting: ~40% of FY26 reported profit to owners. The company reports adjusted figures and we use them; reported EPS overstates earning power`, 'Amber (disclosed)'],
      ['Incentives in operating profit', `'Other incentives' ₹314 cr in FY26 (₹256 cr FY25), inside revenue: ~17% of FY26 operating profit and ~23% of adjusted PBT`, 'Amber'],
      ['Cash conversion', `Cash from operations ₹4,685 cr over FY21-FY26 against adjusted profit to owners of ₹2,525 cr plus depreciation of ₹1,079 cr; Q1FY27 −₹341 cr on inventory`, 'Green / watch'],
      ['Other income', `We forecast ₹{{F.otherIncome.0|num}} cr for FY27E: 2% on net treasury plus JV share; year to Jun-2026 adjusted ₹${n0(ttmOIadj)} cr. No fair-value gains forecast`, 'Green'],
      ['Minorities', `₹205 cr in FY26 (19.5% of profit after tax); rising with Vivo and Q-Tech`, 'Amber (structural)'],
      ['Contingent liabilities', `₹${n0(C.contingent.total)} cr not acknowledged as debt (₹${n0(C.contingent.customs)} cr customs/excise, up from ₹87 cr)`, 'Amber'],
    ], source: 'AR FY26 (auditor\'s report; notes 36, 37, 46, 59, 62); Q4FY26 and Q1FY27 presentations; Screener.in cash flow' } },
    { callout: `**Accounting flag: AMBER.** The one-off gains are disclosed and easy to strip out. The PLI receivable is not: ₹1,110 cr accrued on the assumption that other applicants under-used their ceilings, awaiting a government decision, with ₹726 cr owed on to the customer. We do not adjust for it, but its write-off would cut net worth by ~8%. The Aditya Infotech stake (~₹${n0(aditya.valueCr)} cr, ₹${n0(aditya.perShare)} a share at the 30-Sep close) is real value outside our EPS.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (Sunil Vachani and family) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${rup(OH.trend)} We could not find a dated list of named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2025', 'Jun-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '32.27', '28.95', '28.69', '28.55'], ['Foreign institutions', '21.81', '20.55', '18.30', '17.87'], ['Domestic institutions', '23.07', '26.68', '28.14', '28.38'], ['Public and others', '22.86', '23.81', '24.87', '25.20'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-led, deal-making company; strong execution, some flags',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. Vice Chairman and MD: ${C.management.md}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. Auditor: S N Dhawan & Co LLP.` },
    { verdicts: [
      ['Audit and accounts', 'Moderate', 'Unmodified opinion with an emphasis of matter on the ₹1,110 cr PLI receivable; adjusted figures disclosed every quarter', 'Read the notes, not the headline profit.'],
      ['Execution', 'Strong', 'Revenue 11x in six years; new plants and JVs delivered on time so far', 'The best-proven asset.'],
      ['Capital allocation', 'Moderate', 'High-return core; growth bought through partnerships that share profit (Ismartu, Q-Tech, Vivo); token dividends', 'Owners keep ~60% of pre-tax profit.'],
      ['Promoter behaviour', 'Moderate', 'Promoter stake 32.27% to 28.55% (Mar-2025 to Jun-2026)', 'Selling into strength is a signal to watch.'],
      ['Disclosure', 'Good', 'Segment revenue and profit, adjusted P&L, volumes and vertical revenue on calls', 'Better than most EMS peers.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; presentations and calls; BSE shareholding' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; inside the street\'s wide range',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} of PBT. EPS (adjusted, to owners) grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsAdj[2026])}. FY27E growth is modest (Q1 adjusted EPS ₹35.9) and FY28E carries the recovery.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (FY25-26 include fair-value gains)', ref: 'fin.otherIncome' },
      { name: 'Net profit to owners (reported to FY26)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings and leases in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. FY27E EPS growth is against reported FY26 EPS, which includes one-off gains.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => s.eps.FY27E ? n1(s.eps.FY27E) : '–')],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => s.revenue ? n0(s.revenue.FY28E) : '–')],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => s.margin ? n1(s.margin.FY28E) + '%' : '–')],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Emkay (3-Aug-2026), ICICI Direct (4-Aug-2026), BOB Capital (3-Aug-2026) reports read; Motilal Oswal 9-Jul-2026 report (FY27E cut 4% on 1-Aug). Anand Rathi: +18% / +16% PAT revisions, no absolute EPS in our sources.' } },
    { callout: '**Where we differ.** Street FY28E EPS runs from ~₹257 (Motilal Oswal, before Vivo upgrades elsewhere) to ₹347 (Emkay, which models PLI 2.0 at 2.25% of incremental revenue plus component PLI and a 4.3% margin). We sit in between: we assume the Vivo JV and components arrive as guided, but a smaller PLI benefit than Emkay and a higher minority share as Vivo (49%) and Q-Tech (49%) grow.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

// Emmvee report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./EMMVEE.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, FY26, IPO, latest, epsCagr } = X;
const MG = C.management;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record output, 35% margin, profit doubled; FY27 target ~₹2,400 cr of EBITDA',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}% YoY, −11% QoQ), operating EBITDA ₹${n1(Q1.ebitda)} cr (${Q1.opm}%), profit ₹${n1(Q1.pat)} cr (+${Q1.patYoY}%; EPS ₹${Q1.eps}). Finance cost fell to ₹${Q1.financeCost} cr from ₹53 cr a year earlier after the IPO repaid debt, which explains much of the profit jump. Module output was a record ${Q1.modProdMW} MW (45% utilisation) and cells ${Q1.cellProdMW} MW (83%). Over half of sales were DCR modules or cells; merchant cell sales were the highest ever. Finished-goods inventory rose ₹74 cr because some customers delayed pick-up (letters of credit, rain), and management deliberately held more raw material for geopolitical reasons. Management targets ~₹${n0(Q1.fy27EbitdaTarget)} cr of EBITDA for FY27: from Q1's ₹${n0(Q1.ebitda)} cr that needs ~₹${n0((Q1.fy27EbitdaTarget - Q1.ebitda) / 3)} cr a quarter for Q2-Q4, above any quarter so far but within reach once the new module line starts.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 16-Jul-2026; Q4FY26 call, 29-Apr-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Guidance', `~₹${n0(Q1.fy27EbitdaTarget)} cr EBITDA in FY27; guidance on EBITDA rather than volumes`],
      ['Per-watt EBITDA', 'Non-DCR modules ₹2-2.5/W, cells ₹6-6.5/W, DCR modules ₹8.5-9/W; "assume a stable level of margin"'],
      ['Mix', 'Over 50% DCR in Q1; more non-DCR than DCR in coming quarters because module capacity exceeds cell capacity; DCR share of the order book rising'],
      ['Capacity', '6 GW modules by Dec-2026, cells by Mar-2027; peak utilisation ~65% for modules and 85-90% for cells; G12R conversion under way'],
      ['Order book', `${n0(Q1.orderBookMW)} MW; inflow ${n0(Q1.inflowMW)} MW in Q1; ~7 GW to execute in 18 months`],
      ['Funding', '6 GW project ₹5,500 cr, ₹3,306 cr IREDA debt at below 8%; wafer plant largely from internal accruals; debt-to-equity kept within 1x'],
      ['Pricing and inputs', 'Prices set in US dollars; silver and other input moves passed through or absorbed by value engineering; non-DCR module ~15-16 US cents/Wp'],
    ], source: 'Q1FY27 call transcript (filed 22-Jul-2026); Q4FY26 call transcript (filed 5-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4FY26 peak, Q1FY27 −11% QoQ', unit: 'Revenue (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly profit: ~₹380-390 cr in the last two quarters', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean profit, poor cash conversion, low tax and an undisclosed product mix',
  blocks: [
    { p: `**Cash.** Operating cash was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA (${Math.round(A.cfo[b - 1] / A.ebitda[b - 1] * 100)}% in FY25), because inventory rose by ₹952 cr, receivables by ₹531 cr and customer advances fell. Over FY22-26 operating cash (₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr) was below profit plus depreciation, and free cash flow was negative.` },
    { p: `**Profit.** Other income is small (₹${n0(A.otherIncome[b])} cr in FY26) and exceptional items negligible (₹7 cr). The effective tax rate is low (19.1% in FY26, 19.0% in Q1FY27); the reason is not explained in what we read, and we hold 20%. Emmvee does not split revenue between modules and cells or DCR and non-DCR, so the margin cannot be checked product by product. Ambit notes Emmvee depreciates plant at ~12% a year against 22% at Premier (24-Sep-2026); our forecast uses 9% of average gross block, close to the FY26 rate of 11% on a larger base. **Audit:** M S K C & Associates LLP, unqualified opinion for FY26. Related-party sales to promoter-group Emmvee Solar Systems were ₹${n1(FY26.rptSalesEmmveeSolar)} cr (under 1% of revenue).` },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the profit is overstated, but cash lagged badly in FY26, the low tax rate and the product mix are not explained, and a slower depreciation policy than peers flatters profit a little.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter family held ${D.ownership.categoriesPct.promoter}%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. Named holdings (Mar-2026): ${D.ownership.named.map(([n, p]) => `${n} ${p}%`).join('; ')}. No shares are pledged. Before the IPO the two founders held 48.18% each; their offer for sale of ${IPO.ofsSharesCr.toFixed(2)} cr shares and the new issue cut that to 38.46%. Minimum-public-shareholding rules (SCRR Rule 19A) require public holders to reach 25%, so promoters will have to sell or dilute about 5% more: a known overhang on a stock whose float is only ~20%.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder family runs it; the board is small but has credible independents',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoters', `${MG.chairman}; family holds 80%`, 'Aligned, but a family-run company with a thin float'],
      ['Management', `${MG.ceo}; CFO ${MG.cfo}; ${MG.others}`, 'Strong execution on capacity and utilisation'],
      ['Board', MG.board, 'Adequate for a new listing'],
      ['Capital allocation', 'IPO money used as promised (debt repayment); 6 GW project with sanctioned debt; wafer plan conditional on ALMM-III', 'Disciplined so far'],
      ['Related parties', 'Sales to Emmvee Solar Systems ₹36 cr in FY26; plant bought from it (₹13 cr) and interest paid to it in FY25', 'Small; watch'],
      ['Disclosure', 'Per-watt EBITDA and EBITDA guidance on calls; no module/cell or DCR split', 'Fair'],
      ['Audit and rating', `${MG.auditor}; ${MG.rating}`, 'Neutral to positive'],
    ], source: 'AR FY26; Q1FY27 presentation; ICRA' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: FY27 in line with guidance; FY28-29 below the street because we expect the DCR premium to shrink',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['Operating EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Finance cost', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs brokers that disclose estimates', head: ['Source (date)', 'Revenue FY27E / FY28E', 'EBITDA FY27E / FY28E', 'EPS FY27E / FY28E (₹)', 'GAM FY28E EPS vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, `${n0(s.revenue.FY27E)} / ${n0(s.revenue.FY28E)}`, `${n0(s.ebitda.FY27E)} / ${n0(s.ebitda.FY28E)}`, `${n1(s.eps.FY27E)} / ${n1(s.eps.FY28E)}`, `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.sales.0|num}} / {{F.sales.1|num}}**', '**{{F.ebitda.0|num}} / {{F.ebitda.1|num}}**', '**{{F.eps.0|n2}} / {{F.eps.1|n2}}**', ''] },
    ], source: 'JM Financial (29-Apr-2026), HDFC Securities (9-Aug-2026)' } },
    { p: `Why we differ: (1) FY27E EBITDA ₹{{F.ebitda.0|num}} cr is in line with the ~₹2,400 cr target and HDFC's ₹2,347 cr; (2) for FY28E we assume a ${AS.segments[0].marginPct[1]}% margin (JM 25.3%, HDFC 31.5%) on revenue of ₹{{F.sales.1|num}} cr, below both brokers, because we expect ~7.5 GW of sales at falling blended prices; (3) depreciation rises to ₹{{F.dep.1|num}} cr and finance cost to ₹{{F.interest.1|num}} cr as the 6 GW plant is commissioned on IREDA debt. EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E, but is flat from FY28E to FY29E as the margin keeps easing and wafer spending adds depreciation before output.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

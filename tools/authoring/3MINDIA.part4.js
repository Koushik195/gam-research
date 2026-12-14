// 3M India report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./3MINDIA.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, F26, ONE, ST, epsCagr, cleanEps, cleanPat, trailClean } = X;
const RP = C.relatedParty, MG = C.management, CT = C.contingent, IS = ST[0];
const pct = (a, c) => { const v = Math.round((a / c - 1) * 100); return `${v >= 0 ? '+' : '−'}${Math.abs(v)}%`; };

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: sales +19%, profit before the land sale −4%',
  blocks: [
    { p: `Revenue was ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueYoY)}%), the fifth double-digit quarter in a row. Health Care grew 23.5%, Safety & Industrial 23.0%, Transportation & Electronics 14.4% and Consumer 13.4%. But EBITDA slipped to ₹${Q1.ebitda} cr and the margin fell from ${n1(Q1.opmPrior)}% to ${n1(Q1.opm)}%. Profit before tax and exceptional items fell ${n1(Math.abs(Q1.pbtYoY))}% to ₹${n0(Q1.pbtPreExc)} cr, "primarily due to the impact of Indian Rupee depreciation" in the company's words.` },
    { p: `Reported net profit rose ${n1(Q1.patYoY)}% to ₹${n0(Q1.pat)} cr only because of a ₹${n1(Q1.landGain)} cr gain on selling land and a building at Pimpri, Pune, for ₹${ONE.landPrice} cr. At a normal tax rate and without the gain we put net profit at about ₹${n0(cleanPat.Q1FY27)} cr, against ₹${n0(Q1.patPrior)} cr a year earlier. The shares closed almost unchanged on the day (14-Aug-2026) and fell 11% by 30-Sep-2026.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: up from ₹1,196 cr to ₹1,423 cr in a year', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Results filings' },
      { type: 'line', title: 'EBITDA margin: lower in each quarter since Q2FY26', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 12, max: 22, source: 'Screener.in; results filings' },
    ] },
    { callout: `**What to expect:** the company gives no guidance and holds no quarterly call. Comparisons get harder: Q2FY26 had a ${n1(SQ.find(q => q.q === 'Q2FY26').opm)}% margin. Our FY27E margin of {{F.ebitdaMargin.0|pct}} assumes the remaining three quarters average a little above Q1. New Managing Director Aseem Joshi's stated priorities are sales execution, local R&D, local supply and people.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: good cash, clean audit, and a long tail of tax disputes',
  blocks: [
    { p: `Cash from operations over FY22-26 was ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr against reported profit of ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr, so profits turn into cash. The auditor (B S R & Co. LLP) gave a clean opinion on FY26 and named revenue recognition as its key audit matter. The main judgement is what 3M India should pay its parent group for goods, technology and services.` },
    { exhibit: { type: 'table', title: 'Tax and customs disputes, settled and open', head: ['Matter', 'Amount (₹ crore)', 'Status at Mar-2026'], wide: [2], rows: [
      ['Income tax, FY05-FY14', n1(ONE.vsvFY25), 'Settled under the Vivad se Vishwas scheme; booked in Q4FY25'],
      ['Income tax, FY15-FY23 (transfer pricing)', n1(ONE.apaTotal), 'Settled: Advance Pricing Agreement signed 23-Feb-2026; tax and interest booked in Q3FY26'],
      ['Customs duty on imports from group companies, Dec-2011 to Feb-2014', n1(CT.customsDri), 'A Directorate of Revenue Intelligence show-cause notice (8-Dec-2016) "proposing to demand differential duty"; an order of 1-Oct-2017 confirmed the demand. The company lists it among "claims against the Company not acknowledged as debts": no provision made'],
      ['Other tax claims (income, sales, service, excise, GST)', n1(CT.incomeTax + CT.salesTax + CT.serviceTax + CT.excise + CT.gst + CT.customs - CT.customsDri), 'Contingent, not provided'],
    ], source: `AR FY26, PDF pages 210-211 (contingent liabilities) and 212 (tax)` } },
    { p: `The customs claim equals about ₹${n0(CT.customsDri / X.shares)} a share, or ${n1(CT.customsDri / X.mcap * 100)}% of market value: a manageable one-off if it were lost, and a claim the company does not accept. The good news is that income-tax claims not provided for fell from ₹${n0(CT.incomeTaxFY25)} cr to ₹${n0(CT.incomeTax)} cr in a year.` },
    { callout: '**Accounting flag: AMBER.** The accounts look sound, but reported profit needed large adjustments in FY25, FY26 and Q1FY27, and the remaining customs dispute is about the same subject. Always read this company before one-offs.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 3M Company held ${D.ownership.categoriesPct.promoter}%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.pub}%, across ${n0(D.ownership.shareholders)} shareholders. No promoter shares are pledged. With 1.13 crore shares in all and 28 lakh in public hands, the stock trades thinly, and small orders can move it.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named holders (31-Mar-2026)', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([h, v]) => [h, n1(v) === '75.0' ? '75.0' : v.toFixed(2)]), source: `Exchange shareholding pattern, Mar-2026. Mutual funds together held ${D.ownership.mutualFundsMar26}%` } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: properly run for its parent, with thin communication for everyone else',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', '3M Company, 75%, unchanged; two nominees on the board', 'Positive: technology; but its priorities rule'],
      ['Management', `MD ${MG.md}. CFO ${MG.cfo}`, 'New team: the MD is six months in'],
      ['Board', `Chair ${MG.chair}; other independents ${MG.independents}`, 'Independent chair; mostly new'],
      ['Related parties', `Purchases ₹${n0(RP.purchases.FY26)} cr, royalty ₹${n0(RP.royalty3M.FY26)} cr, fees ₹${n0(RP.mgmtFee.FY26)} cr with the group; limits approved by shareholders in Mar-2026`, 'Watch: low royalty, large purchases'],
      ['Capital allocation', 'Payout raised from zero to ~80-100% since FY23; capex ~1% of revenue', 'Positive, if local capacity is not starved'],
      ['Disclosure', 'Segment data each quarter and occasional investor presentations, but no quarterly call or guidance', 'Below average'],
      ['Audit', MG.auditor, 'Neutral'],
    ], source: 'AR FY26 and AGM notice; postal ballot notice (24-Feb-2026); AGM proceedings (26-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'GAM flags', head: ['Flag', 'Colour', 'Why'], wide: [2], rows: [
      ['Governance', '**AMBER**', 'Large dealings with the parent, a new management team and thin disclosure; no sign of abuse'],
      ['Accounting', '**AMBER**', 'Clean audit, but large one-offs three years running and an open customs dispute'],
      ['Predictability', '**AMBER**', 'Sales are steady; margins follow the rupee'],
      ['Earnings momentum', '**AMBER**', 'Sales +19%, profit before one-offs −4% in Q1FY27'],
      ['Competitive position', '**GREEN**', 'Approved products and strong brands; 50% ROCE'],
      ['Valuation', '**RED**', `${n1(X.trailCleanPe)}x trailing earnings before one-offs for ~${Math.round(epsCagr)}% growth`],
    ], source: 'GAM Research' } },
  ],
};

const eng = (k, i) => `{{F.${k}.${i}|${k === 'eps' ? 'n2' : /Growth|Margin/.test(k) ? 'pct' : 'num'}}}`;
const row = (t, k, last) => [t, last, eng(k, 0), eng(k, 1), eng(k, 2)];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is in line with the only broker; we have higher sales and a similar margin',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore; before exceptional items)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      row('Revenue', 'sales', n0(A.sales[b])), row('growth', 'salesGrowth', `${n1(A.salesGrowth[b])}%`), row('EBITDA', 'ebitda', n0(A.ebitda[b])), row('EBITDA margin', 'ebitdaMargin', `${n1(A.ebitdaMargin[b])}%`),
      row('Other income', 'otherIncome', `${n0(F26.otherIncome)} (before the labour-code charge)`), row('Net profit', 'pat', `${n0(A.pat[b])} (clean ${n0(cleanPat.FY26)})`),
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])} (clean ${n0(cleanEps.FY26)})**`, ...[0, 1, 2].map(i => `**${eng('eps', i)}**`)] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs ICICI Securities (23-Mar-2026, before the last two results)', head: ['', 'GAM FY27E', 'ICICI FY27E', 'GAM FY28E', 'ICICI FY28E'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(IS.revenue.FY27E), n0(F.sales[1]), n0(IS.revenue.FY28E)],
      ['EBITDA margin', `${n1(F.ebitdaMargin[0])}%`, `${n1(IS.margin.FY27E)}%`, `${n1(F.ebitdaMargin[1])}%`, `${n1(IS.margin.FY28E)}%`],
      ['EPS (₹)', n0(F.eps[0]), n0(IS.eps.FY27E), n0(F.eps[1]), n0(IS.eps.FY28E)],
      { hl: true, cells: ['**GAM EPS vs ICICI**', `**${pct(F.eps[0], IS.eps.FY27E)}**`, '', `**${pct(F.eps[1], IS.eps.FY28E)}**`, ''] },
    ], source: 'ICICI Securities (23-Mar-2026); GAM estimates' } },
    { p: `**How we get there.** (1) Revenue {{F.salesGrowth.0|pct}} in FY27E: below Q1's 19% because we think part of that was price and the comparisons get harder; then about 11%, the FY22-26 average. (2) EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}: price rises recover most of the rupee hit, but FY26's ${n1(A.ebitdaMargin[b])}% is not regained. (3) Other income falls as cash is paid out. (4) Tax at ${AS.taxRate[0]}%. From clean FY26 EPS of ₹${n0(cleanEps.FY26)}, EPS is flat in FY27E and grows ~${Math.round(epsCagr)}% a year to FY29E. Last four quarters, clean: ₹${n0(trailClean)}. The ₹${n0(Q1.landGain)} cr land gain is left out of FY27E.` },
  ],
};
module.exports = { q1, quality, ownership, governance, forecasts };

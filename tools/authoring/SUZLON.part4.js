// Suzlon report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./SUZLON.ctx');
const { C, D, F, A, AS, n0, n1, n2, b, SQ, QL, Q1, FY26, ST, epsPre, epsCagr, rup, sd } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record deliveries, but EBITDA flat and margin down 3.6 points',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%) on ${Q1.deliveriesMw} MW (+${Q1.deliveriesYoY}%) and a higher revenue per MW (₹${Q1.aspCrPerMw} cr vs ₹${Q1.aspPrevCrPerMw} cr, more EPC scope); contribution ₹${n0(Q1.contribution)} cr (${Q1.contributionPct}% vs ${Q1.contributionPrevPct}%); EBITDA ₹${Q1.ebitda} cr (${Q1.ebitdaPct}% vs ${Q1.ebitdaPrevPct}%); depreciation ₹${Q1.dep} cr (+51%) and net finance cost ₹${Q1.netFinance} cr (+43%); PBT ₹${Q1.pbt} cr; deferred tax ₹${Q1.taxDeferred} cr; profit ₹${Q1.pat} cr (−6%). Management blamed (1) a richer EPC mix (32% vs 22%), (2) ${rup(Q1.upfrontCosts)}, (3) lower operating leverage as ${rup(Q1.deferredDeliveries)}. Profit missed press-reported estimates of ~₹400 cr and the stock fell ~10% on the day (Business Today, 28-Jul-2026). Net cash fell slightly to ₹${n0(Q1.netCash)} cr as inventory rose ₹660 cr; receivables fell ₹597 cr.` },
    { exhibit: { type: 'table', title: 'What management said (May-Jul 2026)', head: ['Topic', 'Comment', 'Source'], wide: [1], rows: [
      ...C.guidance.map(([t, c, s]) => [t, rup(c), s.split(';').map(k => (C.src[k.trim()] || {}).t?.split(' (')[0] || k).join('; ')]),
      ['Pricing', '"More or less same" on WTG prices despite rupee depreciation; steel largely pass-through except some PSU contracts; WTG margins "don\'t think materially can go down" (May-2026)', 'Q4FY26 and Q1FY27 calls'],
      ['Working capital', 'Receivable build-up from PSU contracts was "factored into the tender pricing"; mostly funded by non-fund-based limits; EPC does not worsen the cycle', 'Q4FY26 and Q1FY27 calls'],
    ], source: 'Q4FY26 call (25-May-2026), investor meet (12-Jun-2026), Q1FY27 call (28-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +23% in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EBITDA: flat year on year in Q1FY27', unit: 'EBITDA (₹ crore)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: tax credits, receivables and a decade of restructurings to read through',
  blocks: [
    { p: `Four things to watch. (1) **Deferred tax**: ₹1,388 cr of net DTA credits in FY25-26 are in reported profit (chapter "Tax losses & reported profit"). (2) **Receivables**: ₹${n0(A.receivables[b])} cr at Mar-2026, 137 debtor days against 72 in FY23, mostly PSU contracts; cash from operations was ₹${n0(A.cfo[b])} cr (${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA) after ₹${n0(A.cfo[b - 1])} cr in FY25. (3) **Exceptional items**: large gains in FY21 (₹803 cr) and FY23 (₹2,719 cr) from debt restructuring, and a ₹70 cr arbitration gain in FY26 (SE Forge). (4) **Below-EBITDA costs**: finance cost includes ₹239 cr of bank charges on guarantees that scale with revenue, and ₹93 cr of non-cash ESOP cost sits in employee cost. A 2026 NCLT scheme set the parent's accumulated losses against reserves (no P&L effect).` },
    { exhibit: { type: 'table', title: 'Items between EBITDA and reported profit (₹ crore)', head: ['Item', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Exceptional gain / (loss)', '(54)', '–', '70', '–'],
      ['Tax: charge / (credit)', '(1)', '(625)', '(741)', '84'],
      ['of which net DTA created', '–', '639', '749', '(charge)'],
      ['Bank charges inside finance cost', 'n.a.', '149', '239', 'n.a.'],
      ['ESOP charge (non-cash)', 'n.a.', '115', '93', 'n.a.'],
    ], source: 'AR FY24 segment note; AR FY26 MD&A; Q1FY27 presentation' } },
    { callout: '**Accounting flag: AMBER.** The audited accounts disclose the DTA credits clearly and the company itself separates them; nothing suggests aggressive revenue recognition. The flag reflects how far reported profit has diverged from cash and from a normal tax charge, the size of receivables, and a history of exceptional items. Read Suzlon on EBITDA, PBT before exceptional items and cash flow, not on reported PAT.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group (the Tanti family and its companies) held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. At Mar-2026 FPIs held ${D.ownership.categoriesMar26.fpi}% (incl. foreign bodies), mutual funds, insurers and banks ${D.ownership.categoriesMar26.mfInsuranceBanks}%, companies and trusts ${D.ownership.categoriesMar26.corporatesTrusts}% and resident individuals ${D.ownership.categoriesMar26.residentIndividuals}%. ${rup(D.ownership.trend)}. Promoter shares are not pledged (declaration as on 31-Mar-2026), a change from 2009-2012, when promoters had pledged a large part of their stake (press reports of the time).` },
    ...base.blocks,
    { callout: '**So what:** with under 12% held by the founders and ~53% by the public, Suzlon behaves like a widely held, retail-heavy stock: it moved from ₹1.70 (Mar-2020) to ₹83 (Sep-2024) and back to ₹39.49. Expect high volatility around results and order announcements, and little promoter "skin" to anchor it.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professionalised company with a family board and a costly past',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Tanti family 11.7%; ~1.5% sold in a Jun-2025 block deal; no pledge at Mar-2026', 'Neutral: low stake, recent seller'],
      ['Management', 'Group CEO Ajay Kapur (ex-MD, Ambuja Cements) since May-2026; Group CFO Rahul Jain since Q2FY26; J.P. Chalasani (CEO through the turnaround) now Group Executive Counsel', 'Positive, but new'],
      ['Board', rup(C.governance.board), 'Family-led board'],
      ['Related parties', rup(C.governance.relatedParties), 'Watch'],
      ['Track record', 'Debt-funded expansion led to losses FY15-FY22, negative net worth and two restructurings in which lenders and shareholders took dilution', 'Negative history'],
      ['Capital allocation', 'No dividend; capex ~₹700 cr a year; DevCo capped at ₹500 cr; new businesses (solar, BESS, exports)', 'Mixed'],
      ['Disclosure', 'Quarterly deliveries, commissioning, order book in MW, segment data and DTA amounts; no order values', 'Good'],
      ['Dilution', rup(C.governance.esop), 'Small'],
    ], source: 'AR FY26; Q4FY26, Q1FY27 calls; NSE filing (5-May-2026)' } },
  ],
};

const withEps = ST.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is in line with the street; FY27E is lower because we charge a full book tax',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Profit before tax (FY26 before ₹70 cr exceptional gain)', n0(A.pbt[b] - 70), '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      ['Net profit (FY26 reported)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹; FY26 before one-offs)**', `**${n2(epsPre[2026])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...withEps.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n2(s.eps.FY27E) : '–', n2(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      ['Motilal Oswal adj. PAT (₹ cr)', '2,605', '2,992', `${Math.round((F.pat[1] / 2992 - 1) * 100)}% (PAT)`],
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'MOSL (28-Jul-2026; DSIJ summary), DR Choksey (30-Jul-2026), Geojit (11-Aug-2026), as reported' } },
    { p: `Why we differ: (1) FY27E: MOSL's adjusted PAT of ₹2,605 cr implies a much lower tax charge than our 23% book rate (management guides a deferred-tax charge, ~22% in Q1) and a margin near 17%, against our {{F.ebitdaMargin.0|pct}} after the weak Q1; (2) FY28E revenue is close to the street (₹{{F.sales.1|num}} cr vs ₹26,243-26,921 cr) and our margin ({{F.ebitdaMargin.1|pct}}) is between MOSL (16.9%) and Anand Rathi (17.8%); (3) depreciation (₹{{F.dep.1|num}} cr) and finance cost (₹{{F.interest.1|num}} cr) keep rising with the new factories and bank guarantees. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(epsPre[2026])} before one-offs to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

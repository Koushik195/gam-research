// Premier Energies report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./PREMIERENE.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, FY26, latest, epsCagr } = X;
const MG = C.management;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +35%, margin 29%, order book ₹15,000 cr; the step-up comes in H2 as the new cell line ramps',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueYoY)}% YoY, +10% QoQ), operating EBITDA ₹${n0(Q1.opEbitda)} cr (${n1(Q1.opEbitdaMargin)}%, against 30.1% a year earlier), profit ₹${n0(Q1.pat)} cr (₹${n0(Q1.patAttrib)} cr after minorities, EPS ₹${Q1.eps}). Transcon added ₹${n0(Q1.segments.transformers.rev)} cr of revenue. Cells ran at ${Q1.cellCuf}% (${Q1.cellProductionMW} MW) and modules at ${Q1.moduleCuf}% (${Q1.moduleProductionMW} MW; Seetharampur ramping from July). Depreciation was only ₹${n0(Q1.dep)} cr because the new lines were not yet capitalised; employee and other costs rose 50-70% on advance hiring. New solar orders ₹${n0(Q1.newOrdersSolar)} cr; order book ₹${n0(Q1.orderBook)} cr (${Q1.orderBookGW} GW, all domestic). Net debt rose to ₹${n0(Q1.netDebt)} cr on ₹${n0(Q1.capex)} cr of capex. The results beat PL's and MOSL's estimates at the EBITDA level.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 7-Aug-2026; Q4FY26 call, 15-May-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Margin', '29-30% operating EBITDA margin, plus or minus 100-150 bps, to be maintained; order book priced at similar margins'],
      ['Cells', '7 GW line: trial runs Aug-2026, first revenue Sep-2026, 50-60% utilisation by Nov-2026, at least ~70% in the Mar-2027 quarter; brownfield second 7 GW possible at 30-40% lower capex'],
      ['DCR demand', '"DCR, we are sold out... selling now only for FY28"; C&I clients blocking FY28 capacity; non-DCR rush before the Dec-2026 deadline'],
      ['Pricing', 'DCR modules ~24-24.5 cents (rooftop), ~22 cents (KUSUM); cell prices stable; silver risk passed to customers in new orders'],
      ['Depreciation and cost', 'Back to 5-year lives; ~₹240-250 cr a quarter from Q3FY27; Seetharampur needs ~40% less labour per GW'],
      ['Capex and funding', '~₹12,000 cr over three years; FY27 ₹5,100 cr; debt/equity ~1x and debt/EBITDA ≤1.5x; "no concrete plan to raise any primary capital in the near future"'],
      ['New businesses', 'Transformer revenue to more than treble in three years; BESS 6 GWh phase 1 under way; US cell JV 24-30 months; Europe office'],
    ], source: 'Q1FY27 call transcript (filed 13-Aug-2026); Q4FY26 call transcript' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +35% YoY in Q1FY27', unit: 'Revenue (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Depreciation fell after accelerated write-offs ended; rises from Q2FY27', unit: 'Depreciation (₹ crore)', x: QL, series: [{ name: 'Depreciation', values: SQ.map(q => q.dep), fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 call' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but a provision reversal in FY26 revenue and cash that lagged profit',
  blocks: [
    { p: `**Cash.** Operating cash was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA (${Math.round(A.cfo[b - 1] / A.ebitda[b - 1] * 100)}% in FY25), as inventory rose ₹712 cr (stock built ahead of the new module line and the Middle East disruption). Over FY22-26 operating cash (₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr) was close to profit (₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr).` },
    { p: `**What sits in revenue and other income.** FY25 revenue was cut by a ₹${n0(-FY26.ldProvisionFY25)} cr provision for liquidated damages (customer claims); in FY26 ₹${n0(FY26.ldReversal)} cr of it was reversed into revenue (AR note 23), flattering FY26 EBITDA by ~3% and depressing FY25's. Other income (₹202 cr) includes ₹43 cr of government grants, ₹39 cr of investment gains and a ₹33 cr FX gain. **Depreciation:** accelerated depreciation on old Mono PERC lines inflated FY25 (₹498 cr) and H1FY26, so reported EPS understates FY25-H1FY26 profit and overstates the step-up after it. **Audit:** Deloitte Haskins & Sells, unmodified. Hedging losses on silver and aluminium sit in OCI until settled.` },
    { callout: '**Accounting flag: AMBER (light).** Nothing suggests the numbers are wrong and the auditor is a large firm. We flag the FY25/FY26 liquidated-damages swing, the depreciation-policy noise and the drop in cash conversion; we use reported figures and our forecasts carry no one-offs.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. Named holders (Mar-2026, AR FY26): ${D.ownership.named.map(([nm, p]) => `${nm} ${p}%`).join('; ')}. On 25-May-2026 promoter-group members sold ~5.3% (~₹2,290 cr at ~₹955) to institutions including Quant MF and Nomura; GEF Capital, the pre-IPO investor, halved its stake to 5.5% during FY26. No shares are pledged. Domestic institutions rose from 6.7% (Sep-2024) to 18%.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-led company with a professional team; promoters are selling down',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', `${MG.md}; ${MG.chairman}`, 'Aligned (57% MD stake), but selling down'],
      ['Management', `CFO ${MG.cfo}; ${MG.cbo}; ${MG.cso}`, 'Execution on capacity and cost has been strong'],
      ['Capital allocation', '₹12,000 cr programme across cells, wafers, BESS, inverters, frames, transformers; Transcon at a full price; KSolare dropped', 'Watch: breadth of bets, debt'],
      ['Disclosure', 'Single segment until Q1FY27; no product margins; detailed decks (production, order book, utilisation)', 'Adequate'],
      ['Personal guarantees', 'MD\'s personal guarantees for group borrowings (₹261 cr at Mar-2025) were nil at Mar-2026 (AR FY26 related-party note)', 'Positive: the company now borrows on its own credit'],
      ['Audit and rating', `${MG.auditor}; ${MG.rating}`, 'Positive'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; CRISIL and CARE' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is at or below the street: a slower cell ramp in FY27, lower margins and depreciation that nearly quadruples',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['Operating EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Net profit after minorities', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'MOSL and PL result updates (7-Aug-2026)' } },
    { p: `Why we differ: (1) revenue: ₹{{F.sales.0|num}} cr in FY27E against ~₹13,100 cr at PL and MOSL, because new-line output lands mostly in Q4; (2) margin: {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, between PL and MOSL in FY28E and below guidance; (3) depreciation ₹{{F.dep.0|num}} / {{F.dep.1|num}} / {{F.dep.2|num}} cr as ~₹11,000 cr of capex is commissioned (FY26: ₹${n0(A.dep[b])} cr); (4) a tax-plus-minorities rate of ${AS.taxRate[0]}-${AS.taxRate[2]}%. EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E and falls in FY29E, when depreciation outruns EBITDA growth.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

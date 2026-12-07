// GE Vernova T&D report, part 3: orders and backlog, HVDC, exports and the parent, and the moat scorecard.
const X = require('./GVT&D.ctx');
const { C, D, F, AS, BL, n0, n1, SA, SQ, A26, FY26, Q1, rup } = X;
const OB = SA.filter(a => a.orders);

const orders = {
  id: 'orders', nav: 'Orders & backlog', kicker: 'Demand', title: `Orders and backlog: ₹${n0(Q1.orderBook)} cr in hand (3.4x revenue), but base ordering slowed in 2026`,
  blocks: [
    { p: `Orders rose from ~₹5,800 cr in FY24 to ₹10,778 cr in FY25 (+86%, incl. one large export order) and ₹14,776 cr in FY26 (+37%), of which ₹8,610 cr came in Q4FY26 with the Khavda-South Olpad VSC HVDC. The backlog went from ₹3,723 cr (Mar-2022) to ₹${n0(FY26.orderBook)} cr (Mar-2026). Management's "base" business (AC products and substations, excluding HVDC and large export orders) runs at ₹7,000-8,000 cr of orders a year by its own guidance. In Q1FY27 orders were only ₹${n0(Q1.orders)} cr (−30%): domestic ₹${n0(Q1.domesticOrders)} cr (−56%) because TBCB awards were soft in Jan-Mar 2026, exports ₹${n0(Q1.exportOrders)} cr (+129%). Execution outran intake and the backlog slipped to ₹${n0(Q1.orderBook)} cr. Management says the TBCB pipeline improved from June and keeps the base-order guidance; brokers model ~13% a year (MOSL).` },
    { pair: [
      { type: 'column', title: 'Orders booked by year (FY24 derived)', unit: '₹ crore', x: OB.map(a => a.fy), series: [{ name: 'Orders', values: OB.map(a => a.orders), fmt: 'num' }, { name: 'Revenue', values: OB.map(a => a.rev), fmt: 'num' }], labels: 'all', source: 'AR FY25, FY26; Q4FY26 presentation' },
      { type: 'column', title: 'Backlog by customer (Jun-2026): 77% private', unit: '% of the ₹20,930 cr backlog', x: ['Private developers', 'Central utilities and PSUs', 'State utilities'], series: [{ name: 'Share', values: [77, 21, 2], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { callout: `**So what:** the backlog covers FY27-28 revenue comfortably even if orders stay soft; our FY27E revenue (₹{{F.sales.0|num}} cr) is ~${Math.round(F.sales[0] / Q1.orderBook * 100)}% of the Jun-2026 backlog. The risk is FY29 onward, where we need base orders near guidance plus the HVDC ramp. Every ₹1,000 cr of base orders missed is ~₹${n0(1000 * F.ebitdaMargin[2] / 100 * 0.745 / F.shares)} of FY29E EPS at our margin.` },
  ],
};

const hvdc = {
  id: 'hvdc', nav: 'HVDC', kicker: 'Growth driver', title: 'HVDC: two large wins in nine months, revenue mostly from FY29',
  blocks: [
    { exhibit: { type: 'table', title: 'HVDC projects (values not disclosed)', head: ['Date', 'Project', 'Source'], wide: [1], rows: C.hvdc.map(([d, t, s]) => [X.sd(d), rup(t), s.split(',').map(k => `${(C.src[k.trim()] || {}).what || k} (${(C.src[k.trim()] || {}).published || ''})`).join('; ')]), source: 'GE Vernova press releases; company calls; PL Capital' } },
    { p: `**Why HVDC matters.** Long-distance renewable evacuation (Rajasthan, Gujarat, Ladakh) needs HVDC, and only three or four global firms can build a full converter station. GE Vernova T&D India commissioned the 6 GW Champa-Kurukshetra link in the past, is building India's largest VSC system for Adani (completion targeted 2030) and was lowest bidder in Sep-2026 for POWERGRID's ±800 kV Barmer-South Kalamb link (two 3,000 MW stations), against Hitachi Energy India. PL estimates the company's share of the ₹24,970 cr project at ~50% (~₹12,500 cr); the company has not disclosed values for either project. Localisation helps: on earlier projects only a third of the transformers could come from India; now all can, and valve and controls lines are being built at Pallavaram (₹140 cr).` },
    { p: `**Timing.** HVDC revenue is back-ended. For Khavda, the first two years are "largely engineering and securing the supply chain"; most revenue starts in FY29 (CFO, May-2026). For Barmer, management expects ~10-15% of execution in the first two years and the bulk over the following ~2.5 years (PL meet, 22-Sep-2026). We therefore keep FY27-28E growth driven by the AC business and let HVDC lift FY29E (domestic revenue +${Math.round((BL.FY29E.domestic / BL.FY28E.domestic - 1) * 100)}%). Management says HVDC orders will not materially dilute margins; their bought-out content (civil works excluded, but valves, controls and imported components included) usually means a lower gross margin, which is one reason our margin eases to {{F.ebitdaMargin.2|pct}} in FY29E.` },
    { callout: '**Risks specific to HVDC:** a first-of-its-kind VSC build in India, right-of-way delays on the transmission lines that could hold up commissioning (management: the converter-station scope can progress inside its boundary), and liquidated damages on fixed-price turnkey work. The Barmer award was not yet an LOA on 30-Sep-2026.' },
  ],
};

const exports_ = {
  id: 'exports', nav: 'Exports & the parent', kicker: 'Exports', title: 'Exports: a third of revenue, high margins, and mostly decided by GE Vernova',
  blocks: [
    { p: `Export revenue was ₹${n0(X.A25.exportRev)} cr in FY25 and ₹${n0(A26.exportRev)} cr in FY26 (${Math.round(A26.exportRev / A26.rev * 100)}% of revenue), helped by one large, very profitable export order booked in FY25 (export orders were ₹3,200 cr that year). Exports earn 4-6 percentage points more margin than domestic work (Q1FY27 call). But export orders fell to ₹1,183 cr in FY26 and the export share of revenue to ${Q1.exportRevSharePct}% in Q1FY27; exports are only 10-15% of the current backlog. 80-90% of export orders come from GE Vernova group entities, which decide which factory serves a project; the parent serves European HVDC from its own European plants, and US data-centre demand partly through Prolec, the North American transformer maker the parent now owns fully; management says India's factories will still benefit from those orders (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Large related-party export opportunities', head: ['Approval', 'Status at 30-Sep-2026', 'Source'], wide: [1], rows: C.rpt.map(([w, t, s]) => [w, rup(t), s]), source: 'Q4FY26 call (19-May-2026), Q1FY27 call (7-Aug-2026), PL (22-Sep-2026)' } },
    { callout: `**Our forecast:** exports ₹${n0(BL.FY27E.exports)} / ₹${n0(BL.FY28E.exports)} / ₹${n0(BL.FY29E.exports)} cr in FY27-29E (+11-12% a year, in line with management's 10-15% for base export orders), so the export share falls to ~${Math.round(BL.FY29E.exports / (BL.FY29E.exports + BL.FY29E.domestic) * 100)}% by FY29E. Neither the ₹1,300 cr US order nor the ₹3,000 cr project is in our numbers: they are upside, but they depend on the parent and its customers, not on this company.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real technology edge in HVDC, borrowed from the parent; in AC equipment, a strong position in a market adding capacity',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict:** a narrow moat in HVDC and the highest-voltage products, where few global suppliers compete, but it rests on technology the parent owns and licenses (~3% of revenue in fees). In transformers and switchgear the advantage is execution and capacity in a shortage, which competitors are copying. Returns should fall from today\'s 50%+ ROE toward those of a good capital-goods maker over time, not stay at the FY26 peak.' },
  ],
};

module.exports = { orders, hvdc, exports: exports_, moat };

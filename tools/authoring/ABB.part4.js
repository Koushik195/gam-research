// ABB India report, part 4: Q2CY26 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ABB.ctx');
const { C, D, F, A, n0, n1, b, SQ, latest, epsCagr, eps26core, streetEps, ourVsStreet, GAIN } = X;
const MG = C.management, Q2 = C.q2cy26, H1 = C.h1cy26, RY = C.royalty, RPT = C.rpt;
const QS = SQ.map(q => q.q);

const q2 = {
  id: 'q2', nav: 'Q2CY26 & outlook', kicker: 'Latest quarter', title: 'Q2CY26: revenue +21% and orders +50%, but EBITDA margin 12.6% (10.8% without forex gains)',
  blocks: [
    { p: `Revenue ₹${n0(Q2.revenue)} cr (+${Q2.revenueGrowthPct}%), EBITDA ₹${n0(Q2.ebitda)} cr (${Q2.ebitdaMarginPct}% against 13.6% a year earlier), profit from continuing operations ₹${n0(Q2.adjPat)} cr (+8%). Gross margin fell 274 bp to ${Q2.grossMarginPct}% as material cost reached ${Q2.materialPct}% of revenue; a forex gain worth ~1.6-1.8% of revenue held EBITDA up (MOSL: 10.8% without it). H1CY26: revenue ₹${n0(H1.revenue)} cr (+${H1.revenueGrowthPct}%), EBITDA margin ${H1.ebitdaMarginPct}% (16.1% in H1CY25), adjusted PAT ₹${n0(H1.adjPat)} cr (−11%), EPS ₹${H1.adjEps}. Q1CY26 reported profit of ₹1,784 cr includes ₹${n0(GAIN)} cr from the Robotics sale (discontinued operations).` },
    { exhibit: { type: 'table', title: 'What management said (Q2CY26 call, 31-Jul-2026; Q4CY25 call, 23-Feb-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Demand', 'Orders +50% in Q2, all base orders; data centres, metals & mining, oil & gas, buildings; ABB group\'s India orders grew faster (+82%) because some were booked by overseas ABB units'],
      ['Margins', 'Pressure for the next 2-3 quarters from copper, aluminium, silver and the rupee; two list-price increases in Electrification; would not commit to mid-teens EBITDA; Feb-2026: PAT margin "corridor" of 12-15%'],
      ['Execution', '~40% of the ₹11,898 cr backlog executable in the next two quarters, the rest across 2027; West Asia disruption hit Q1 deliveries'],
      ['Capacity', 'Sixth manufacturing location (second Nelamangala site) running; USD 75-80 mn capex; utilisation kept at 80-90% with 15-20% headroom; data-centre demand may outrun capacity in 2027-28'],
      ['Robotics proceeds', 'Paid out: ₹90 interim dividend = Robotics proceeds plus 50% of normal earnings'],
      ['Leadership', `CFO T.K. Sridhar named Managing Director from 1-Jan-2027 (Sanjeev Sharma's successor); search for a new CFO`],
      ['Guidance', 'No numeric guidance; aim for double-digit revenue growth'],
    ], source: 'Q2CY26 call transcript (filed 7-Aug-2026); Q4CY25 call transcript (filed 27-Feb-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue (continuing): +21% in Q2CY26', unit: 'Revenue (₹ crore)', x: QS, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in; PL Capital (restated quarters)' },
      { type: 'line', title: 'Quarterly EBITDA margin: 18.6% to 12.6% in a year', unit: 'EBITDA margin (%, Screener basis)', x: QS, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 22, source: 'Screener.in (restated quarters)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, cash-backed accounts; one-off gains and treasury income need stripping out',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in CY25 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over CY21-25 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit, which included ₹460 cr of disposal gains. Three things flatter reported EPS: (1) **one-offs** (CY21 ₹121 cr, CY22 ₹339 cr, CY26 ₹${n0(GAIN)} cr after tax); (2) **treasury income**, ₹352 cr in CY25 (16% of profit before tax), interest on cash that has partly been paid out; (3) **forex gains** inside EBITDA in H1CY26. We value EPS before one-offs and model treasury income on the cash we expect after dividends.` },
    { p: `**Related parties.** CY25: purchases from ABB group ₹${n0(RPT.CY25.purchasesFromGroup)} cr (24% of revenue, up from 20%), sales to group ₹${n0(RPT.CY25.salesToGroup)} cr (10%), royalty, technology and trade-mark fees ₹${n0(RY.royaltyTech.CY25 + RY.trademark.CY25)} cr (4.2%), group IT and management services ₹${n0(RY.groupServices.CY25)} cr (6.3%). Together the fees and services are ~10.5% of revenue, more than the CY25 EBITDA margin. They are approved transactions at arm's length on paper; minority shareholders have no way to test the price.` },
    { callout: '**Accounting flag: GREEN**, with a governance watch on transfer pricing. The numbers are clean and cash-backed; the risk is economic: how much of each rupee of Indian demand stays with the listed company.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 ABB Asea Brown Boveri Ltd (Zurich) held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders (Screener). No shares are pledged. Foreign funds held 12.3% in Sep-2024; domestic institutions 5.4%. The largest outside holders at Dec-2025 were LIC (2.21%), an ICICI Prudential index fund (1.05%) and the NPS Trust (1.00%); the free float is small and index-heavy. ${D.ownership.parent}` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest non-promoter holders (31-Dec-2025)', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([h, p]) => [h, p.toFixed(2) + '%']), source: 'AR 2025, corporate governance report' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a disciplined multinational subsidiary; leadership change on 1-Jan-2027',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'ABB Asea Brown Boveri Ltd (Zurich), wholly owned by ABB Ltd, 75% throughout; chairman and other non-executive directors from ABB group', 'Positive: technology, brand, export access'],
      ['Management', `${MG.md}; CFO ${MG.cfo}`, 'Orderly succession; CFO seat open'],
      ['Capital allocation', 'Capex ~2% of revenue; ~50% payout; disposal proceeds returned as special dividends (CY23, CY26)', 'Shareholder-friendly'],
      ['Related parties', 'Fees 4.2% of revenue and rising; group services 6.3%; 24% of revenue bought from the group; some Indian orders booked offshore', 'Watch'],
      ['Portfolio decisions', 'Power Grids (2019), turbochargers (2022), Robotics (2026) moved out at group\'s initiative; fair-value opinions obtained', 'Neutral: the group decides'],
      ['Disclosure', 'Segment revenue and results every quarter; orders and backlog; no numeric guidance; presentations on the company website', 'Good'],
      ['Audit', MG.auditor, 'Neutral'],
    ], source: 'AR 2025; Q2CY26 call; exchange filings' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.CY27E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our EPS is ${Math.abs(Math.round(ourVsStreet.CY27E))}% below the street for CY27E and ${Math.abs(Math.round(ourVsStreet.CY28E))}% for CY28E: we expect a slower margin recovery`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'CY25', 'CY26E', 'CY27E', 'CY28E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%*`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (CY26E incl. Robotics gain ₹1,658 cr pre-tax)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit (reported)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      ['EPS (reported, ₹)', n1(A.eps[b]), '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      { hl: true, cells: ['**EPS before the Robotics gain (₹)**', `**${n1(A.eps[b])}**`, `**${eps26core.toFixed(2)}**`, '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates. *CY25 growth on continuing revenue against CY24 including Robotics; ex-Robotics +6.5%.' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹, before one-offs)', head: ['Source (date)', 'CY26E', 'CY27E', 'CY28E', 'GAM CY27E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n1(s.eps.CY26E), n1(s.eps.CY27E), n1(s.eps.CY28E), `${Math.round((F.eps[1] / s.eps.CY27E - 1) * 100)}%`]),
      ['Street median', n1(streetEps.CY26E), n1(streetEps.CY27E), n1(streetEps.CY28E), `${Math.round(ourVsStreet.CY27E)}%`],
      { hl: true, cells: ['**GAM Research**', `**${eps26core.toFixed(2)}**`, '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'MOSL (1-Aug-2026), PL Capital (2-Aug-2026), ICICI Direct (3-Aug-2026)' } },
    { p: `Why we are lower: revenue is close to the street (PL: ₹14,676 / 17,257 / 20,549 cr; ours {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr). The gap is margin: we model EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} against PL's 13.7% / 16.2% / 16.5%. H1CY26 ran at 12.7% including forex gains, management will not commit to mid-teens, and a third of the backlog is fixed-price large orders. Our EPS grows ~${Math.round(epsCagr)}% a year from CY25 to CY28E and ~${Math.round((Math.sqrt(F.eps[2] / eps26core) - 1) * 100)}% a year from our CY26E EPS before the gain (₹${eps26core.toFixed(1)}), because CY26 is the margin trough.` },
  ],
};

module.exports = { q2, quality, ownership, governance, forecasts };

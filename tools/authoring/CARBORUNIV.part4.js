// Carborundum Universal report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./CARBORUNIV.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, latest, epsCagr, epsCore, EXC, AS } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const q = C.q1fy27, g = C.guidance;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +17%, profit +23%, guidance raised; the margin is still only 9.5%',
  blocks: [
    { p: `Revenue ₹${n0(q.revenue)} cr (+17%), EBITDA (Screener basis) ₹${n0(q.ebitda)} cr (${q.opm}% vs 9.9% a year earlier): gross margin fell 3.5 points on oil-linked inputs and power and fuel rose 17% (PL, 10-Aug-2026). Segment PBIT: Abrasives ₹${n1(q.abrasives.pbit)} cr (incl. a ₹25 cr Sterling property gain), Ceramics ₹${n1(q.ceramics.pbit)} cr, Electrominerals ₹${n1(q.electrominerals.pbit)} cr (after a ₹17 cr Foskor loss). Profit before tax ₹${n1(q.pbt)} cr, tax ${Math.round(q.tax / q.pbt * 100)}%, minorities ₹${q.nci} cr: owners' profit ₹${n1(q.patOwners)} cr (+23%), EPS ₹${q.eps}. Standalone sales +21.2% to ₹${q.standaloneSales} cr; standalone profit ₹${q.standalonePat} cr (+14% like for like). Capex ₹${q.capex} cr.` },
    { exhibit: { type: 'table', title: 'FY27 guidance (Q1FY27 call, 10-Aug-2026)', head: ['Item', 'Guidance'], wide: [1], rows: [['Consolidated sales', g.consolidatedSales], ['Abrasives', g.abrasives], ['Ceramics', g.ceramics], ['Electrominerals', g.electrominerals], ['Rhodius', g.rhodius], ['Capex', g.capex]].map(r => r.map(rup)), source: 'Q1FY27 call (10-Aug-2026); Q4FY26 call (15-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹1,427 cr in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(s => s.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly EBITDA: no recovery yet', unit: 'EBITDA (₹ crore, Screener basis)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(s => s.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: exceptional charges two years running, a one-off gain in Q1, and minorities that move the bottom line',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to underlying EPS (₹ per share)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Reported EPS', ...[2023, 2024, 2025, 2026].map(y => n1(X.epsRep[y]))],
      ['Owners\' exceptional items after tax (₹ cr)', '+15', '−1', n1(EXC[2025]), n1(EXC[2026])],
      { hl: true, cells: ['**EPS before exceptional items**', ...[2023, 2024, 2025, 2026].map(y => `**${n1(epsCore[y])}**`)] },
    ], source: 'Screener.in; AR FY26 note 29; PL (adjusted vs reported PAT, FY25-26)' } },
    { p: rup(`Four points. (1) **Exceptional items are recurring in practice**: Rs104 cr (FY25, VAW) and Rs135 cr (FY26, Awuko incl. Rs15 cr goodwill, Foskor); more may come as the two closures complete. (2) **One-off gains sit inside segment results**: the Rs25 cr Sterling leasehold gain in Q1FY27 Abrasives is not shown as exceptional; we keep it in FY27E other income. (3) **Minorities matter**: Screener's "net profit" is before minorities (FY26 Rs168 cr vs Rs195 cr to owners, because Foskor's partner bore 49% of its losses); we use owners' profit throughout (CARBORUNIV.patch.js) and put future minorities (~3.5% of pre-tax profit) in the tax line. (4) **VAW**: Rs1,191 cr of assets in a sanctioned subsidiary, a key audit matter for Price Waterhouse (unmodified opinion).`) },
    { callout: '**Accounting flag: AMBER.** Nothing aggressive, but reported earnings have been noisy for two years and depend on judgements about VAW\'s carrying value. We value on EPS before exceptional items and forecast none.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: rup(`At Jun-2026 the promoter group held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}%, across ${n0(D.ownership.shareholders)} shareholders. ${D.ownership.named}`) },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a respected group and candid management; the acquisition record is the weak spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Murugappa group (Ambadi Investments 29.4%); Chairman M M Murugappan (non-executive)', 'Positive: long-term, conservative owner'],
      ['Management', 'MD Sridharan Rangarajan; detailed segment and subsidiary disclosure every quarter; one-year guidance with margins', 'Positive: candid about losses'],
      ['Capital allocation', 'Rhodius, Awuko, Foskor, VAW: two being closed, one sanctioned, one loss-making; FY26 exits after "four to eight quarters" of review', 'Weak record; improving discipline'],
      ['Disclosure', 'Segment, subsidiary and guidance detail above most mid-caps; no split of ceramics growth by product', 'Good'],
      ['Audit', 'Price Waterhouse Chartered Accountants LLP; VAW carrying value a key audit matter', 'Positive'],
      ['Promoter stake', '41.3% (Dec-2023) to 38.9% (Jun-2026)', 'Neutral to watch'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; Screener.in' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our FY28E EPS is in line with PL; we are lower on Abrasives and EMD margins',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Abrasives revenue', n0(X.A26.abRev), ...F.seg.ab.revenue.map(n0)],
      ['Ceramics revenue', n0(X.A26.ceRev), ...F.seg.ce.revenue.map(n0)],
      ['Electrominerals revenue', n0(X.A26.emRev), ...F.seg.em.revenue.map(n0)],
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Net profit (owners)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Annual report; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs PL (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...latest.filter(s => s.eps).map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', ''] },
    ], source: 'PL Q1FY27 note (10-Aug-2026); no other broker estimates found for May-Sep 2026' } },
    { p: `PL models FY27E segment PBIT margins of 9.7% (Abrasives), 21.0% (Ceramics) and 9.3% (Electrominerals); we use ${AS.segments[0].marginPct[0]}%, ${AS.segments[1].marginPct[0]}% and ${AS.segments[2].marginPct[0]}% because Q1 started well below guidance in Abrasives and Foskor was still in the numbers. Our tax line (${AS.taxRate[0]}% incl. minorities) is close to PL's Q1 rate. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(X.epsCoreB)} (before exceptional items) to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

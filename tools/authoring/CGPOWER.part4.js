// CG Power report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./CGPOWER.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, FY26, latest, coreFY26, epsCagr } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: orders strong, execution and margins soft; the semiconductor drag is getting bigger',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueGrowth)}%), EBITDA ₹${n0(Q1.ebitda)} cr (${n1(Q1.ebitdaMargin)}%, against 13.2% a year earlier), owners' profit ₹${n0(Q1.patOwners)} cr (+16%), EPS ₹${Q1.eps}. Brokers called it a miss: Emkay expected ₹3,640 cr of revenue and ₹500 cr of EBITDA; Nomura said adjusted EBITDA was 13% below its estimate. Power Systems grew ${n1(Q1.pwGrowth)}% with a ₹150 cr transformer shipment slipping into Q2, at a record ${Q1.pwEbit}% EBIT. Industrial grew ${n1(Q1.inGrowth)}% at ${Q1.inEbit}% EBIT after a ₹20 cr railway provision. Semiconductors lost ₹${n0(Q1.semisLoss)} cr (₹9 cr a year earlier); management put the total semiconductor impact at ₹43 cr, 132 bp of margin. Other income was ₹${n0(Q1.otherIncome)} cr on the QIP money. Orders: ₹${n0(Q1.orderIntake)} cr; backlog ₹${n0(Q1.orderBook)} cr (+45%).` },
    { exhibit: { type: 'table', title: 'What management said (Jul-2026 and May-2026 calls)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Pricing in power equipment', '"We don\'t see any such stresses ... competition is good always in the market. That will continue to be there with more and more players coming in."'],
      ['Transformer capacity', '75 GVA (power) + ~10 GVA (distribution); Sehore 45 GVA ramps 10 / 30 / 45 GVA over three quarters, built in 12-14 months instead of 24-36'],
      ['Exports', 'Export order intake ~84% higher; no split given; spread across the US, Europe and the Middle East'],
      ['Motors', '"High teens" growth; ~5% price increase after ~17.5% in FY26; full IE3/IE4/IE5 range within 12 months'],
      ['Railways / G.G. Tronics', 'Railways flat or slightly up; Kavach: RDSO approval expected in "4 to 6 weeks"'],
      ['Semiconductors', '"It\'s an investment ... It won\'t slow down"; Renesas to take close to 50% of OSAT capacity; ISM 2.0 being evaluated'],
      ['Guidance', 'None: "we don\'t give any forward-looking statements"'],
    ], source: 'Q1FY27 call (24-Jul-2026); Q4FY26 call (6-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: growth slowed to 14% in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => Math.round(q.rev)), fmt: 'num' }], labels: 'all', source: 'Screener.in; quarterly results' },
      { type: 'line', title: 'EBITDA margin by quarter: 12-14%', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean since FY25, noisy before; watch receivables, grants and the auditor change',
  blocks: [
    { exhibit: { type: 'table', title: 'EPS before exceptional items and discontinued operations', head: C.coreEps.cols, rows: C.coreEps.rows.map(r => r.map((v, i) => (i === 0 ? v : typeof v === 'number' ? (i === 3 ? n0(v) : String(v)) : v))), source: 'AR FY22, FY24, FY25, FY26 (consolidated P&L, exceptional items notes); Screener.in' } },
    { p: `${C.coreEps.fy21} The exceptional gains came from lenders writing off debt (₹1,427 cr FY21, ₹308 cr FY22), deconsolidating bankrupt European subsidiaries, reversing provisions and selling land; FY24's ₹556 cr came from discontinued operations. None of this recurs. Since FY25 the accounts are simpler; the FY26 exceptional charge is a ₹36 cr labour-code catch-up.` },
    { p: `Three things to watch: (1) **cash conversion**: operating cash was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit, as receivables grew 46%; (2) **government grants**: CG Semi books capital grants as receivables as it spends (₹572 cr recognised, ₹361 cr received by Dec-2025) and capex is shown net of grants, so reported capex understates the gross investment; (3) **auditor change**: SRBC & Co (EY network) resigned with effect from 14-Aug-2026 so that CG's auditor matches the network of TII's incoming auditor; the reason given is group alignment, not a disagreement.` },
    { callout: '**Accounting flag: AMBER.** Nothing we found suggests aggressive accounting today, but the history is complicated, cash lags profit, and the auditor is changing.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 promoters held ${D.ownership.categoriesPct.promoter}% (Tube Investments of India ${C.ownershipMar26.tii}% at Mar-2026; the rest Murugappa family entities), foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. At Mar-2026 mutual funds held ${C.ownershipMar26.mutualFunds}%, pension funds ${C.ownershipMar26.pension}% and individuals ${C.ownershipMar26.individuals}%. TII is itself listed: its 56% stake in CG Power is the largest part of TII's value (see our TIINDIA report), so any TII-level need for cash would show up here first.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: transformed by the Murugappa group; the legacy investigations are the old promoters\' problem',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Tube Investments (Murugappa group) since Nov-2020; Chairman Vellayan Subbiah', 'Positive'],
      ['Management', `MD & CEO Amar Kaul since 25-Jul-2024; CFO Susheel Todi. MD pay ${C.remuneration.mdToMedian}x the median employee`, 'Positive; new CEO still building a record'],
      ['Capital allocation', 'Debt repaid; QIP at ₹660 used for capacity; OSAT and Axiro bets sized by subsidy and a small cash price', 'Mixed: big, uncertain semiconductor bet'],
      ['Disclosure', 'No guidance; no business-line split inside segments (motors vs railways, Axiro vs OSAT)', 'Weak'],
      ['Legacy', 'CBI/SFIO/ED investigations into the former promoters; liabilities settled under the resolution plan', 'Watch, low current risk'],
      ['Audit', 'SRBC resigned w.e.f. 14-Aug-2026 to align with TII\'s auditor network', 'Neutral; explained'],
    ], source: 'AR FY22, AR FY26; Q1FY27 call; press reports as cited' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is 8-25% below the street: we assume Power margins ease and semiconductor losses close slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}** (${n1(coreFY26)} before one-offs)`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})${s.epsDerived ? ', derived' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'MOSL (3-Sep-2026), Emkay (26-Jul-2026), Nomura (27-Jul-2026; FY28-29 EPS derived from its quoted 59x/47x P/E at ~₹868)' } },
    { p: `Why we are lower: (1) Power Systems EBIT eases from 23% to ~20.5% by FY29E (MOSL 21%); (2) semiconductor EBITDA stays negative through FY28E (MOSL: breakeven FY28E); (3) the reconciling item between segment and reported EBITDA (₹${n0(AS.unallocated[0])}-${n0(AS.unallocated[2])} cr) grows with the business; (4) other income falls as capex uses the QIP cash. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(coreFY26)} (before one-offs) to FY29E: fast, but slower than the street's 28-33%.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

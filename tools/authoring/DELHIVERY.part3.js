// Delhivery report, part 3: the service lines (transport, PTL, supply chain and new businesses), unit economics, moat scorecard.
const X = require('./DELHIVERY.ctx');
const { C, D, F, n0, n1, sa, sq, SQ, Q1, FY26, G } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25'), f24 = sa('FY24');
const QS = SQ.filter(q => q.expressServicePct != null);

const segments = {
  id: 'segments', nav: 'Express & PTL', kicker: 'Service lines', title: `Transport (express + PTL) is ${Math.round(f26.transportRevenue / FY26.revenueServicesMgmt * 100)}% of revenue and all of the profit; supply chain and new businesses are still loss-making or break-even`,
  blocks: [
    { h: 'Express parcel: volume up, revenue per parcel down, margin in the 15-19% band' },
    { p: `Express service EBITDA (before corporate overheads) was ₹${n0(f26.expressServiceEbitda)} cr in FY26, ${n1(f26.expressServiceEbitda / f26.expressRevenue * 100)}% of express revenue, up from ${n1(f25.expressServiceEbitda / f25.expressRevenue * 100)}% in FY25. It peaked at 18.8% in Q4FY26 and fell to ${Q1.expressServiceMarginPct}% in Q1FY27 as fuel prices and minimum wages rose before prices did. Management's target is 16-18%; the CFO expects the second half of FY27 "closer to the higher end of that range". Revenue per parcel fell from ~₹67.5 a year ago to ~₹${Q1.expressYieldRs} because the acquired Ecom volume and new customers ship smaller, lighter parcels.` },
    { h: 'Part-truckload: the turnaround inside the turnaround' },
    { p: `PTL service EBITDA went from −₹${n0(-f24.ptlServiceEbitda)} cr in FY24 to ₹${n0(f25.ptlServiceEbitda)} cr in FY25 and ₹${n0(f26.ptlServiceEbitda)} cr in FY26 (${n1(f26.ptlServiceEbitda / f26.ptlRevenue * 100)}% of PTL revenue), after the Spoton network was merged and priced up. Q1FY27: tonnage +${n1((Q1.ptlTonnesK / Q1.ptlTonnesQ1FY26K - 1) * 100)}%, revenue +${n1((Q1.ptlRevenue / Q1.ptlRevenueQ1FY26 - 1) * 100)}%, yield close to ₹12 a kg (of a 37-paisa rise, only ~6 paisa was fuel, per the CEO), margin ${Q1.ptlServiceMarginPct}%. ${rs(G.ptlServiceMargin)}.` },
    { pair: [
      { type: 'line', title: 'Service EBITDA margins by quarter: express 15-19%, PTL from 3% to 11-13%', unit: 'Service EBITDA (% of line revenue)', x: QS.map(q => q.q), series: [{ name: 'Express parcel', values: QS.map(q => q.expressServicePct), fmt: 'pct' }, { name: 'PTL', values: QS.map(q => q.ptlServicePct), fmt: 'pct' }], labels: 'last', min: 0, max: 20, source: 'Q4FY26 presentation slide 18; Q1FY27 presentation slide 10' },
      { type: 'column', title: 'Adjusted EBITDA (company) by quarter: ₹76 cr in Q1FY27, half of Q4', unit: '₹ crore (after rent; before ESOP and integration cost)', x: SQ.map(q => q.q), series: [{ name: 'Adjusted EBITDA', values: SQ.map(q => q.adjEbitda), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { h: 'Supply chain services, others and new initiatives' },
    { p: `Supply Chain Services (warehousing) earned ₹${n0(f26.scsAdjEbitda)} cr of adjusted EBITDA on ₹${n0(f26.scsRevenue)} cr of revenue in FY26 after a loss of ₹${n0(-f25.scsAdjEbitda)} cr in FY25; revenue fell ${Math.round((1 - f26.scsRevenue / f25.scsRevenue) * 100)}% as unprofitable contracts were exited. Q1FY27 was −₹${-Q1.scsAdjEbitda} cr as two large new contracts started (management expects them to stabilise over Q2 and early Q3). Others (full truckload, cross-border) lost ₹${n0(-f26.othersAdjEbitda)} cr. New initiatives (Delhivery Local, Rapid, Direct, financial services) lost ₹${n0(-f26.newAdjEbitda)} cr on ₹${n0(f26.newRevenue)} cr of revenue and ₹${-Q1.newInitiativesAdjEbitda} cr in Q1FY27 alone: they are option value today, not profit.` },
    { exhibit: { type: 'table', title: 'Adjusted EBITDA by service line (₹ crore)', head: ['', 'FY25 revenue', 'FY25 adj. EBITDA', 'FY26 revenue', 'FY26 adj. EBITDA', 'Q1FY27 revenue', 'Q1FY27 adj. EBITDA'], rows: [
      ['Transport (express + PTL)', n0(f25.transportRevenue), n0(f25.transportAdjEbitda), n0(f26.transportRevenue), n0(f26.transportAdjEbitda), n0(Q1.transportRevenue), n0(Q1.transportAdjEbitda)],
      ['Supply Chain Services', n0(f25.scsRevenue), n0(f25.scsAdjEbitda), n0(f26.scsRevenue), n0(f26.scsAdjEbitda), n0(Q1.scsRevenue), n0(Q1.scsAdjEbitda)],
      ['Others', n0(f25.othersRevenue), n0(f25.othersAdjEbitda), n0(f26.othersRevenue), n0(f26.othersAdjEbitda), '197', '−12'],
      ['New initiatives', n0(f25.newRevenue), n0(f25.newAdjEbitda), n0(f26.newRevenue), n0(f26.newAdjEbitda), '32', n0(Q1.newInitiativesAdjEbitda)],
      { hl: true, cells: ['**Total**', `**${n0(f25.revenue)}**`, `**${n0(f25.adjEbitda)}**`, `**${n0(FY26.revenueServicesMgmt)}**`, `**${n0(f26.adjEbitda)}**`, `**${n0(Q1.revenue)}**`, `**${n0(Q1.adjEbitda)}**`] },
    ], source: 'Q4FY26 presentation slide 9; Q1FY27 presentation slide 6' } },
  ],
};

const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: 'From reported EBITDA to cash: rent, ESOPs and integration costs explain the gap between ₹640 cr and ₹457 cr',
  blocks: [
    { p: `Three adjustments separate the reported EBITDA (Screener ₹${n0(f26.ebitda)} cr in FY26) from what the company calls adjusted EBITDA (₹${n0(f26.adjEbitda)} cr): (1) rent — Ind AS 116 takes ₹${n0(C.cashflow.FY26.leaseCash)} cr of lease payments out of operating cost; (2) the non-cash ESOP charge (₹${n0(FY26.esop)} cr), which the company adds back; (3) ₹${n0(FY26.integrationCost)} cr of Ecom integration cost, also added back. Our model uses the reported, post-Ind AS 116 basis, counts the lease liability as debt and new leases as capex, and keeps the ESOP charge as a cost.` },
    { exhibit: { type: 'table', title: 'Q1FY27 bridge (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue from services', '2,294', '2,850', '2,931'],
      ['Reported EBITDA (company)', '149', '214', n0(Q1.ebitdaReported)],
      ['+ ESOP charge (non-cash)', '22', '26', n0(Q1.esop)],
      ['− Lease rent actually paid', '95', '111', n0(Q1.leaseRentPaid)],
      ['+ Ecom integration cost', '0', '22', n0(Q1.integrationCost)],
      { hl: true, cells: ['**Adjusted EBITDA**', '**75**', '**151**', `**${Q1.adjEbitda}**`] },
    ], source: 'Q1FY27 earnings presentation slide 8 (adjusted EBITDA bridge)' } },
    { bullets: [
      `**Corporate overheads are stuck at ~9.3% of revenue** (₹${n0(f26.corpOverheads)} cr in FY26; ${Q1.corporateOverheadsPct}% in Q1FY27): wages, technology and G&A grew with revenue. Operating leverage has to come from here.`,
      `**The ESOP charge rises before it falls:** ₹${n0(FY26.esop)} cr in FY26, ₹139 cr in FY27, ₹94 cr in FY28, ₹42 cr in FY29 for options already granted (Q1FY27 presentation). Falling ESOP cost adds ~0.3-0.4 points a year to reported margins after FY27.`,
      `**Transport ROIC 16% (pre-tax, FY26):** adjusted EBIT ₹308 cr on ₹1,925 cr of tangible capital (company's definition, excluding leased assets and goodwill).`,
    ] },
  ],
};

const moatRows = [
  ['Network density and scale', 'Largest express and PTL network: 1 bn+ parcels and ~2 mn tonnes a year, 136 gateways, 4,266 delivery centres, 18,810 pin codes (Q1FY27)', 'Moderate-strong'],
  ['Cost position', 'Express service margin 16-19% in good quarters with prices that rivals could not match profitably (Ecom lost ₹558 cr in 3.5 months before it sold)', 'Moderate'],
  ['Technology and automation', '48 automated sort centres, own mapping and address systems, AGV pilots; capex down to ~4.7% of revenue', 'Moderate'],
  ['Customer lock-in', 'Switching costs for parcel shippers are low; large marketplaces split volume and run captive networks (Ekart, Amazon, Valmo)', 'Weak'],
  ['Pricing power', 'Revenue per parcel fell ~10% in FY26 on mix; fuel passes through with a lag; wage increases are negotiated', 'Weak-moderate'],
  ['Balance sheet', `₹${n0(X.BS.companyCash)} cr of cash and deposits: lets it buy distressed rivals (Ecom) and fund automation`, 'Strong'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: scale and density are real; pricing power is not yet proven',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'Q1FY27 and Q4FY26 presentations and calls; AR FY26 note 36; GAM Research' } },
    { h: 'What the bears say' },
    { bullets: D.critiques.map(rs) },
    { callout: '**Verdict:** a scale moat in a low-margin industry. Density gives Delhivery the lowest cost per parcel among third-party networks, and buying Ecom removed the most aggressive rival. But its biggest customers can and do insource, and revenue per parcel keeps falling. The moat protects volume share more than margins.' },
  ],
};

module.exports = { segments, economics, moat };

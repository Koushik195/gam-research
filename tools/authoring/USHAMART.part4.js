// Usha Martin report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./USHAMART.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, latest, epsCagr, epsCore, epsRep, EXC, AS, PB, SA } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const q = C.q1fy27, g = C.guidance;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +16%, EBITDA +44%, margin 20.1%; volume flat',
  blocks: [
    { p: `Revenue ₹${n0(q.revenue)} cr (+16.4%), operating EBITDA ₹${n0(q.ebitda)} cr (+44%; margin ${q.opm}% vs 16.3% a year earlier and 21.6% in Q4FY26). Volume was flat at ${q.volumeKt} kt: rope ${q.ropeKt} kt (flat), wire ${q.wireKt} kt (+17-19%), LRPC ${q.lrpcKt} kt (−15%). EBITDA per tonne ₹${n0(q.ebitdaPerT)} (+42%). Wire rod cost 7% more than a year earlier and zinc 28% more; both were passed on. Other income was only ₹${q.otherIncome} cr (Q4FY26 had ~₹19 cr of interest on a tax refund), JV share ₹${q.jvShare} cr; PBT ₹${n1(q.pbt)} cr, tax ${Math.round(q.tax / q.pbt * 100)}%, PAT ₹${n0(q.pat)} cr (+41%), EPS ₹${q.eps}. Operating cash ₹${q.ocf} cr, capex ₹${q.capex} cr, net cash ₹${q.netCash} cr. The standalone (India) company: revenue ₹${q.standaloneRevenue} cr (+19%), EBITDA margin 21.6%.` },
    { exhibit: { type: 'table', title: 'Guidance (Q4FY26 call, 30-Apr-2026, and Q1FY27 call, 28-Jul-2026)', head: ['Item', 'Guidance'], wide: [1], rows: [['Volume and value', g.volume], ['EBITDA margin', g.margin], ['Capex', g.capex], ['Elevator rope', g.elevatorRope], ['Plasticated LRPC', g.plasticatedLrpc], ['OceanFibre', g.oceanfibre], ['Acquisitions', g.inorganic]].map(r => r.map(rup)), source: 'Company calls; PL (30-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: first ₹1,000 cr quarter', unit: 'Revenue (₹ crore, company)', x: QL, series: [{ name: 'Revenue', values: SQ.map(s => s.rev), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Quarterly EBITDA: ₹140 cr (Q4FY25) to ₹208-212 cr', unit: 'EBITDA (₹ crore, Screener)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const coreRows = [2022, 2023, 2024, 2025, 2026];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean since the steel sale, with small one-offs and a legacy tail',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to underlying EPS (₹ per share)', head: ['', ...coreRows.map(y => `FY${y - 2000}`)], rows: [
      ['Reported EPS', ...coreRows.map(y => n2s(epsRep[y]))],
      ['One-offs after tax (₹ cr; + = gain)', ...coreRows.map(y => n1(EXC[y] != null ? EXC[y] : (X.S.schedules['profit-loss']['Net Profit']['Exceptional items AT'][`Mar ${y}`] || 0)))],
      { hl: true, cells: ['**EPS before one-offs**', ...coreRows.map(y => `**${n2s(epsCore[y])}**`)] },
    ], source: 'Screener.in (FY22-25 exceptional items after tax); AR FY26 notes 37 and 42; GAM Research' } },
    { p: rup('Five points. (1) **Discontinued operations are still alive**: costs of transferring land to Tata Steel under the 2019 sale (Rs24.9 cr in FY26) sit below the line; management says a receivable from Tata covers the cash (Q2FY26 call). (2) **FY26 tax** includes a Rs16.1 cr credit for earlier years; without it the continuing tax rate would be ~25.7% rather than 23.2%, so FY26 core EPS of Rs16.5 is flattered by ~Rs0.5. (3) **Other income** in Q4FY26 included ~Rs19 cr of interest on a tax refund (Q4FY26 call); our forecasts exclude it. (4) **Cash conversion is good**: operating cash was 104% of EBITDA in FY26 and 116% in Q1FY27 (company), FCF Rs457 cr in FY26. (5) **Minorities are negligible** (Saudi rigging company 51%), so EPS needs no adjustment. Auditor: S.R. Batliboi & Co. (EY), unmodified opinion; litigation and contingent liabilities (Rs220 cr standalone) are a key audit matter.') },
    { callout: '**Accounting flag: GREEN.** Small, disclosed one-offs; strong cash conversion. We value on EPS before one-offs and forecast none. The legal tail (ED/CBI) is a governance issue, not an accounting one; see governance.' },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const ownership = base => ({
  ...base,
  blocks: [
    { p: rup(`At Jun-2026 the promoter group held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}%, across ${n0(D.ownership.shareholders)} shareholders. ${D.ownership.named}`) },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable family management and a fixed balance sheet, but a legal tail from the mining days and steady promoter selling',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Jhawar family, 40.3% (Jun-2026), down from 47.4% (Dec-2023) through open-market sales; Peterhouse entities sold ~3.4% in FY26 (AR FY26)', 'Negative: persistent supply'],
      ['Management', 'MD Rajeev Jhawar; Shreya Jhawar (strategy) joined the board; CFO Abhijit Paul. Volume and margin guidance given each quarter', 'Positive on execution; volume guidance has been optimistic'],
      ['Capital allocation', 'Sold steel, repaid ~₹3,300 cr of debt, now funds ₹250-300 cr a year of capex from cash; dividend 22-25% of profit; "evaluating" acquisitions abroad', 'Good since 2019; watch any acquisition'],
      ['Legal history', 'ED attached ₹190 cr of Ranchi land (2019) over iron-ore-fines sales from the old Ghatkuri mine; the Appellate Tribunal disposed of the appeal (Nov-2025) without lifting the attachment; CBI chargesheet: trial court took cognizance against the company, its MD and an officer (Nov-2024) (AR FY26 note 38)', 'Negative: unresolved, with the MD named'],
      ['Pay', 'MD paid 82.5x the median employee in FY26; he waived an ~₹8 cr bonus for FY25 (Q1FY27 call)', 'Neutral'],
      ['Audit and board', 'S.R. Batliboi (EY); independent chairman (V.S. Bapna); four independent directors', 'Positive'],
    ], source: 'AR FY26 (notes 38, Annexure II, promoter shareholding); Q1FY27 call; Screener.in' } },
    { callout: '**Governance flag: AMBER.** The business is run well and the 2019 deleveraging was a good decision. Two things keep us cautious: criminal proceedings from the mining era in which the MD is named, and a promoter group that has sold ~7% of the company in 2½ years.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'We are 6-10% below PL on EPS: slower volume, similar margins',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Wire rope revenue', n0(SA.at(-1).rope), ...PB.rope.map(n0)],
      ['Wire & strand revenue', n0(SA.at(-1).wire), ...PB.wire.map(n0)],
      ['LRPC revenue', n0(SA.at(-1).lrpc), ...PB.lrpc.map(n0)],
      ['Other revenue', n0(SA.at(-1).other), ...PB.other.map(n0)],
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Company presentations; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs PL (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...X.ST.filter(s => s.eps).map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), n1(s.eps.FY29E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'PL initiation (24-Jun-2026) and Q1FY27 note (30-Jul-2026); Anand Rathi estimates not available' } },
    { p: `PL models FY27E revenue +15% (management's value guidance) and margins of 20.3-20.5%; we use +${AS.revenueGrowth[0]}% and ${AS.ebitdaMargin[0]}-${AS.ebitdaMargin[2]}%. The gap is volume: Q1 was flat, and the Middle East shows no sign of recovery by 30-Sep. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(X.epsCoreB)} (before one-offs) to FY29E.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

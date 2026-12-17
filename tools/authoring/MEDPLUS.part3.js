// MedPlus report, part 3: the store network and how a store matures, own labels, franchising and diagnostics, moat.
const X = require('./MEDPLUS.ctx');
const { C, D, SG, F, n0, n1, sa, Q1, FY26, HIST, PLAN, BS, opEbitdaF, rentPct } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const SQ = SG.quarterly, H = HIST.filter(h => h.netAdds != null);
const q = k => SQ.map(r => r[k]);

const network = {
  id: 'network', nav: 'Stores & unit economics', kicker: 'Unit economics', title: `Stores: a good store earns ~${Q1.matureStoreRocePct}% on capital once mature, but ${Q1.storesUnder2yPct}% of the network is under two years old`,
  blocks: [
    { p: `A MedPlus store is cheap to open and slow to fill. The company spends roughly ₹10 lakh on fit-out and puts in the opening stock; the store then loses money for about a year while the neighbourhood finds it. The company reports two groups separately. **Stores older than 12 months** made a store-level operating margin of ${Q1.matureStoreEbitdaPct}% in Q1FY27 (${HIST[4].matureStoreEbitdaPct}% in FY26) and a return on capital of ${Q1.matureStoreRocePct}%. **Stores under 12 months** lost ₹${n1(-Q1.youngStoreDrag)} cr in the quarter. Every burst of openings therefore pulls the company margin down first and lifts it two years later.` },
    { pair: [
      { type: 'column', title: `Stores: ${n0(HIST[0].stores)} at Mar-22 to ${n0(Q1.stores)} at Jun-26`, unit: 'Stores at period end', x: [...HIST.map(h => h.fy), 'Q1FY27'], series: [{ name: 'Stores', values: [...HIST.map(h => h.stores), Q1.stores], fmt: 'num' }], labels: 'all', source: 'Company presentations; AR FY23' },
      { type: 'column', title: 'Net new stores a year: 1,074, then 305, now 800 guided', unit: 'Net store additions', x: [...H.map(h => h.fy), 'FY27 guided'], series: [{ name: 'Net additions', values: [...H.map(h => h.netAdds), 800], fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 call (guidance)' },
    ] },
    { pair: [
      { type: 'line', title: 'Revenue growth of stores older than 12 months', unit: 'Year-on-year growth (%)', x: q('q'), series: [{ name: 'Older-store growth', values: q('matureRevGrowthPct'), fmt: 'pct' }], labels: 'all', source: 'Company quarterly presentations' },
      { type: 'line', title: 'Store-level operating margin of stores older than 12 months', unit: 'Operating EBITDA after rent, % of their revenue', x: q('q'), series: [{ name: 'Older-store margin', values: q('matureStoreEbitdaPct'), fmt: 'pct' }], labels: 'all', min: 8, max: 14, source: 'Company quarterly presentations' },
    ] },
    { exhibit: { type: 'table', title: 'From the store to the company: Q1FY27 operating EBITDA after rent (₹ crore)', head: ['', 'Q1FY27', 'Note'], wide: [2], rows: [
      ['Stores older than 12 months', n1(Q1.matureOpEbitda), `${Q1.matureStoreEbitdaPct}% of their revenue`],
      ['Stores under 12 months', n1(Q1.youngStoreDrag), 'Still building custom; ~660 stores opened in the last 12 months'],
      ['Diagnostics, other lines and items not split out', n1(Q1.opEbitda - Q1.matureOpEbitda - Q1.youngStoreDrag), 'Balancing figure (ours)'],
      { hl: true, cells: ['**Company operating EBITDA (after rent)**', `**${n1(Q1.opEbitda)}**`, `${Q1.opEbitdaPct}% of revenue; ₹${n1(Q1.opEbitdaQ1FY26)} cr a year earlier`] },
      ['Add back rent on leased stores', n1(Q1.rent), 'Under Ind AS 116 rent is shown as depreciation and interest'],
      ['Other income and items the company includes in its EBITDA', n1(Q1.ebitdaCo - Q1.opEbitda - Q1.rent), 'Balancing figure (ours)'],
      { hl: true, cells: ['**Reported EBITDA (company basis)**', `**${n1(Q1.ebitdaCo)}**`, `Screener shows ₹${n0(SQ[4].ebitda)} cr; the model uses the Screener basis`] },
    ], source: 'Q1FY27 presentation and call; Screener.in. Rows 1-2, 4, 5 and 7 as disclosed; rows 3 and 6 derived.' } },
    { callout: `**Two EBITDAs, one business.** Reported EBITDA (₹${n0(sa('FY26').ebitda)} cr in FY26, ${n1(sa('FY26').marginPct)}% of revenue) leaves out rent. The company's own "operating EBITDA" (₹${n0(HIST[4].opEbitda)} cr, ${HIST[4].opEbitdaPct}%) is after rent and is the number management runs the business on. Rent is about ${n1(rentPct)}% of revenue. Brokers value the first; we do too, but we count the leases (₹${n0(BS.leaseTotal)} cr at Mar-26) as debt so the two views agree.` },
  ],
};

const model = {
  id: 'model', nav: 'Own labels, franchise, diagnostics', kicker: 'Profit drivers', title: 'Own labels did the heavy lifting in FY25-26; in Q1FY27 customers pushed back',
  blocks: [
    { pair: [
      { type: 'column', title: 'Own-label share of pharmacy revenue', unit: '% of pharmacy revenue', x: [...HIST.map(h => h.fy), 'Q1FY27'], series: [{ name: 'Own-label share', values: [...HIST.map(h => h.privateLabelPct), Q1.privateLabelPct], fmt: 'pct' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Gross margin', unit: '% of revenue', x: [...HIST.map(h => h.fy), 'Q1FY27'], series: [{ name: 'Gross margin', values: [...HIST.map(h => h.grossMarginPct), Q1.grossMarginPct], fmt: 'pct' }], labels: 'all', min: 18, max: 28, source: 'Company presentations' },
    ] },
    { p: rs(`**Own labels.** From FY23 to FY26 the own-label share rose from ${HIST[1].privateLabelPct}% to ${HIST[4].privateLabelPct}% and gross margin from ${HIST[1].grossMarginPct}% to ${HIST[4].grossMarginPct}%: the two lines move together. In Q1FY27 the share fell to ${Q1.privateLabelPct}% and gross margin to ${Q1.grossMarginPct}%. ${Q1.gmBridge} Management's explanation is that staff had been pressed too hard to substitute and customers resisted; it now expects the share to rebuild by ~0.25-0.5 points a quarter. We assume it does so slowly: our FY27E EBITDA margin of ${n1(F.ebitdaMargin[0])}% is below FY26's ${n1(sa('FY26').marginPct)}%.`) },
    { p: rs(`**Wages and the response.** ${Q1.wages} Employee cost was ₹${n0(Q1.employeeCost)} cr in Q1FY27 against ₹${n0(Q1.employeeCostQ1FY26)} cr a year earlier. ${Q1.actions}`) },
    { p: rs(`**Franchising.** ${C.franchise.note} Sales to franchisees and other trade buyers were ₹${n1(Q1.franchiseAndB2B)} cr in Q1FY27 (₹${n1(Q1.franchiseAndB2BQ1FY26)} cr a year earlier). Franchising lowers the capital MedPlus needs per store and gives employees a stake; it also lowers the margin per rupee of sales, books revenue when stock is sold to the franchisee rather than to the customer, and adds a new kind of closure risk. We treat it as neutral for value until two years of franchise-store data exist.`) },
    { exhibit: { type: 'table', title: 'The FY27 internal plan against Q1 and our forecast (₹ crore)', head: ['', 'FY26 actual', 'FY27 internal plan', 'Q1FY27 actual vs plan', 'GAM FY27E'], rows: [
      ['Revenue', n0(HIST[4].revenue), n0(PLAN.revenue), `${n0(Q1.revenue)} vs ${n0(PLAN.quarters.rev[0])} (${PLAN.q1Achieved.revenuePct}%)`, n0(F.sales[0])],
      ['Operating EBITDA after rent', n0(HIST[4].opEbitda), n0(PLAN.opEbitda), `${n1(Q1.opEbitda)} vs ${n1(PLAN.quarters.opEbitda[0])} (${PLAN.q1Achieved.opEbitdaPct}%)`, n0(opEbitdaF[0])],
      ['Margin', `${HIST[4].opEbitdaPct}%`, `${PLAN.opEbitdaPct}%`, `${Q1.opEbitdaPct}% vs ${n1(PLAN.quarters.opEbitda[0] / PLAN.quarters.rev[0] * 100)}%`, `${n1(opEbitdaF[0] / F.sales[0] * 100)}%`],
      ['Diagnostics revenue', n0(X.BL.base.diagnostics), n0(PLAN.diagnosticsRevenue), `${n1(Q1.diagnosticsRevenue)}`, n0(X.build[0].d)],
    ], source: rs(`${PLAN.note} GAM operating EBITDA = model EBITDA less rent at ${n1(rentPct)}% of revenue.`) } },
    { callout: `**So what:** the plan needs ₹${n0(PLAN.opEbitda - Q1.opEbitda)} cr of operating EBITDA in the remaining three quarters, ₹${n0((PLAN.opEbitda - Q1.opEbitda) / 3)} cr a quarter, against a best-ever quarter of ₹${n1(Q1.opEbitdaQ4FY26)} cr (Q4FY26). We forecast ₹${n0(opEbitdaF[0])} cr for the year, ${Math.round((1 - opEbitdaF[0] / PLAN.opEbitda) * 100)}% below the plan. **Diagnostics** is small (₹${n1(Q1.diagnosticsRevenue)} cr of revenue and ₹${n1(Q1.diagnosticsOpEbitda)} cr of operating EBITDA in Q1FY27) and profitable in Hyderabad; a Bengaluru laboratory is in the FY27 capex plan.` },
  ],
};

const MOAT = [
  ['Local density (cluster model)', `${n0(Q1.stores)} stores in ${C.profile.states}; shared warehouses, two-hour delivery from the nearest store, and a name every household in the core cities knows.`, 'Real, but local'],
  ['Scale in buying and own labels', `Own labels ${HIST[4].privateLabelPct}% of pharmacy revenue in FY26 across ${C.profile.privateLabelSkus} items; gross margin up ${n1(HIST[4].grossMarginPct - HIST[1].grossMarginPct)} points in three years. Q1FY27 (${Q1.privateLabelPct}%) showed the limit of substitution.`, 'Real, with a ceiling'],
  ['Price', 'Up to ~20% off printed prices, funded by own-label margin. Online and quick-commerce rivals match or beat it with outside money; the company chose not to follow them on free fast delivery.', 'Matched by rivals'],
  ['Customer habit', '~44-45 lakh households on the paid membership plan (CFO, Q1FY27 call); older stores grew 15.3% in Q1FY27.', 'Moderate'],
  ['Returns on capital', `Older stores ${Q1.matureStoreRocePct}% return on capital; the whole company ${n1(X.A.roe[X.b])}% return on equity in FY26, because young stores, rent and central costs absorb the rest.`, 'Strong per store, ordinary overall'],
  ['Barriers to entry', 'Low: a pharmacy needs a licence, a pharmacist and stock. Apollo Pharmacy is larger and present in the same cities.', 'Weak'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: dense and trusted where it is strong, but the advantage is local and the margin engine has a ceiling',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: MOAT.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'Company presentations and calls (FY23-Q1FY27); Screener.in; GAM Research' } },
    { callout: `**Verdict: ${D.moat.verdict}**` },
  ],
};

module.exports = { network, model, moat };

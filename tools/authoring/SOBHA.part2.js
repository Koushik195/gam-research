// SOBHA report, part B-2: the story in charts, what the company does, history.
const X = require('./SOBHA.ctx');
const { C, SG, A, V, SC, N, n0, n1, n2, price, mcap, SH, sPb, HPB, byFy, nowFwd, medTp } = X;
const f26 = C.fy26, q1 = C.q1fy27, O = C.fy26ops, PJ = C.projects, G = C.guidance, P = C.profile, RI = C.rights, SA = SG.annual, navPs = N.now.navPs, NB = N.now.by;
const r2 = v => Math.round(v * 100) / 100, yrs = A.labels.slice(-10), mIdx = yrs.map(y => A.labels.indexOf(y)), pct = (a, t) => n0(a / t * 100);
const real = [['FY24', SA.find(x => x.fy === 'FY24').realisation], ['FY25', O.realisationFy25], ['FY26', O.realisation], ['Q1FY27', q1.realisation]];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Home sales have risen 2.6 times in five years', unit: 'Homes sold (₹ crore)', x: [...SA.map(x => x.fy), 'FY27 target'], series: [{ name: 'Pre-sales', values: [...SA.map(x => Math.round(x.preSales)), G.fy27PreSales], fmt: 'num' }], labels: 'all', source: 'Company presentations; FY23 from press coverage of the company\'s update. FY27: management\'s target of at least 30% growth (21-Jul-2026)' },
      { type: 'column', title: 'The price of a Sobha home is up 43% in a little over two years', unit: 'Average price of homes sold (₹ per sq ft)', x: real.map(r => r[0]), series: [{ name: '₹ per sq ft', values: real.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Company presentations. Partly a change of mix towards Gurugram and larger homes' },
    ] },
    { pair: [
      { type: 'column', title: 'But the reported margin has fallen from 32% to 6%', unit: 'Operating profit before other income, % of revenue', x: yrs, series: [{ name: 'Operating margin', values: mIdx.map(i => Math.round(A.ebitdaMargin[i] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated). Revenue is booked when homes are handed over, three to four years after they are sold' },
      { type: 'column', title: 'Debt has gone; the 2024 rights issue did half the work', unit: 'Net debt, ₹ crore (negative = net cash)', x: [...SA.filter(x => x.netDebt != null).map(x => 'Mar-' + x.fy.slice(2)), 'Jun-26'], series: [{ name: 'Net debt', values: [...SA.filter(x => x.netDebt != null).map(x => Math.round(x.netDebt)), -q1.netCash], fmt: 'num' }], labels: 'all', source: 'Company presentations. Rights issue of ₹1,999 cr in July and December 2024' },
    ] },
    { pair: [
      { type: 'line', title: `What the market has paid for a rupee of Sobha's book: ${n2(HPB.med)}x on median, ${n2(nowFwd)}x now`, unit: 'Share price ÷ next March\'s book value per share (x), on today\'s capital base', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; GAM Research. Dates before the July 2024 rights issue are restated as if its ₹1,999 cr were already in the company (see Valuation)' },
      { type: 'column', title: 'The multiple stepped up in FY25 and has come back since', unit: 'Median forward P/B by fiscal year (x)', x: byFy.map(x => x[0] + (x[0] === 'FY27' ? ' (to Sep)' : '')), series: [{ name: 'Median forward P/B', values: byFy.map(x => r2(x[1])), fmt: 'x' }], labels: 'all', source: 'As the chart alongside' },
    ] },
    { pair: [
      { type: 'hbar', title: `Our own count of the assets: ₹${n0(navPs)} a share`, unit: '₹ per share (base case)', x: N.now.parts.map(p => p.name), series: [{ name: '₹/share', values: N.now.parts.map(p => Math.round(p.v / SH)), fmt: 'inr' }], labels: 'all', source: 'GAM Research, on the company\'s project cash-flow table of 30-Jun-2026 (see Valuation)' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM bear', 'Share price', 'Our NAV (cross-check)', 'GAM base (target)', 'Street median target', 'GAM bull'], series: [{ name: '₹/share', values: [SC.bear.tp, price, Math.round(navPs), V.tp, medTp, SC.bull.tp], fmt: 'inr' }], labels: 'all', source: 'GAM Research; broker notes dated 25-May to 21-Sep-2026; NSE close of 30-Sep-2026' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A Bengaluru home builder that does its own construction, with its own workers and its own factories',
  blocks: [
    { p: `Sobha **builds and sells homes**: apartments, villas, row houses and plots, at the upper end of the market. More than half its sales are in Bengaluru and about a third in the Delhi region (Gurugram and Greater Noida); the rest is Kerala, Chennai, Hyderabad, Pune, GIFT City in Gujarat and, since FY26, Mumbai. It has delivered ${n0(P.deliveredMsf)} million sq ft since ${P.founded} across ${P.cities} cities.` },
    { p: `What sets it apart is that it **does the building itself**. Most Indian developers hire contractors. Sobha employs its own engineers and ${C.structure.technicians} technicians, and makes its own concrete blocks, windows and metal work, doors, interiors and mattresses in factories on ${P.factoriesAcres} acres. It calls this "backward integration". The same workforce and factories also take **outside work**: civil contracts for companies and institutions and sales of glazing, interiors and concrete products. That is the second business, "contracts and manufacturing".` },
    { exhibit: { type: 'table', title: 'The businesses at a glance', head: ['Business', 'Size', 'FY26 revenue (₹ cr)', 'What drives it'], wide: [1, 3], rows: [
      ['**Homes for sale**', `₹${n0(O.preSales)} cr sold in FY26 (${n2(O.areaMsf)} million sq ft at ₹${n0(O.realisation)} a sq ft); Sobha's share ₹${n0(O.sobhaShare)} cr, the rest belongs to landowners. ₹${n0(q1.unrecognisedRevenue)} cr sold but not yet booked as revenue`, n0(f26.revRealEstate), 'Launch approvals; demand for premium homes in Bengaluru and Gurugram; pace of construction'],
      ['**Contracts and manufacturing**', `Civil contracts ₹${n0(q1.cm.contracts)} cr and manufacturing ₹${n0(q1.cm.manufacturing)} cr in Q1FY27 (glazing ₹${q1.cm.glazing} cr, interiors ₹${q1.cm.interiors} cr, concrete products ₹${q1.cm.concrete} cr). A further ₹${n0(f26.interSegment)} cr of work in FY26 was for Sobha's own projects`, n0(f26.revCmExternal), 'Orders from companies and other builders; management expects FY27 to be similar to FY26'],
      ['**Rented buildings**', `A few commercial buildings kept and let; rental profit ₹${n1(O.rentalNoi)} cr in FY26 and ₹${n1(q1.rentalNoi)} cr in Q1FY27`, 'in real estate', 'Small; not a growth area'],
    ], source: 'FY26 annual report (segment note); Q4FY26 and Q1FY27 presentations' } },
    { pair: [
      { type: 'hbar', title: 'Where the homes were sold in FY26', unit: '% of homes sold by value', x: O.regions.map(r => r[0]), series: [{ name: '% of FY26 sales', values: O.regions.map(r => r[2]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation. In Q1FY27 Bengaluru was 56.5% and the Delhi region 37.9%' },
      { type: 'hbar', title: 'Two homes in five sold in Q1FY27 cost more than ₹5 crore', unit: '% of homes sold by value, Q1FY27', x: ['Below ₹2 cr', '₹2-3 cr', '₹3-5 cr', 'Above ₹5 cr'], series: [{ name: '% of sales', values: Object.values(q1.priceBandsPct), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { h: 'How the money is made' },
    { bullets: [
      `**Buy or tie up land.** Sobha either buys land or signs a joint development with the owner, who is paid in a share of the homes or of the sales. In FY26 Sobha's share of sales was ${pct(O.sobhaShare, O.preSales)}%; of the forthcoming projects it is ${n1(PJ.forthcoming.sobhaSharePct)}%. Land took ₹${n0(O.land)} cr of cash in FY26.`,
      `**Launch and sell before building.** Buyers pay in stages as construction proceeds. Sobha collected ₹${n0(O.collectionsRe)} cr from home buyers in FY26. It releases a project for sale in phases: of the ${n1(PJ.total.unsoldMsf)} million sq ft unsold in ongoing projects, ${n1(PJ.ongoingUnreleased.unsoldMsf)} million has not yet been offered.`,
      `**Build with its own people.** Sobha completed ${n1(O.completionsMsf)} million sq ft (${n0(O.completionsHomes)} homes) in FY26 and plans ${G.fy27CompletionsMsf} million in FY27. A home takes three and a half to four years from sale to handover.`,
      `**Book the profit at handover.** Revenue and cost reach the profit and loss account only then. Until then the money from buyers sits in liabilities and the cost in inventory. This is why sales of ₹${n0(O.preSales)} cr and revenue of ₹${n0(f26.revenue)} cr can both describe the same year.`,
    ] },
    { callout: `**What matters for the investor:** Sobha is a single-business company. Homes are ${pct(f26.revRealEstate, f26.revenue)}% of revenue and almost all of the value. It has net cash of ₹${n0(q1.netCash)} cr and a market value of ₹${n0(mcap)} cr. It has no large rental arm to steady the results, and its results depend on two cities.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: `History: thirty years, one family, and a balance sheet repaired with ₹${n0(RI.amount)} cr from shareholders in 2024`,
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, X.fx(t)]), source: 'FY26 annual report; company presentations' } },
    { h: 'The 2024 rights issue, in detail' },
    { p: `The issue matters to this report because it changed the company's book value by four-fifths in one step, and our valuation rests on book value. On 12 June 2024 the board approved an offer of ${n0(RI.shares * 1e7)} new shares to existing shareholders, ${RI.ratio} held on 19 June 2024, at ₹${n0(RI.price)} a share: ₹${n0(RI.amount)} cr. Half the price (₹${RI.onApplication}) was paid on application; those shares were allotted on 11 July 2024 and listed on 22 July 2024 as partly paid shares, which traded as a separate line from the ordinary shares. The second half was called in November 2024 (record date 6 December 2024) and was paid on ${n0(RI.callReceivedShares * 1e7)} shares.` },
    { bullets: [
      `**Share count:** ${n2(C.structure.sharesBeforeRights)} crore before, ${n2(SH)} crore after (+${n1((SH / C.structure.sharesBeforeRights - 1) * 100)}%).`,
      `**Partly paid shares still outstanding:** ${n0(RI.partlyPaidJun26)} at 30 June 2026 (0.02% of the total), on which the call has not been paid. We count them as full shares in both market value and book value; the difference is too small to matter.`,
      `**Who paid:** the promoters subscribed ₹${n0(RI.promoterSubscription.total)} cr, which kept their holding just above half.`,
      `**Where the money went:** ₹${n0(RI.use[0][2])} cr repaid borrowings; ₹${n0(RI.use[3][2])} cr went to land and general purposes; ₹${n0(RI.unutilisedMar26)} cr was unspent at 31 March 2026, most of it set aside for equipment and project costs.`,
      `**The price:** ₹${n0(RI.price)} was about 6.4 times the book value per share before the issue. Because new shares came in so far above book, book value per share rose from ₹${n0(A.bvps[A.labels.indexOf('FY24')])} to ₹${n0(A.bvps[A.labels.indexOf('FY25')])} in a year in which profit added only about ₹9. Any price-to-book history that ignores this compares two different companies (see Valuation).`,
    ] },
  ],
};
module.exports = { narrative, business, history };

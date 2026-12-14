// INTELLECT report, part 2b: revenue mix and licence lumpiness; deals and pipeline; R&D, Purple Fabric and AI; the margin bridge.
const X = require('./INTELLECT.ctx');
const { n0, n1, pc1, SQ, SA, Q1, FY26, FY25, CAP, A, b, build, linkedShare, STREAMS, SN, rdTotal26, rdPct26 } = X;
const L = SQ.quarters, mx = a => Math.max(...a), mn = a => Math.min(...a);
const licShare = SQ.license.map((v, i) => Math.round(v / SQ.revenue[i] * 1000) / 10);

const segments = {
  id: 'segments', nav: 'Revenue mix & licences', kicker: 'Revenue mix', title: `Revenue mix: licence revenue swings between ₹${n0(mn(SQ.license))} cr and ₹${n0(mx(SQ.license))} cr a quarter; subscription and maintenance are the steady half`,
  blocks: [
    { p: `Licence-linked revenue (licence + platform + AMC) rose from ${SQ.licenseLinkedPct[0]}% of revenue in Q2FY25 to ${SQ.licenseLinkedPct.at(-1)}% in Q1FY27, mostly because platform revenue jumped when the Canadian credit unions came over from Central 1 (Mar-2025) and as banks signed SaaS deals: platform revenue went from ₹${n0(SQ.platform[0])} cr a quarter to ₹${n0(SQ.platform.at(-1))} cr. AMC grows steadily with every go-live (₹${n0(SQ.amc[0])} cr to ₹${n0(SQ.amc.at(-1))} cr). **Licence is the lumpy line:** it is booked when a bank takes delivery, so one large deal moves a quarter. It was ${mn(licShare)}%-${mx(licShare)}% of revenue across these eight quarters, and the quarters with big licence deals are the quarters with high margins (Q4FY25: ₹${n0(SQ.license[2])} cr of licences, 28% margin; Q3FY26: ₹${n0(SQ.license[5])} cr, 14%). Implementation (installing the products) is the largest single line at ~46% of revenue, mostly fixed-price, so cost overruns land on Intellect.` },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue by stream (₹ crore)', unit: '₹ crore per quarter', x: L, series: [{ name: 'Implementation', values: SQ.implementation, fmt: 'num' }, { name: 'AMC', values: SQ.amc, fmt: 'num' }, { name: 'Platform', values: SQ.platform, fmt: 'num' }, { name: 'Licence', values: SQ.license, fmt: 'num' }], labels: 'none', source: 'Choice Institutional Equities Q1FY27 note (company mix); Q1FY27 presentation' },
      { type: 'column', title: 'Licence revenue per quarter: the lumpy line (₹ crore)', unit: '₹ crore', x: L, series: [{ name: 'Licence', values: SQ.license, fmt: 'num' }], labels: 'all', source: 'Choice Q1FY27 note (company mix); Q1FY27 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue by stream: FY25-FY26 actual, FY27E-FY29E our build (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...STREAMS.map(k => [SN[k], n0(SA[k][0]), n0(SA[k][1]), ...build.map(u => n0(u[k]))]),
      { hl: true, cells: ['**Total (company basis)**', `**${n0(SA.revenue[0])}**`, `**${n0(SA.revenue[1])}**`, ...build.map(u => `**${n0(u.tot)}**`)] },
      ['Growth', '', pc1((SA.revenue[1] / SA.revenue[0] - 1) * 100), ...build.map(u => pc1(u.g))],
      ['Licence-linked share', `${n1((SA.revenue[0] - SA.implementation[0]) / SA.revenue[0] * 100)}%`, `${n1((SA.revenue[1] - SA.implementation[1]) / SA.revenue[1] * 100)}%`, ...linkedShare.map(v => `${n1(v)}%`)],
    ], source: 'Q4FY26 presentation (FY25 from stated growth); GAM estimates. The model applies the same growth to Screener\'s FY26 revenue (₹3,038 cr).' } },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals & pipeline', kicker: 'Deals', title: `Deals and pipeline: ₹${n0(Q1.pipeline)} cr pipeline and ${Q1.destinyInPipeline} large ("destiny") deals in pursuit; wins are steady, conversion into profit is the question`,
  blocks: [
    { p: `Intellect calls deals of roughly ₹20 cr and above "destiny deals". At Jun-2026 it was chasing ${Q1.destinyInPipeline} of them (29 above ₹50 cr, 34 at ₹30-50 cr, 38 at ₹20-30 cr) within a ₹${n0(Q1.pipeline)} cr pipeline (+15% YoY). It won ${Q1.wins} deals in Q1FY27, ${Q1.destinyWins} of them destiny deals, and took ${Q1.goLives} products live. Annual recurring revenue (ARR) reached ₹${n0(FY26.arrQ4)} cr at Mar-2026, up from ₹${SQ.arr[0]} cr at Sep-2024, although a large part of that jump is Central 1. The company does not publish order book or total contract value, so the pipeline is the only forward gauge, and a pipeline is not an order book.` },
    { pair: [
      { type: 'column', title: 'Deal wins and destiny-deal wins per quarter', unit: 'Number of deals', x: L, series: [{ name: 'All wins', values: SQ.dealWins, fmt: 'num' }, { name: 'Destiny wins', values: SQ.destinyWins, fmt: 'num' }], labels: 'none', source: 'Company presentations via Choice Q1FY27 note' },
      { type: 'column', title: `ARR: ₹${SQ.arr[0]} cr (Q2FY25) → ₹${n0(FY26.arrQ4)} cr (Q4FY26)`, unit: '₹ crore', x: L.slice(0, 7), series: [{ name: 'ARR', values: SQ.arr.slice(0, 7), fmt: 'num' }], labels: 'ends', source: 'Company presentations via Choice; Q1FY27 ARR not disclosed' },
    ] },
    { callout: '**Our read:** the deal flow is real and steady (9-19 wins a quarter), and the Central 1 takeover gave Intellect a Canadian base to sell into. But destiny wins swing (2 in Q4FY26, 11 in Q2FY26), licences follow them, and the 12-24 months from win to go-live are paid for up front in implementation teams. We give the pipeline no value until it shows in licence and platform revenue.' },
  ],
};

const people = {
  id: 'people', nav: 'R&D, Purple Fabric & AI', kicker: 'R&D & AI', title: `R&D and AI: ₹${n0(rdTotal26)} cr spent on products in FY26 (${n1(rdPct26)}% of revenue), 41% of it capitalised; Purple Fabric has no reported revenue yet`,
  blocks: [
    { p: `Intellect is a product company, so R&D is its main investment. In FY26 it expensed ₹${n1(FY26.rAndE)} cr of research and engineering and capitalised another ₹${n1(CAP.additions[2])} cr of development, ₹${n0(rdTotal26)} cr in all. The capitalised part is amortised over the product's life once it goes live (₹${n1(CAP.amortisation[2])} cr in FY26). Management will raise capitalised development to ₹190-200 cr ("$20 million" a year in dollar terms) and spend ₹700-800 cr on **Purple Fabric** over eight years. Purple Fabric is pitched as an "Open Business Impact AI" platform; Arun Jain says it has 528 patent filings and that investors look at "lag indicators" (revenue) rather than "lead indicators". The 14 value-discovery partnerships signed in FY26 are "still in progress" (Q1FY27 call). No Purple Fabric revenue is disclosed. Inside the company, AI pilots cut implementation effort by up to 60% (management claim), which matters because implementation is ~46% of revenue and fixed-price. Intellect had 6,876 permanent employees in the parent company at Mar-2026 (AR FY26).` },
    { exhibit: { type: 'table', title: 'Development spend: expensed vs capitalised (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Research and engineering expensed (company P&L)', '—', n1(207.90), n1(FY26.rAndE)],
      ['Development capitalised (intangibles under development, additions)', n1(CAP.additions[0]), n1(CAP.additions[1]), n1(CAP.additions[2])],
      ['Amortisation of own products', n1(CAP.amortisation[0]), n1(CAP.amortisation[1]), n1(CAP.amortisation[2])],
      { hl: true, cells: ['**Capitalised less amortised (lift to pre-tax profit)**', ...X.capBoost.map(v => `**+${n1(v)}**`)] },
      ['Capitalised share of total development spend', '—', `${n0(CAP.additions[1] / (CAP.additions[1] + 207.90) * 100)}%`, `${n0(CAP.additions[2] / rdTotal26 * 100)}%`],
    ], source: 'AR FY25 and FY26 (notes on intangible assets and intangibles under development); Q1FY27 presentation (R&E expensed)' } },
    { callout: `**Our read:** capitalisation is normal for a product company and Intellect's is not out of line: the lift to profit fell from ₹${n0(X.capBoost[0])} cr (FY24) to ₹${n0(X.capBoost[2])} cr (FY26) as earlier products started amortising. The watch-point is the expensed line: research and engineering fell from 8.3% of revenue (FY25) to 6.9% (Q1FY27) while the capitalised amount rose. Purple Fabric is an option, not a forecast: we put nothing for it in our numbers beyond what sits in platform revenue.` },
  ],
};

const br = (lbl, ...c) => [lbl, ...c], pct = (x, r) => `${n1(x)} (${n1(x / r * 100)}%)`;
const margins = {
  id: 'margins', nav: 'Margin bridge', kicker: 'Margins', title: `Margins: company EBITDA counts other income; on revenue alone the margin was ${n1(A.ebitdaMargin[b])}% in FY26 and 19.8% in Q1FY27, held back by selling costs`,
  blocks: [
    { exhibit: { type: 'table', title: 'From revenue to profit, company function-wise P&L (₹ crore; % of revenue)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      br('Revenue from operations', n0(FY25.revenueCo), n0(FY26.revenueCo), '700.8', '845.2'),
      br('Software development expenses (delivery)', pct(1070.18, 2495.50), pct(1374.81, 3042.97), pct(319.77, 700.79), pct(378.26, 845.17)),
      br('Selling, general and administrative', pct(691.38, 2495.50), pct(847.07, 3042.97), pct(184.36, 700.79), pct(241.48, 845.17)),
      br('Research and engineering (expensed)', pct(207.90, 2495.50), pct(235.85, 3042.97), pct(54.21, 700.79), pct(58.17, 845.17)),
      { hl: true, cells: ['**EBITDA on revenue (≈ Screener basis)**', `**${pct(607.57 - 81.53, 2495.50)}**`, `**${pct(703.03 - 117.79, 3042.97)}**`, `**${pct(176.03 - 33.58, 700.79)}**`, `**${pct(194.26 - 27.01, 845.17)}**`] },
      br('Other income', '81.5', '117.8', '33.6', '27.0'),
      br('EBITDA, company definition', n1(607.57), n1(703.03), n1(176.03), n1(194.26)),
      br('Depreciation and amortisation', '−156.4', '−208.9', '−48.1', '−57.6'),
      br('Profit before tax (before the exceptional)', '442.1', '493.1', '126.0', '135.4'),
      { hl: true, cells: ['**Profit after tax (before the exceptional)**', '**332.8**', '**368.5**', '**94.5**', '**102.1**'] },
    ], source: 'Q4FY26 and Q1FY27 presentations (function-wise P&L); FY26 exceptional ₹30.8 cr pre-tax below this table' } },
    { p: `**FY25 to FY26:** margin on revenue fell from 21.1% to 19.2%. Delivery cost rose from 42.9% to 45.2% of revenue: Central 1 runs at "almost zero" margin (Arun Jain) and implementation grew with large deals. **Q1FY26 to Q1FY27:** delivery cost improved (45.6% to 44.8%) and expensed R&D fell (7.7% to 6.9%), but selling and admin rose from 26.3% to 28.6% (Purple Fabric and eMACH.ai go-to-market, ₹7 cr more ESOP cost in Q1 alone), so the margin slipped from 20.3% to 19.8%. Management's pattern, in its own words: invest two quarters ahead, see the margin drop, recover after "two quarters", reinvest. On FY26 numbers that cycle has kept the margin between 19% and 22% for four years (FY23-FY26). Below EBITDA, D&A rose from 6.3% to 6.9% of revenue as capitalised products went live.` },
  ],
};

module.exports = { segments, deals, people, margins };

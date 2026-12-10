// OFSS report, part 2a: the central question (does cloud and AI shrink or grow a licence-and-maintenance banking-software
// business?) and the tailwind test.
const X = require('./OFSS.ctx2');
const { n0, n1, SQ, SA, A26, A25, Q1, FY26, price, eps, epsSep28, impliedG, POSTB, F5A } = X;
const g = (k, a, b) => (a[k] / b[k] - 1) * 100;
const hc = SQ.filter(q => q.headcount), revPerHead = SA.at(-1).revenue * 1e7 / FY26.headcountGroup / 1e5; // Rs lakh per employee

const aiq = {
  id: 'aiquestion', nav: 'The AI and cloud question', kicker: 'The central question', title: 'Will cloud and AI shrink a licence-and-maintenance business? Not yet, but the US bank\'s buy-out shows how it could',
  blocks: [
    { p: `OFSS has two businesses inside one: a **recurring base** (maintenance ₹${n0(A26.maintenance)} cr, +${n1(g('maintenance', A26, A25))}% in FY26) and **project revenue** (licences and implementation, ₹${n0(A26.licence + A26.prodConsulting)} cr). Cloud and AI touch both. **The bull reading:** banks still need regulated, proven cores; OFSS's cloud services let it sell subscriptions to banks that would never have bought a licence, AI features (financial-crime investigation, agentic workflows in analytics) are sold inside its products, and AI tools are already cutting OFSS's own costs: group headcount fell from ${n0(9448)} (Sep-25) to ${n0(FY26.headcountGroup)} (Mar-26) while revenue rose, and Q1FY27 operating margin ex the deal and severance was ~50%. **The bear reading:** AI lowers the cost of building and changing banking software. Implementation (half of products revenue) is effort-based work that AI coding tools compress; large banks can now run and modify the code themselves, which is exactly what the US bank paid ~US$100 m to do; and cloud-native cores (Thought Machine, Mambu, 10x) and Temenos's SaaS compete for every new build.` },
    { exhibit: { type: 'table', title: 'The evidence, both ways', head: ['Evidence', 'Points to', 'Source'], wide: [0], rows: [
      [`Maintenance +${n1(g('maintenance', A26, A25))}% in FY26 and ~+3% in constant currency in Q1FY27; no erosion yet`, 'Base intact', 'AR FY26; Q1FY27 release'],
      ['Remaining performance obligations ₹7,345 cr at Jun-26, +16% YoY in rupees (~5% in constant currency)', 'Steady demand', 'Q1FY27 release'],
      ['Five Oracle Banking cloud services launched in FY26; professional fees +46% on cloud infrastructure and contractors', 'Shift to cloud, at a cost', 'AR FY26'],
      ['Headcount down 3% (Sep-25 to Mar-26) while revenue grew; "AI-powered tools … leaner and higher performing units"', 'Smaller cost base', 'Press releases; AR FY26'],
      ['A US global bank buys perpetual rights and ends its support and services contracts; ₹178 cr severance', 'In-sourcing risk', 'Deal filing (26-Mar-2026); Q1FY27 results'],
      ['Product consulting ~−2% in constant currency in Q1FY27 YoY; services segment margin 20% in Q1FY27 (29% FY26)', 'Effort-based work under pressure', 'Q1FY27 release; GAM calculation'],
    ], source: 'As listed; all published by 30-Sep-2026' } },
    { pair: [
      { type: 'column', title: 'Headcount: down 3% from the Sep-25 peak', unit: 'Employees (group, quarter-end)', x: hc.map(q => q.q), series: [{ name: 'Headcount', values: hc.map(q => q.headcount), fmt: 'num' }], labels: 'all', min: 8000, source: 'OFSS press releases (supplemental metrics); Q1FY27 not disclosed' },
      { type: 'line', title: 'Products segment margin: 46-54% a quarter; 65% with the deal', unit: 'Products segment result as % of products revenue', x: SQ.map(q => q.q), series: [{ name: 'Products margin', values: SQ.map(q => q.prodMarginPct), fmt: 'pct' }], labels: 'all', min: 35, max: 70, source: 'OFSS press releases; ex-deal Q1FY27 is 48-57% depending on where the severance was booked (not disclosed)' },
    ] },
    { bullets: [
      '**How big is the risk?** If one in ten maintenance-paying banks bought out its licence over five years, maintenance would grow ~2 points a year slower than otherwise; licence buy-outs would lift those years\' revenue but leave a smaller recurring base. OFSS does not disclose maintenance by client, so we cannot size the exposure.',
      '**What offsets it?** New cores and cloud subscriptions in emerging markets (wins in India, the Middle East, Eastern Europe, Japan and the US in FY26-Q1FY27), regulation-driven analytics and compliance, and AI-led cost cuts.',
      `**What is cyclical?** Licence fees: ₹${SQ.slice(0, 8).map(q => n0(q.licence)).join(', ')} cr a quarter from Q1FY25 to Q4FY26; one deal can double a quarter.`,
    ] },
    { callout: `**Our verdict:** so far cloud and AI have helped OFSS's margins more than they have hurt its revenue, and we model ~7-8% underlying rupee growth with a ~48.5% EBITDA margin. But the US bank's buy-out is the first visible case of a large client choosing to own the code rather than rent the vendor, and the market prices OFSS as if it were a growth stock: at ₹${n0(price)} it trades at ${n1(price / epsSep28)}x our Sep-28E EPS, which at our ${n1(X.roeFwd)}% ROE and ${n1(X.V.ke)}% cost of equity implies ~${n1(impliedG)}% a year rupee earnings growth forever, against ~8% in FY21-26 with the rupee's help. From Apr-2021 to Jan-2024 the market paid ~15x for the same business; since February 2024 it has paid ~${Math.round(POSTB.med)}x.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: OFSS captures regulation and the rupee; the cloud shift is still early',
  blocks: [
    { verdicts: [
      ['Core-banking modernisation', 'Yes, outside the US', 'FY26-Q1FY27 wins: Indian bank (core, payments, digital), ABB Bank (Azerbaijan), a Saudi bank upgrade, a Japanese bank (analytics).', 'Steady licence and implementation work; US and Europe are mostly maintenance.'],
      ['Regulation and financial crime', 'Yes', 'OFSAA and FCCM wins (a Japanese bank, J&T Banka live on FCCM cloud); Chartis RiskTech recognition.', 'Analytics is the stickiest growth area.'],
      ['Cloud / SaaS', 'Partly', 'Five cloud services launched in FY26; cloud fees not disclosed separately; professional fees +46%.', 'Smoother revenue later, lower margin and deferred revenue now.'],
      ['Generative and agentic AI', 'Partly', 'AI inside FCCM and analytics; internal productivity (headcount −3%).', 'Helps margins; may shrink implementation effort and invite in-sourcing.'],
      ['Rupee depreciation', 'Yes', '~91% of revenue abroad, costs mostly in India; FY26 margin up despite the Labour Codes charge.', 'The single largest driver of rupee growth in FY21-26.'],
      ['Oracle\'s global reach', 'Yes, at a price', `Oracle entities were the contracting party for ${FY26.customers.largestPct}% of FY26 revenue.`, 'Access to banks OFSS could not reach alone; terms not disclosed.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; OFSS press releases; GAM Research' },
  ],
};

module.exports = { aiq, tailwind };

// ABB India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ABB.ctx');
const { C, D, A, SA, SQ, n0, n1, b, yr } = X;
const c25 = yr('CY25'), c24 = yr('CY24'), contTot = c25.elRev + c25.moRev + c25.paRev;
const sh = v => Math.round(v / contTot * 100), g = (k) => `${c25[k] >= c24[k] ? '+' : '−'}${Math.abs(Math.round((c25[k] / c24[k] - 1) * 100))}%`;
const q2 = SQ.find(q => q.q === 'Q2CY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Electrification ${sh(c25.elRev)}%, Motion ${sh(c25.moRev)}%, Process Automation ${sh(c25.paRev)}%: ABB group's Indian manufacturing and sales arm`,
  blocks: [
    { p: `ABB India (75% owned by ABB group of Switzerland) makes and sells low- and medium-voltage electrical equipment (switchgear, breakers, busways, building products), motors, drives and rail traction equipment, and control and measurement systems for process industries. It manufactures at Bengaluru (Peenya and Nelamangala), Faridabad, Nashik and Vadodara (25 plants; a sixth manufacturing location, the second Nelamangala site, opened in Q1CY26), employs ${n0(C.profile.employees)} people on its permanent rolls (5,027 including shop-floor staff), and sells through 750+ channel partners and directly to data-centre builders, railways, industry and infrastructure (AR 2025). Products are ~79% of revenue, services the rest. Exports were ~10% of CY25 revenue, much of it to ABB group companies.` },
    { exhibit: { type: 'table', title: 'Segments, CY25 (₹ crore, continuing operations)', head: ['Segment', 'What it sells', 'Revenue', 'Share', 'Growth', 'EBIT margin', 'Orders', 'Backlog (Dec-25)', 'Q2CY26 revenue', 'Q2CY26 margin'], wide: [1], rows: [
      ['Electrification', 'LV/MV switchgear, breakers, busways, smart power and building products', n0(c25.elRev), sh(c25.elRev) + '%', g('elRev'), `${c25.elMargin}%`, n0(c25.elOrders), n0(c25.elBacklog), n0(q2.elRev), `${q2.elMargin.toFixed(1)}%`],
      ['Motion', 'Motors, generators, LV/MV drives, rail traction', n0(c25.moRev), sh(c25.moRev) + '%', g('moRev'), `${c25.moMargin}%`, n0(c25.moOrders), n0(c25.moBacklog), n0(q2.moRev), `${q2.moMargin.toFixed(1)}%`],
      ['Process Automation', 'Control systems, measurement and analytics, marine and ports', n0(c25.paRev), sh(c25.paRev) + '%', g('paRev'), `${c25.paMargin}%`, n0(c25.paOrders), n0(c25.paBacklog), n0(q2.paRev), `${q2.paMargin.toFixed(1)}%`],
      ['Robotics (sold 1-Mar-2026)', 'Industrial robots, discrete automation', n0(c25.raRev), '–', g('raRev'), `${c25.raMargin}%`, n0(c25.raOrders), n0(c25.raBacklog), '–', '–'],
      { hl: true, cells: ['**Company (continuing, after eliminations)**', '', `**${n0(A.sales[b])}**`, '100%', `+${((A.sales[b] / (12188 - 444.42) - 1) * 100).toFixed(1)}%`, `${n1(A.ebitdaMargin[b])}% (EBITDA)`, `~${n0(c25.ordersContApprox)}`, `${n0(c25.backlog - c25.raBacklog)}`, n0(q2.rev), `${q2.opm}% (EBITDA)`] },
    ], source: 'AR 2025 note 42 and MD&A (segment revenue includes inter-segment sales; segment result is EBIT after segment depreciation, before corporate costs); PL Capital and MOSL Q2CY26 notes (restated quarters). Company growth vs CY24 excluding Robotics.' } },
    { p: `By product (CY25, AR note 24): switchgear ₹5,405 cr, drives and electronic controls ₹2,732 cr, motors ₹2,101 cr, other products ₹2,176 cr and services ₹651 cr. About 60% of Distribution Solutions (the largest Electrification division) is "flow" product sold through channel partners at list prices; the rest, and most of Motion's rail and Process Automation's systems, is bid project by project, often at the lowest price (L1) (Q2CY26 call).` },
    { callout: `**So what:** this is mainly a short-cycle electrical-products company (Electrification ${sh(c25.elRev)}% of CY25 segment revenue) with a longer-cycle project tail (rail, process systems). The flow business gives pricing power; the project business gives order visibility but fixed prices. When metal prices jumped in 2025-26, both showed: margins fell in every segment.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Seventy-five years in India; the group keeps reshaping the listed company: Power Grids out in 2019, turbochargers in 2022, Robotics in 2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that change the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.corporateActions, source: 'Annual reports 2021-2025; Q1CY26 results filing; Q2CY26 call' } },
    { p: `**Robotics, step by step.** ABB Ltd announced in Apr-2025 that it would spin off its Robotics division as a separate listed company; ABB India's board noted it on 9-May-2025. On 8-Oct-2025 the group changed course and agreed to sell Robotics to SoftBank Group (enterprise value USD 5.375 bn, closing expected mid-to-late 2026). In India, ABB India set up ABB Robotics India Pvt Ltd (22-Sep-2025) and on 26-Jan-2026 its board approved selling that company to ABB Robotics Schweiz AG for ₹1 lakh and a slump sale of the Robotics business into it for ₹1,568.20 cr (EY and Bansi S. Mehta valuations; ICICI Securities fairness opinion). The business moved on 1-Mar-2026. Robotics had ₹701 cr of revenue (5% of CY25), a 9.8% EBIT margin and a ₹762 cr backlog; it left with ₹1,442 cr of after-tax profit booked in Q1CY26, which came back to shareholders in the ₹90 interim dividend.` },
    { p: `**Shares.** 21.19 cr shares of ₹2 since the 2019 demerger; no issues, splits or buybacks. ABB group holds exactly 75%, the maximum for a listed company under the minimum public shareholding rule.` },
    { callout: '**Why it matters for valuation:** each disposal moves profit around (gains in CY21, CY22 and CY26) and changes the base. We value EPS before these gains, and our P/E history uses EPS before exceptional items.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Electrification and automation in a capex upcycle: data centres, rail, metals and buildings, with tough competition',
  blocks: [
    { exhibit: { type: 'table', title: 'End markets: what drives ABB India\'s orders', head: ['End market', 'Our read', 'Evidence'], wide: [2], rows: D.industry.themes, source: 'Q4CY25 call (23-Feb-2026), Q2CY26 call (31-Jul-2026), AR 2025 MD&A, PL Capital and MOSL Q2CY26 notes' } },
    { p: 'Competition is intense in every line: Siemens, Schneider Electric, Hitachi Energy, Legrand and Indian makers (Havells, Polycab, Lauritz Knudsen, C&S, CG Power) in electrical products and motors; Siemens, Alstom, Medha and CG Power in rail traction; Emerson, Honeywell, Yokogawa and Siemens in automation. ABB\'s edge is global designs, certifications and scale; its handicap is imported content priced in euro and Swiss franc.' },
    { callout: '**Our read:** demand is not the constraint. Orders grew 36% in H1CY26 and the backlog reached ₹11,898 cr (about ten months of revenue). The question for 2027-28 is what margin that backlog carries: 30-35% of it is large orders, bid when metal prices were lower.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach ABB India?', title: 'Yes for data centres and rail orders; partly for industry; less for grid and renewables',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches ABB India', 'Verdict'], wide: [1], rows: [
      ['Data-centre build-out', 'Data centres 15-17% of Q2CY26 orders and ~10-11% of the Dec-2025 backlog; second Nelamangala factory for data-centre products; Electrification orders +77% in Q2CY26', '**Strong**'],
      ['Rail and metro (Vande Bharat, locomotives, metros)', 'Titagarh order in Q1CY26; rail part of the 30-35% large-order backlog; Motion orders +26% in Q2CY26', '**Strong, low margin**'],
      ['Metals, mining, cement, oil & gas capex', 'Metals & mining 15% and oil & gas 9% of Q2CY26 orders', '**Moderate**'],
      ['Buildings and infrastructure', 'Buildings & infrastructure 8% of Q2CY26 orders; flow products with list-price increases', '**Moderate**'],
      ['Grid (transmission) and renewables', 'High-voltage grid belongs to Hitachi Energy India since 2019; renewables 6% of Q2CY26 orders', '**Weak for ABB India**'],
      ['Exports and ABB group sourcing', 'Exports 13% of Q2CY26 revenue (17% a year earlier); some Indian orders booked offshore by ABB units', '**Mixed**'],
    ], source: 'Q2CY26 call; Q4CY25 call; PL Capital (2-Aug-2026); MOSL (1-Aug-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

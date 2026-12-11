// Kirloskar Brothers report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KIRLOSBROS.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, SA } = X;
const E = FY26.entities, E5 = FY26.entitiesFY25, rev = A.sales[b];
const gr = k => `${E[k][0] >= E5[k][0] ? '+' : ''}${n1((E[k][0] / E5[k][0] - 1) * 100)}%`, mg = (e, k) => `${n1(e[k][1] / e[k][0] * 100)}%`;
const HSRC = C.src, MIX = FY26.mix;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Pumps for farms, cities, power plants, ships and buildings, made in India and sold in 120 countries',
  blocks: [
    { p: `Kirloskar Brothers makes **centrifugal pumps** (a spinning impeller pushes water or other fluids) plus valves and small hydro turbines. The range runs from 0.3 kW farm and household pumps to 30 MW pumps for irrigation lift schemes and power-station cooling, including **concrete volute pumps** (the casing is cast in concrete at site; KBL says it is the world's largest maker) and pumps for nuclear reactors. In FY26, ${MIX.makeToStock}% of revenue came from small pumps **made to stock** and sold through dealers for cash, ${MIX.makeToOrder}% from pumps **made to order**, ${MIX.engineered}% from **engineered-to-order** pumps for projects, and only ${MIX.projects}% from turnkey **projects (EPC)**, a business the company has run down (Q1FY27 presentation). End-markets: water and irrigation, power, oil and gas, marine and defence, industry, buildings and data centres.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA by group company, FY26 (₹ crore; company EBITDA includes other income)', head: ['Company', 'What it does', 'Revenue', 'Growth', 'EBITDA', 'Margin', 'FY25 margin'], wide: [1], rows: [
      ['KBL standalone', 'Indian pumps, valves, projects; 10 plants incl. Kirloskarvadi, Dewas, Sanand, Kaniyur, Shirwal', n0(E.kbl[0]), gr('kbl'), n0(E.kbl[1]), mg(E, 'kbl'), mg(E5, 'kbl')],
      ['Karad Projects & Motors (KPML)', 'Motors and stampings; steel castings (Kolhapur Steel merged in from Q3FY25); sells largely to KBL', n0(E.kpml[0]), gr('kpml'), n0(E.kpml[1]), mg(E, 'kpml'), mg(E5, 'kpml')],
      ['Kirloskar Corrocoat (KCPL)', 'Coatings and pump refurbishment (joint venture with Corrocoat UK, consolidated)', n0(E.kcpl[0]), gr('kcpl'), n0(E.kcpl[1]), mg(E, 'kcpl'), mg(E5, 'kcpl')],
      ['Kirloskar Brothers International BV (KBIBV)', `SPP Pumps UK (₹${n0(FY26.sppUk[0])} cr), SPP Inc USA (₹${n0(FY26.sppUsa[0])} cr), Dutch group incl. Rodelta, South Africa, SPP MENA, Thailand`, n0(E.kbibv[0]), gr('kbibv'), n0(E.kbibv[1]), mg(E, 'kbibv'), mg(E5, 'kbibv')],
      ['Eliminations', 'Sales between group companies', n0(E.elim[0]), '', n0(E.elim[1]), '', ''],
      { hl: true, cells: ['**Consolidated**', '', `**${n0(rev)}**`, `+${n1(A.salesGrowth[b])}%`, `**${n0(FY26.ebitdaCo)}**`, `${n1(FY26.ebitdaCoMargin)}%`, `${n1(FY26.ebitdaCoMarginFY25)}%`] },
    ], source: 'Q4FY26 presentation (FY26 and FY25 by group company); the 45% Kirloskar Ebara joint venture is equity-accounted and not in these lines' } },
    { callout: `**So what:** the Indian standalone business earns most of the profit (₹${n0(E.kbl[1])} cr of ₹${n0(FY26.ebitdaCo)} cr) at a ${mg(E, 'kbl')} margin that rose in FY26; the overseas arm swung the group, losing ₹${n0(E5.kbibv[1] - E.kbibv[1])} cr of EBITDA, almost all at SPP UK. Kirloskar Ebara (45%, process and industrial pumps with Ebara of Japan) adds ~₹16 cr of profit a year.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From the group\'s founding company to a turnaround story, with a family feud alongside',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || 'Screener.in']), source: 'Company filings and news reports as cited' } },
    { p: `**Impact on the numbers.** (1) The share count has been 7.94 cr for years (face value ₹2); minorities are small (₹${n1(FY26.nci)} cr in FY26), so we only correct the engine's share count (patch to Screener's owners' profit). (2) Exceptional items: FY26 carried a ₹${n1(FY26.labourCode)} cr labour-code charge (net ₹${n1(-FY26.exceptional)} cr with reversals; ~₹21 cr after tax on Screener's basis), FY25 a ₹${n1(FY26.goodwillImpairFY25)} cr goodwill write-off on Kolhapur Steel. (3) FY26 tax included an ₹${n1(FY26.priorYearTaxCredit)} cr credit for earlier years, so the reported 20% effective rate understates the normal ~27%. (4) The Kirloskar Ebara joint venture is equity-accounted (₹${n1(FY26.jvShare)} cr share of profit in FY26).` },
    { callout: '**Why it matters for valuation:** EPS was ₹0.4-9 in FY19-20 and ₹12-20 in FY21-22, then ₹30-52 from FY23. The forward P/E in FY22-23 (7-13x on earnings that turned out to be far higher) sits inside our Apr-2021 window and pulls the median down. We keep it there: the GAM Research turnaround rule applies only to a break up from a loss or near-zero EPS, and FY22 EPS of ₹11.9 was a dip from a normal level (FY21 ₹20.3). The since-Apr-2023 window is shown as a flagged sensitivity.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Pumps: a spread of end-markets, each with its own cycle',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: `${D.industry.competition} ${D.industry.risks}` },
    { callout: '**Our read:** the Indian pump market rewards range, distribution and engineering credentials; small pumps are a price fight, engineered pumps (nuclear, concrete volute, fire) a club of a few. KBL is in both, which makes it steadier than a pure project company but tied to government payment cycles and the monsoon at the bottom end.' },
  ],
};

const OBk = Q1.sectorOB;
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach KBL?', title: 'Power, water and data centres reach the order book; the profit lags',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches KBL', 'Verdict'], wide: [1], rows: [
      ['Power: thermal additions and nuclear (100 GW target)', `Standalone power order book ₹${n0(OBk[1][1])} cr at Jun-2026 (₹461 cr a year earlier); nuclear primary- and secondary-circuit orders ~₹110 cr in Q1FY27`, '**Yes**'],
      ['Water: Jal Jeevan Mission, irrigation lift schemes', `Irrigation and water order book ₹${n0(OBk[0][1])} cr, the largest; but JJM payments delayed FY26 dispatches`, '**Yes, slow-paying**'],
      ['Buildings and data centres', `Building and construction order book ₹${n0(OBk[5][1])} cr (₹141 cr a year earlier); ~25% of SPP USA from data centres`, '**Yes**'],
      ['Oil and gas, defence shipbuilding', `Fuel-dispensing pumps ₹217 cr booked to Jun-2026; marine and defence order book ₹${n0(OBk[3][1])} cr and falling`, '**Partly**'],
      ['UK and European industry', 'SPP UK service work fell with UK energy prices; EBITDA ₹95 cr (FY25) → ₹58 cr (FY26) → loss in Q1FY27', '**No**'],
      ['Conversion into profit', `Order book +21% at Jun-2026, but Q1FY27 consolidated EBITDA (company basis) +2% and PAT flat`, '**Not yet**'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; Q4FY26 presentation' } },
  ],
};

module.exports = { business, history, industry, tailwind };

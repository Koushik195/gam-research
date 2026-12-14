// Transformers & Rectifiers report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TARIL.ctx');
const { C, D, A, n0, n1, b, A26, FY26, Q1, rup } = X;
const srcTxt = s => s.split(',').map(k => { const r = C.src[k.trim()]; return r ? `${r.what} (${X.sd(r.published)})` : k.trim(); }).join('; ');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A transformer and reactor maker from 33 kV to 1,200 kV, selling mostly to Indian utilities and EPC contractors',
  blocks: [
    { p: rup(`${C.profile.what} ${C.profile.plants}`) },
    { exhibit: { type: 'table', title: 'What it sells: FY26 revenue mix and the order book', head: ['Product', 'Share of FY26 revenue', 'Share of order book, Jun-2026', 'What it is'], wide: [3], rows: [
      ['Power transformers', `${A26.mixPowerPct}%`, '80%', 'Step voltage up or down on the grid and at power plants; 66-1,200 kV, up to 1,000 MVA'],
      ['Reactors (shunt and series)', `${A26.mixReactorPct}%`, '10%', 'Absorb reactive power on long EHV lines and renewable evacuation; up to 765 kV'],
      ['Distribution transformers', `${A26.mixDistributionPct}%`, '2%', '500 kVA-5 MVA for discoms and industry: volume, thinner margins'],
      ['Furnace transformers', `${A26.mixFurnacePct}%`, '2%', 'For electric-arc and induction furnaces (steel); few qualified suppliers'],
      ['Rectifier and specialty', `${A26.mixRectifierPct}% + n.d.`, '6%', 'AC-DC conversion (smelting, electrolysis), traction, mobile substations'],
    ], source: 'Q1FY27 investor presentation (revenue mix FY26; product-wise order book Q1FY27). The mix shown sums to 92%; the rest (specialty, services, subsidiaries\' outside sales) is not split.' } },
    { p: rup(`**Customers.** At Mar-2026 the ₹5,008 cr order book was 31% state utilities (GETCO, RRVPNL and others), 32% EPC contractors (Tata Projects, KEC, Sterlite and other transmission builders), 13% central utilities (mainly POWERGRID), 8% industrial, 5% renewable developers, 9% exports and 1% railways (AR FY26 Board report). Exports were only ~4% of FY26 revenue. All Indian tenders are won at the lowest price (L1). **Subsidiaries** (six; two 51% owned) make bushings, tanks, radiators, switchgear and process CRGO steel, mostly for the parent: ${C.profile.subsidiaries}`) },
    { callout: '**So what:** TARIL is a focused, family-run manufacturer in a commodity-like tender market that has turned into a seller\'s market. Its edge is a full voltage range with approvals up to 765 kV and 1,200 kV and a cost base it is trying to lower by making its own components. It does not set prices; the shortage does.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a near-zero-profit tender player to a ₹2,500 cr company in three years, funded by two equity raises',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), srcTxt(s)]), source: 'Company filings and press reports as cited' } },
    { exhibit: { type: 'table', title: 'Share capital changes (all before Apr-2025; none between Apr and Sep-2026)', head: ['Date', 'Action', 'Effect'], rows: [
      ['Oct-2023', '₹120 cr preferential issue', 'Equity capital ₹13 cr to ₹14 cr (~1 cr new shares of ₹1; Screener balance sheet); promoter 74.91% to 69.65%'],
      ['Jun-2024', 'QIP: 75.19 lakh shares at ₹665', '₹500 cr; promoter 69.65% to 66.16%'],
      ['14-Feb-2025 (record date)', '1:1 bonus', '15.0 cr to 30.0 cr shares of ₹1 (30,01,65,834 at Mar-2026)'],
      ['1-Aug-2025', 'ESOP 2024: 26.3 lakh options granted (most at ₹372)', '~0.9% potential dilution; FY26 expense ₹10.3 cr'],
    ], source: 'AR FY2023-24 and FY2025-26; Business Standard (14-Jun-2024); Goodreturns (14-Feb-2025). Screener\'s EPS and price history are adjusted for the bonus and the earlier split.' } },
    { callout: `**Why it matters for valuation:** EPS was ₹0.02-0.53 in FY20-22, ₹1.5-1.6 in FY23-24, then ₹7.14 (FY25) and ₹${A.eps[b].toFixed(2)} (FY26). The market did not price the FY25 jump in advance: forward P/E on realised EPS was ~10x in FY22 and ${n1(X.byFY(2025).med)}x during FY24, against ${n1(X.byFY(2026).med)}x in FY25. All of it sits in our since-2021 median (${n1(X.OWN.med)}x). We keep it there: the house turnaround rule applies only to a break up from a loss or near-zero EPS, and the two years before the jump were low but normal (ROE 9-11%). The since-Apr-2023 window (${n1(X.OWN23.med)}x) is shown as a flagged sensitivity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A long transmission build-out and a global transformer shortage, but capacity is coming from everyone',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(D.industry.supply) },
    { p: rup(D.industry.inputs) },
    { callout: '**Our read:** demand is visible for years: transmission plans, renewable evacuation and grid replacement in India and the US. The question is margin. In FY15-FY24 the same company earned 6-11% EBITDA margins in a market with spare capacity; today\'s 15-16% reflect a shortage that every competitor, from Hitachi Energy to Voltamp and new entrants, is now adding capacity to close. We assume margins rise a little with backward integration, not that the shortage lasts forever.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach TARIL?', title: 'Yes in orders; only partly in revenue, margins and cash so far',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches the company', 'Verdict'], wide: [1], rows: [
      ['India transmission capex (POWERGRID, state utilities, TBCB EPC)', `Order book ₹1,148 cr (FY22) to ₹${n0(Q1.orderBook)} cr (Jun-2026); a ₹1,000 cr+ POWERGRID order, GETCO ₹228 cr and RRVPNL ₹175 cr in Q1FY27`, '**Strong in orders**'],
      ['Conversion to revenue', `Revenue +24% in FY26 and +8% in Q1FY27 (an analyst on the call put peers at 50-60%); Moraiya at 57% utilisation, Changodar at 27% (Q1FY27)`, '**Weak so far**'],
      ['Pricing / margin', `EBITDA margin 16.2% (FY25), 15.3% (FY26), 16.3% (Q1FY27); management guides 16% standalone for FY27`, '**Partial: up from 6-11%, but flat for two years**'],
      ['Global shortage / exports', `Exports ~4% of revenue; a ~₹150 cr US order in Q1FY27; management caps exports at 10-15% of the business`, '**Small; an unresolved World Bank sanctions case could close off development-bank-funded projects**'],
      ['HVDC', 'First Indian company with a PGCIL HVDC converter-transformer repair order; manufacturing approval is 15-16 months away at best', '**Option, not in numbers**'],
    ], source: 'Q1FY27 call and presentation (21-Jul-2026); AR FY26; Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind, srcTxt };

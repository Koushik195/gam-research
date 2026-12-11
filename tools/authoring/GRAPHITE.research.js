// Graphite India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, electrode economics, treasury, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in GRAPHITE.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./GRAPHITE.ctx');
const { F, V, A, b, SA, n0, n1, pc1, price, mv, OWN, REP, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, shares, nc27, ebSep, GTADJ, A26, Q1 } = X;
const P2 = require('./GRAPHITE.part2'), P3 = require('./GRAPHITE.part3'), P4 = require('./GRAPHITE.part4'), P5 = require('./GRAPHITE.part5'), P6 = require('./GRAPHITE.part6');

const cover = {
  headline: 'A cash-rich electrode maker at the start of an upturn; the price already allows for it: HOLD',
  lead: `Graphite India makes the graphite electrodes that melt scrap in electric-arc furnaces. Its profit is the spread between the electrode price and the cost of needle coke and power, and for seven years that spread has been thin: operating EBITDA before inventory write-downs was ~₹${n0(A26.ebitdaAdj)} cr in FY26 on ₹${n0(A26.consRev)} cr of revenue. Q1FY27 turned (EBITDA ₹${n0(Q1.ebitdaScreener)} cr, 17.1% margin at 97% utilisation) and GrafTech's 51 kt exit and 30%+ price announcement point to more. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr in FY27-29E. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x since Apr-2021 on EBITDA before write-downs, trough years out; steel peers ${pc1(sectorMv)} vs their five-year medians), plus ₹${n0(nc27)} cr of net cash at Sep-27E and the GrafTech stake at market less 20%, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real business in a hard industry', p: 'One of the few non-Chinese makers of large ultra-high-power electrodes (80,000 t at Durgapur and Nashik), with its own calcined coke and power, ICRA AA+, net profit positive in every year but one (FY21) of a seven-year downturn, helped by treasury income.' },
    { h: 'The upturn has started, but prices have not moved yet', p: `Q1FY27 EBITDA rose on volume and cost absorption at flat prices (~USD3,728/t). GrafTech closed 51 kt and announced 30%+ increases; management calls them "announcements rather than confirmations". We assume margins of 15% / 20% / 21% in FY27-29E, well below Emkay's 25-28% for FY28-29.` },
    { h: 'A quarter of the value is cash, run as a portfolio', p: `Net cash was ₹3,939 cr at Jun-2026 (~₹200 a share). It earns a portfolio return through profit (₹438 cr in FY25, ₹174 cr in FY26 after a ₹242 cr loss on GrafTech shares) and may now fund a ₹34.5 bn anode plan we do not model.` },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} the stock is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers. Our target is near the bottom of the street (Emkay ₹1,050 at 13.5x Sep-27E on much higher EBITDA; Jefferies ₹805). P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. On reported EBITDA (no write-down strip) the own median would be ${n1(REP.med)}x and the value ~₹${n0(X.atMult(X.half(REP.med * X.k)))}: we flag it.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (write-down releases in EBITDA; treasury marked through profit)', v: 'AMBER' },
    { k: 'Governance (conservative family company; chairman commission, related lending small)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 turn; prices not yet up)', v: 'GREEN' },
    { k: 'Balance sheet (net cash; anode plan could change it)', v: 'GREEN' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether realisations follow GrafTech\'s announced increases.',
    'CY2027 contract season (Oct-Dec): electrode prices agreed with steelmakers for next year.',
    'Commissioning of the first 13,000 t electrode phase (company: by Q4 FY27).',
    'US anti-dumping and countervailing duty determinations on Indian electrodes; Brazil\'s anti-dumping case.',
    'Board decisions on the anode (SGAM) project size and funding after the pilot plant.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Reported EBITDA flattered FY25-26: before write-down entries it was ₹38 cr and ₹136 cr', unit: 'Operating EBITDA (₹ crore)', x: fyH, series: [{ name: 'Reported', values: fyH.map(f => X.yr(f).ebitdaScreener), fmt: 'num' }, { name: 'Before inventory write-downs / releases', values: fyH.map(f => Math.round(X.yr(f).ebitdaAdj)), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY24-FY25 note 51; Q4FY26 presentation; GAM' },
      { type: 'column', title: 'Quarterly EBITDA turned in Q1FY27: ₹144 cr against ~₹43 cr a quarter in FY26', unit: 'Operating EBITDA (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated). Q4FY26 includes a ₹242 cr fair-value loss on GrafTech shares (₹103 cr before it).' },
    ] },
    { pair: [
      { type: 'column', title: 'Our EBITDA is well below Emkay\'s: we do not assume the price rises stick', unit: 'Operating EBITDA (₹ crore)', x: F.years, series: [{ name: 'GAM', values: F.ebitda.map(Math.round), fmt: 'num' }, { name: 'Emkay (15-Sep-2026)', values: X.D.street.emkayEstimates.ebitda.map(Math.round), fmt: 'num' }], labels: 'all', source: 'GAM Research; Emkay NDR note (15-Sep-2026)' },
      { type: 'column', title: 'Net cash about ₹3,400-3,900 cr through our forecasts', unit: 'Net cash (₹ crore)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net cash', values: [...A.netDebt.slice(-5).map(v => -v), ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (capex ₹450 / 600 / 600 cr; anode plan not modelled)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (before write-downs) since Apr-2021: median ${n1(OWN.med)}x outside trough years`, unit: 'EV ÷ next year\'s EBITDA (x); trough years shown but not used', x: X.evKept.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evKept.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; AR FY24-26; GAM estimates for FY27-28E EBITDA. Weeks whose forward year is a trough (FY24-26) are left out, so the line jumps from Mar-2022 to Apr-2025.' },
      { type: 'line', title: 'EBITDA margin: one boom, then thin; Q1FY27 17%', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*$/, '').replace(/:.*$/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs broker targets and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Emkay (15-Sep-2026); Jefferies (9-Jun-2026, via consensus aggregators); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.economics, P3.treasury, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// Amber Enterprises report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, divisions, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in AMBER.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./AMBER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, QL, SA, n0, n1, n2, price, mv, OWN, sector, MULT, epsSep, rating, latest, medTp, epsAdj, EB, elPh } = X;
const P2 = require('./AMBER.part2'), P3 = require('./AMBER.part3'), P4 = require('./AMBER.part4'), P5 = require('./AMBER.part5'), P6 = require('./AMBER.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const at = m => n0(Math.round(m * epsSep.base / 5) * 5);

const cover = {
  headline: 'India\'s AC factory is becoming an electronics group: more revenue, more capital, more partners',
  lead: `Amber Enterprises makes room air-conditioners and their parts for most brands in India, and is building an electronics business (PCB assembly, bare PCBs, industrial products, and Oppo phones from FY28) and a railway-parts niche. FY26 revenue was ₹12,186 cr (+22%) but profit to owners was only ₹178 cr after one-off losses and minorities. Q1FY27 showed the split: company EBITDA +28%, reported profit ~nil after a ₹123 cr exceptional loss. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, 18-25% below the street on FY28E because minority partners now own ~40% of the electronics hub. The street values Amber on **P/E on FY28E EPS** (40-46x). The house rule (its own forward P/E median since April 2021, ${n1(OWN.med)}x on EPS before one-offs, cut by the ${X.pc1(sector)} five-year move of EMS and appliance peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The target is above every broker (median ₹${n0(medTp)}) and both our cross-checks; at the street's 40-46x our Sep-28E EPS gives ~₹${at(40)}-${at(46)}.`,
  arguments: [
    { h: 'The leading outsourced AC maker, growing with an under-penetrated market', p: 'Room-AC penetration is ~12% of households. Amber makes ~70% of an RAC\'s parts itself and serves most brands, so it grows with the industry whoever wins: +14% in FY26 when the industry was flat, guided 13-15% in FY27. We model Consumer Durables +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}} at ~7% margins. The weather, brand insourcing and a quarter\'s lag on costs keep it a low-margin, seasonal business.' },
    { h: 'Electronics is the growth, and it needs capital and partners', p: `Electronics went from ₹631 cr (FY22) to ₹3,268 cr (FY26) and its margin from ~4% to ~11% (Q1FY27). Three PCB projects (₹4,691 cr, ECMS-approved) and Oppo phones (~8 mn in FY28; ~₹${n0(elPh[1])} cr of revenue at ~${EB.phoneMargin[1]}% EBITDA) come next. The money came from a ₹1,000 cr QIP and ₹1,750 cr of private equity in IL JIN, so ~40% of IL JIN's profit belongs to others.` },
    { h: 'Profit has lagged revenue; returns are below the cost of equity', p: `EPS was ₹50 in FY20 and ₹50 in FY26 (₹${n1(epsAdj[2026])} before one-offs). Depreciation, interest, the failed Titagarh Firema JV (~₹140 cr) and minorities absorbed the growth; ROE to owners was 5-11% in FY24-26 and the FY26 consolidated audit opinion was qualified. We forecast ROE of {{F.roe.1|pct}} in FY28E.` },
    { h: 'Valuation: the rule says BUY; the street and our cross-checks say less', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, below its ${n1(OWN.med)}x five-year forward median. Our ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)}, close to the street's ₹8,250-9,244. We publish on the rule and flag that the target needs the FY28 plan and a return to the five-year multiple.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the off-season quarter, bare-PCB margin recovery and the IL JIN fire impact.',
    'Hosur multilayer PCB plant: trial production guided for Sep/Oct-2026.',
    'Oppo: revenue basis (sale or job work) and booking entity, then trial production in Q4FY27.',
    'IL JIN fund-raise (up to ₹5,000 cr enabled): size, price and use.',
    'The FY28 summer (Jan-Jun 2027) and RAC industry growth after the BEE tonnage-label change.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Electronics is now 27% of revenue (18% in FY24)', unit: 'Divisional revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Consumer Durables', values: SA.map(a => a.cdRev), fmt: 'num' }, { name: 'Electronics', values: SA.map(a => a.elRev), fmt: 'num' }, { name: 'Railway & Defence', values: SA.map(a => a.rlRev), fmt: 'num' }], labels: 'none', source: 'Company presentations; FY22 Motilal Oswal (company data)' },
      { type: 'line', title: 'Electronics margin climbing; railway margin falling', unit: 'Divisional operating EBITDA margin (%)', x: QL, series: [{ name: 'Consumer Durables', values: SQ.map(q => q.cdMargin), fmt: 'pct' }, { name: 'Electronics', values: SQ.map(q => q.elMargin), fmt: 'pct' }, { name: 'Railway & Defence', values: SQ.map(q => q.rlMargin), fmt: 'pct' }], labels: 'last', min: 0, max: 26, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E with Oppo phones`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin dips from FY28E as low-margin phones join', unit: 'EBITDA margin, Screener basis (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 10, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: flat FY20-FY26, ₹{{F.eps.2|num}} by FY29E`, unit: 'EPS to owners, before one-offs (₹)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [A.eps[b - 6], A.eps[b - 5], A.eps[b - 4], A.eps[b - 3], A.eps[b - 2], epsAdj[2025], epsAdj[2026], ...F.eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company adjusted profit FY25-26; GAM estimates' },
      { type: 'hbar', title: 'Where FY26 adjusted pre-tax profit went', unit: '% of FY26 adjusted profit before tax (₹448 cr)', x: ['Tax', 'Minorities', 'Owners'], series: [{ name: 'Share', values: [24.6, 10.9, 64.5], fmt: 'pct' }], labels: 'all', highlight: 'Owners', source: 'Q4FY26 presentation; AR FY26 (minorities ₹49 cr). Minorities rose to ~17-24% of PAT in Q4FY26-Q1FY27.' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2021, ${n1(X.fwdNow)}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, as the house forwardMedian); EPS before one-offs FY25-26; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 15-Aug to 17-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

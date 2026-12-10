// Timken India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// end-markets, exports, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in TIMKEN.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./TIMKEN.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNR, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwd, mv, byFY, ONE } = X;
const P2 = require('./TIMKEN.part2'), P3 = require('./TIMKEN.part3'), P4 = require('./TIMKEN.part4'), P5 = require('./TIMKEN.part5'), P6 = require('./TIMKEN.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100), F26 = C.fy26, RP = C.relatedParty, EM = F26.endMarkets;
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Timken India: the Bharuch plant has to fill before the earnings catch up with the price',
  lead: `Timken India (51% The Timken Company) makes tapered, spherical and cylindrical roller bearings and rail bearings in Jamshedpur and Bharuch and sells into rail (23% of FY26 revenue), trucks, tractors and off-highway (20%), process industries (19%), the aftermarket (17%) and the Timken group abroad (21%). Revenue grew to ₹${n0(A.sales[b])} cr in FY26 (+9%), but EPS (₹${n1(A.eps[b])}) is where it was in FY24 because the margin fell and a ~₹750 cr plant is still ramping up. Q1FY27 was better: revenue +15%, process +31%, exports +22%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values it on P/E on FY28E (ICICI Direct 55x Buy, MNCL 40x Reduce). Applying **${peMult}x** (Timken's ${n1(OWN.med)}x forward-P/E median since Apr-2021, on EPS before FY25's one-off, adjusted ${sector5.toFixed(1)}% for the bearing and capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n0(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the rating is close to the line: on reported EPS the median is ${n1(OWNR.med)}x and the target ₹${n0(altTp.reported)} (${up(altTp.reported)}, a HOLD). DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A broad, quality bearing franchise', p: `Five end-markets of similar size: rail ₹${n0(EM.rail)} cr, mobile ₹${n0(EM.mobile)} cr, distribution ₹${n0(EM.distribution)} cr, process ₹${n0(EM.process)} cr and exports ₹${n0(EM.exports)} cr in FY26 (Q4FY26 call). Timken does not make the small ball bearings that cars, two-wheelers and appliances use; it plays the heavy, engineered end where an approved-vendor status and the Timken name matter.` },
    { h: 'FY27-29 is about filling Bharuch and the rail line', p: `The ~₹750 cr Bharuch SRB/CRB plant made ₹80 cr of revenue in FY26 and ~₹50 cr in Q1FY27; management sees ~₹600 cr+ at full use (asset turn ~2x). The ₹120 cr Jamshedpur rail line starts by Dec-2026. Our EPS of ₹${n1(F.eps[1])} for FY28E is below ICICI Direct (₹82.9) and MNCL (₹82.3) because we expect a slower margin recovery (19.6%, not 21%).` },
    { h: 'The parent sets half the flows', p: `Timken pays a ${RP.royaltyPctSales}% royalty (₹${n1(RP.royalty)} cr), buys ₹${n0(RP.purchasesFromGroup)} cr of goods from the group (a third of revenue, mostly bearings it resells) and sells it ₹${n0(RP.salesToGroup)} cr (a fifth). Exports to the US are growing on tariffs that hurt Chinese tapers more, but the parent is reviewing its portfolio (80/20) and decides where tapers are made.` },
    { h: 'Valuation: fair to modestly cheap on its own history', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS. Its forward P/E ranged from ${n1(byFY(2022).med)}x (FY22) to ${n1(byFY(2025).med)}x (FY25), median ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}, below the street median (₹${n0(medTp)}). The DCF (₹${n0(dcfR)}) says cash flows alone do not support anything like today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Bharuch utilisation (~70% SRB targeted for Aug-Sep 2026) and whether the margin holds above 19%.',
    'Jamshedpur rail line: first bearings targeted for Nov-Dec 2026; Indian Railways tenders, which management says are delayed.',
    'NCLT approval of the Timken GGB amalgamation and the GGB plain-bearing line at Bharuch (commercial production targeted in Q2FY27).',
    'The Timken Company\'s 80/20 portfolio review: what it means for tapered-bearing exports from India.',
    'Steel and energy cost pass-through in rail and PSU rate contracts as they renew.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.rail != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +13.6% a year FY20-26; FY27-29E +10-12%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Five end-markets of similar size; exports and process lead FY26', unit: 'Revenue by end-market (₹ crore, standalone)', x: SAY.map(a => a.fy + (a.approx ? '*' : '')), series: ['rail', 'mobile', 'distribution', 'process', 'exports'].map((key, i) => ({ name: ['Rail', 'Mobile', 'Distribution', 'Process', 'Exports'][i], values: SAY.map(a => a[key]), fmt: 'num', ...(i === 4 ? { color: '#5b7083' } : {}) })), labels: 'none', source: 'Call transcripts (Q4FY24, Q4FY25, Q4FY26); *FY23-24 approximate' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 13% in Q3FY26, 22% in Q4FY26, 19% in Q1FY27', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 25, source: 'Screener.in (consolidated from Q3FY25)' },
      { type: 'column', title: 'Capex: ₹940 cr in three years for Bharuch and rail', unit: 'Capex (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: flat at ₹52-55 FY23-26; FY27-29E +12-15% a year', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates (FY25 includes a ₹7.7 one-off)' },
      { type: 'column', title: 'Exports to the Timken group: +21% in FY26, +22% in Q1FY27', unit: 'Export revenue (₹ crore)', x: ['FY24*', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Exports', values: [SA.find(a => a.fy === 'FY24').exports, SA.find(a => a.fy === 'FY25').exports, SA.find(a => a.fy === 'FY26').exports, SQ.find(q => q.q === 'Q1FY26').exports, SQ.find(q => q.q === 'Q1FY27').exports], fmt: 'num' }], labels: 'all', source: 'Call transcripts; *FY24 approximate' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~33x in FY22, ~60x in FY25, ~43x now; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EPS before the FY25 one-off, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes May-Aug 2026; median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.railMobile, P3.processDist, P3.exportsCh, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

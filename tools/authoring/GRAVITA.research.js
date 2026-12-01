// Gravita India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, lead, copper, aluminium & plastics, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in GRAVITA.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./GRAVITA.ctx');
X.assertBuild(); X.assertOi();
const { F, V, A, SA, SQ, QL, n0, n1, pc, price, mv, FM, sectorDr, MULT, epsSep, rating, postQ1, medTp, sepNow, trailPe, bld, b, ST } = X;
const P2 = require('./GRAVITA.part2'), P3 = require('./GRAVITA.part3'), P4 = require('./GRAVITA.part4'), P5 = require('./GRAVITA.part5'), P6 = require('./GRAVITA.part6');
const E = epsSep.base;
const mosl = ST.find(s => s.broker === 'Motilal Oswal'), emk = ST.find(s => s.broker === 'Emkay Global');
const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const segRev = k => [...SA.map(a => Math.round(a[k + 'Rev'])), ...bld.map(r => Math.round(r.rev[k]))];

const cover = {
  headline: 'A good recycler, but the street needs lead volumes and a multiple that the record of the last 15 months does not yet support',
  lead: `Gravita turns scrap into metal: mainly lead from used car and inverter batteries (88% of FY26 revenue), plus aluminium, plastics and, since Mar-2026, copper alloys through Rashtriya Metal Industries (RMIL). Profit grew from ₹57 cr (FY21) to ₹378 cr (FY26) as India's battery-waste rules pushed scrap to formal recyclers. Q1FY27 revenue rose 42%, but almost all of it was RMIL; lead volumes fell 5% as West Asia shipping cut scrap imports, and a scrap shortage lifted the lead spread to ₹24/kg (management's sustainable level: ₹19-20). We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E, ~20% below the street for FY28E. The street values Gravita on **P/E on FY28E EPS** (Motilal Oswal, Axis and Emkay all 27x). The house multiple, its ${n1(FM.median)}x forward-P/E median since Apr-2021 adjusted by the ${pc(sectorDr)} move in metals and battery peers, is **${MULT.base}x Sep-28E EPS of ₹${n1(E)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in a formalising industry', p: 'Licences to import hazardous scrap, 39 own scrap yards on four continents, LME and MCX brand listings, plants near scrap (Africa) and ports (Mundra), and EPR rules that make battery makers buy recycling credits from registered recyclers. About 60% of Indian battery recycling is still informal: the formal share has a long way to grow.' },
    { h: 'But lead volumes have lagged the capacity', p: 'Lead volumes grew 7% in FY26 against a 20-25% target and fell 5% in Q1FY27; new Mundra and Phagi lines ran at ~45-50%. The lead spread (₹22,000-24,000 per tonne) is above the ₹19,000-20,000 management calls sustainable, because scrap is scarce. Two customers bought 39% of FY26 revenue.' },
    { h: 'Copper adds revenue, not margin, for now', p: `RMIL (bought for ~₹560 cr, ~7x its FY26 EBITDA) adds ~₹1,500-2,000 cr of revenue at ~6% EBITDA (₹55/kg), needs ~90 days of working capital, and must reach ₹70-75/kg to hit the 25% ROIC target. Copper is ~${Math.round(X.cuShare[1])}% of our FY28E revenue and ~${Math.round(bld[1].eb.cu / bld[1].adj * 100)}% of EBITDA.` },
    { h: 'Valuation: on the house rule, the price is a little ahead of the target', p: `At ₹${n0(price)} Gravita trades at ${n1(sepNow)}x our Sep-28E EPS (${n1(trailPe)}x trailing) against a ${n1(FM.median)}x forward-P/E median since Apr-2021; metals and battery peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians. The median includes 2021-23, when the stock was a re-rating small cap at 7-10x forward: since Apr-2022 the median is ${n1(X.FMapr22.median)}x (a sensitivity row; the house rule keeps Apr-2021). The street (median target ₹${n0(medTp)}) pays 27x for EPS ~20% above ours.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): lead volumes after the West Asia disruption, and whether the lead spread holds above ₹22/kg.',
    'Utilisation of the new Mundra (1,45,100 t) and Phagi (75,819 t) lead capacity once scrap normalises; US scrap yards set up by FY27-end.',
    'Copper: debottlenecking at RMIL (60%+ utilisation by FY27-end) and the 29,400 t copper recycling plant (within 12 months of Jul-2026).',
    'MCX contract for ADC12 aluminium alloy (would let Gravita hedge and grow aluminium volumes).',
    'EPR enforcement: audited EPR certificates, the EPR exchange and GST reverse charge on scrap would shrink the informal sector faster.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹1,410 cr (FY21) to ₹4,265 cr (FY26), ₹${n0(F.sales[2])} cr by FY29E with copper`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'stacked', title: 'Copper takes ~a quarter of revenue from FY27E; lead stays the profit engine', unit: 'Segment revenue (₹ crore)', x: yrs, series: [{ name: 'Lead', values: segRev('lead'), fmt: 'num' }, { name: 'Copper', values: segRev('cu'), fmt: 'num' }, { name: 'Aluminium', values: segRev('al'), fmt: 'num' }, { name: 'Plastics', values: segRev('pl'), fmt: 'num', color: '#7a9a3a' }], source: 'AR FY25-26 segment notes; GAM build FY27-29E (others not shown)' },
    ] },
    { pair: [
      { type: 'column', title: 'Lead volumes: +7% in FY26, −5% YoY in Q1FY27 as Gulf scrap stopped', unit: 'Lead sales volume (tonnes)', x: QL, series: [{ name: 'Lead', values: SQ.map(q => q.leadT), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
      { type: 'line', title: 'Lead EBITDA per tonne: ₹19-21k in FY25, ₹24k in Q1FY27 (shortage)', unit: '₹ per tonne (company, adjusted)', x: QL, series: [{ name: 'Lead', values: SQ.map(q => q.leadEpt), fmt: 'num' }], labels: 'all', min: 15000, max: 26000, lines: [{ v: 19500, text: 'Sustainable ₹19-20k (management)' }], source: 'Quarterly presentations; Q4FY26 call' },
    ] },
    { pair: [
      { type: 'column', title: 'Adjusted EBITDA: ₹404 cr (FY25) → ₹452 cr (FY26) → ₹' + n0(bld[2].adj) + ' cr (FY29E)', unit: 'Company-basis EBITDA (₹ crore)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Adjusted EBITDA', values: [404, 452, ...bld.map(r => Math.round(r.adj))], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM build (volume × EBITDA per tonne)' },
      { type: 'column', title: 'EPS: ours vs the street for FY28E', unit: 'FY28E EPS (₹)', x: ['GAM', 'Motilal Oswal', 'Emkay'], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 10) / 10, mosl.eps.FY28E, emk.eps.FY28E], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes (28-Jul-2026); GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(sepNow)}x Sep-28E vs a ${n1(FM.median)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Emkay, Motilal Oswal (28-Jul-2026), ICICI Securities, Axis (29-Jul-2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.lead, P3.copper, P3.other, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

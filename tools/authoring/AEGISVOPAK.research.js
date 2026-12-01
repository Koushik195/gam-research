// Aegis Vopak Terminals report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, liquids, gas terminals, capacity pipeline, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in AEGISVOPAK.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./AEGISVOPAK.ctx');
const { F, SA, SQ, BL, n0, n1, pc, pc1, price, mv, MULT, EVL, evMove, ebitdaSep, rating, evSeries, evNow, evFwdNow, peFwdNow, medTp, atEv, ISSUE } = X;
const P2 = require('./AEGISVOPAK.part2'), P3 = require('./AEGISVOPAK.part3'), P4 = require('./AEGISVOPAK.part4'), P5 = require('./AEGISVOPAK.part5'), P6 = require('./AEGISVOPAK.part6');
const px = X.S.charts.price.Price.filter(([d]) => d >= X.LISTED && d <= X.ASOF);
if (px[px.length - 1][0] < X.ASOF) px.push([X.ASOF, price]);

const cover = {
  headline: 'India\'s best port-tank network, at a price that already pays for the next leg of growth',
  lead: `AVTL, the Aegis-Vopak joint venture listed in Jun-2025, owns 22 liquid and LPG terminals at six ports and earns fees at ~75% EBITDA margins. The 2026 war cut LPG imports (Q1FY27 throughput ~0.9 mn t) but not the fee; liquids grew 31%. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E on announced projects (JNPA, Kochi, CRL-4, ammonia) and LPG throughput of ${BL.throughput.map(t => n1(t / 1000)).join(' / ')} mn t. The street values it on EV/EBITDA (Jefferies 22x Mar-28E; median target ₹${n0(medTp)}). The house rule (own forward EV/EBITDA median since listing of ${n1(EVL.med)}x, moved by the gas and infrastructure peers' ${pc1(evMove)}) gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep.base)} cr = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real infrastructure franchise', p: 'India\'s largest third-party tank network: 1.67 mn cbm of liquids, 225,800 t of LPG (cryogenic tanks at Mangalore and Pipavav that take whole VLGCs), pipeline and rail links, Royal Vopak\'s know-how. Fees per cbm and per tonne, not commodity margins.' },
    { h: 'Growth is real but back-ended', p: `JNPA's 318,100 cbm (at ~₹6,000/cbm, twice the blended rate) arrives from Q3FY27; four LPG pipeline links come in FY27. EPS slips in FY27E (₹{{F.eps.0|n2}} vs ₹2.80) as depreciation, interest and tax catch up, then ₹{{F.eps.1|n2}} in FY28E.` },
    { h: 'The plan is bigger than the funding', p: 'Management targets US$5 bn of capex by 2030-31 (gross block ~₹10,000 cr by Mar-27); debt is capped at 3.5x EBITDA and the promoters (86.94%) must bring the float to 25% by Jun-2028. We model only announced projects; the rest needs new equity.' },
    { h: 'The price is about right, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(evNow)}x Sep-28E EV/EBITDA and ${n1(peFwdNow)}x FY28E EPS, close to its own median since listing; ROCE is ~8%. The stock is ${pc((price / ISSUE - 1) * 100)} above its IPO price and was below ₹200 in Jun-2026.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): is LPG throughput back above 1 mn t a quarter?',
    'Kandla-Gorakhpur pipeline links at Kandla and Pipavav; Haldia-Panagarh; Pipavav VLGC jetty (FY27).',
    'JNPA phase 1 (~100,000 cbm) in Q3FY27 and the rest of 318,100 cbm by early FY28.',
    'First ammonia volumes at Pipavav (Hindustan Zinc take-or-pay).',
    'The route to 25% public float by Jun-2028 (offer for sale or new shares) and new project announcements.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: liquids rising every quarter, LPG hit by the war', unit: 'Revenue by segment (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Liquids', values: SQ.map(q => q.liqRev), fmt: 'n1' }, { name: 'Gas (LPG)', values: SQ.map(q => q.gasRev), fmt: 'n1' }], labels: 'all', source: 'Company presentations (restated for HALPG)' },
      { type: 'line', title: 'EBITDA margin above 74% every quarter', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 60, source: 'Company presentations; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `EBITDA: ₹687 cr in FY26, ₹{{F.ebitda.2|num}} cr by FY29E on announced projects`, unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY23', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS: a dip in FY27E, growth from FY28E', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY24', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Share price: ₹${n0(price)} on 30-Sep-2026, ${pc((price / ISSUE - 1) * 100)} on the ₹${ISSUE} IPO`, unit: 'Share price (₹)', x: px.map(x => x[0]), series: [{ name: 'Price', values: px.map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', lines: [{ v: ISSUE, text: `IPO price ₹${ISSUE}` }], source: 'Screener.in weekly closes; NSE close 30-Sep-2026' },
      { type: 'line', title: `Forward EV/EBITDA: ${n1(evFwdNow)}x now; median since listing ${n1(EVL.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Target multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'column', title: 'Capex runs ahead of operating cash for years', unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'Cash from operations', values: [702, ...F.cfo.map(Math.round)], fmt: 'num' }, { name: 'Capex', values: [1880, ...F.capex], fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 segment capex; GAM estimates' },
      { type: 'hbar', title: 'What it is worth depends on the yardstick', unit: '₹ per share', x: ['Rule target (EV/EBITDA)', 'P/E cross-check', 'DCF', 'Jefferies 22x on our EBITDA', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), atEv(22), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'Rule target (EV/EBITDA)', source: 'GAM Research; broker notes' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.liquids, P3.gas, P3.growth, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

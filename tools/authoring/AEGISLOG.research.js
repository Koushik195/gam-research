// Aegis Logistics report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, liquids, LPG, AVTL and minorities, pipeline, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in AEGISLOG.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./AEGISLOG.ctx');
const { F, SQ, SA, n0, n1, pc, price, mv, MULT, FM, peMove, epsSep, rating, at, fwdWeekly, fwdNow, sepNow, GB, medTp, sotpView, AV, avPerSh, MI } = X;
const P2 = require('./AEGISLOG.part2'), P3 = require('./AEGISLOG.part3'), P4 = require('./AEGISLOG.part4'), P5 = require('./AEGISLOG.part5'), P6 = require('./AEGISLOG.part6');
const px = X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d <= X.ASOF);
if (px[px.length - 1][0] < X.ASOF) px.push([X.ASOF, price]);

const cover = {
  headline: 'Strong terminals, a war windfall in LPG distribution, and a price that assumes the windfall lasts',
  lead: `Aegis runs India's largest private network of liquid and LPG port terminals and a fast-growing LPG distribution business. The Middle East war lifted its distribution margin from ~₹4,000 to ~₹17,000 a tonne: Q1FY27 EPS (₹13.80) was 54% of FY26's. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, with the margin easing to ₹${n0(GB.distMargin[1])}/t from FY28E (management says ₹7,000+). The street values Aegis on P/E (MOSL 35x Dec-27E; median target ₹${n0(medTp)}). The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas and infrastructure peers' ${pc(peMove)}) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The terminals are a real franchise', p: 'Seven ports, ~2.0 mn KL of liquid tanks at ~74% EBITDA margins, 247,000 t of LPG storage including cryogenic tanks that take whole VLGCs, the only third-party LPG terminal with rail evacuation, and a US$5 bn pipeline (JNPA, Kandla, Kochi, ammonia). Liquids grew 24% in Q1FY27.' },
    { h: 'The earnings jump came from a war', p: `Distribution margins on management's own method: ~₹4,300/t in FY25, ~₹3,600 on average in Q1-Q3FY26, ~₹${n0(Math.round(SQ[7].distMargin / 100) * 100)} in Q4FY26 and ~₹${n0(Math.round(SQ[8].distMargin / 100) * 100)} in Q1FY27. Terminal throughput meanwhile fell 3%. Management guides "₹7,000 plus" as the new normal; MOSL uses ₹5,000 for FY28E; we use ₹${n0(GB.distMargin[1])}.` },
    { h: 'Aegis owns less of its growth than it reports', p: `Terminals are increasingly held in Aegis Vopak (Aegis ${AV.aegisPct}%) and the ammonia company (38.45%). Minorities rose from ₹124 cr (FY25) to ₹208 cr (FY26); we expect ₹${MI.join(' / ₹')} cr in FY27-29E, so attributable EPS dips in FY28E even though EBITDA holds.` },
    { h: 'The valuation is the problem', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E EPS; its forward P/E median since 2021 is ${n1(FM.median)}x. Only a sum of the parts with AVTL at its own market price (₹${n0(sotpView)}) or MOSL's 35x (₹${n0(at(35))}) get near the street, and nothing we test reaches the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how fast the distribution margin fades.',
    'Strait of Hormuz normalising: throughput recovery vs distribution margin normalisation.',
    'Kandla-Gorakhpur LPG pipeline hook-up and the Pipavav VLGC jetty (FY27).',
    'JNPA phase 1 (~100,000 KL, Q3FY27); first ammonia distribution volumes.',
    'Any announcement on the press-reported Tristar talks, and how it would be funded.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Distribution margin: ₹2,300-4,700/t in most pre-war quarters, ~₹17,000-18,000 in the war', unit: '₹ per tonne (management method)', x: SQ.map(q => q.q), series: [{ name: '₹/t', values: SQ.map(q => q.distMargin), fmt: 'num' }], labels: 'all', source: 'GAM calculation from company presentations: (gas EBITDA − throughput × ₹1,000) ÷ distribution tonnes. Q4FY25 is derived (FY25 less 9M) and the method folds sourcing into the margin.' },
      { type: 'column', title: 'Terminal throughput: flat to down since Q2FY26', unit: 'LPG throughput (000 t)', x: SQ.map(q => q.q), series: [{ name: 'Throughput', values: SQ.map(q => q.logistics), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: `Gas EBITDA: ₹${n0(SA[2].gasEbitda)} cr in FY26, then down in FY28E as margins normalise`, unit: 'Gas EBITDA (₹ crore)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'Gas EBITDA', values: [...SA.map(a => a.gasEbitda), ...F.seg.gas.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
      { type: 'column', title: 'EPS: ₹25.6 in FY26, a dip in FY28E', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `The share price: ₹${n0(price)} on 30-Sep-2026, up ~85% in a year`, unit: 'Share price (₹)', x: px.map(x => x[0]), series: [{ name: 'Price', values: px.map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly closes; NSE close 30-Sep-2026' },
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Target multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'column', title: 'Minorities take a growing share of profit', unit: 'Minority interests (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Minorities', values: [103, 124, 208, ...MI], fmt: 'num' }], labels: 'all', source: 'Screener.in (minority share); GAM estimates' },
      { type: 'hbar', title: 'What it is worth depends on the yardstick', unit: '₹ per share', x: ['Rule target (P/E)', 'EV/EBITDA', 'SOTP (AVTL at market)', 'MOSL 35x on our EPS', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), sotpView, at(35), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'Rule target (P/E)', source: 'GAM Research; broker notes' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.liquids, P3.lpg, P3.avtl, P3.growth, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

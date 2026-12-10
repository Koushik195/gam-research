// AIA Engineering report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, volumes, price and cost, the conversion bet, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in AIAENG.ctx.js / ctx2.js. Forecast and valuation
// figures are live tokens ({{...}}).
const X = require('./AIAENG.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, trailPe, fwd, mv, A26, Q1, CASH } = X;
const P2 = require('./AIAENG.part2'), P3 = require('./AIAENG.part3'), P4 = require('./AIAENG.part4'), P5 = require('./AIAENG.part5'), P6 = require('./AIAENG.part6');
const peMult = MULT.base;

const cover = {
  headline: 'AIA Engineering: a superb business whose volumes have not grown in five years; the price assumes the conversion comes. Initiate at SELL',
  lead: `AIA Engineering is the world's second-largest maker of high-chrome grinding media and mill liners: consumable wear parts that grind ore in mines and clinker in cement plants, sold to mines and cement plants worldwide through its Vega subsidiaries (64% of revenue from outside India). It earns a 28% EBITDA margin, has no debt and holds ~₹4,650 cr of treasury. But it sold ${n0(A26.vol)} t in FY26, fewer than the ${n0(C.volumes.find(v => v[0] === 'FY21')[1])} t of FY21, and management still gives no volume guidance while trials of its new discharge system (NGDS) run at large South American mines. The street values AIA on **P/E on FY28E or Sep-28E EPS** (ICICI Direct and JM Financial 35x); median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, with volume up 5-7% a year. Applying **${peMult}x** (AIA's ${n1(OWN.med)}x forward-P/E median since Apr-2021, adjusted ${sector5 >= 0 ? '+' : '−'}${Math.abs(sector5).toFixed(1)}% for the capital-goods peers) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: on the post-FY23 window alone the multiple would be ${ALT.postBreak}x (₹${n0(altTp.postBreak)}, a HOLD); our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower. EV/EBITDA cross-check ₹${n0(mv('ev').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A great franchise', p: `Grinding media is a consumable reordered for the life of a mine; high chrome is a near-duopoly with Magotteaux; customers qualify a supplier over months of trials and rarely switch. Gross margin ~60%, EBITDA margin 25-29% since FY23, ROCE ~21% even with the cash.` },
    { h: 'But no volume growth', p: `Tonnes sold: ${SA.filter(a => ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].includes(a.fy)).map(a => `${a.fy} ${Math.round(a.vol / 1000)}k`).join(', ')}. Anti-dumping duties cost 75-80k t (Q3FY26 call); Chinese forged media is cheap and everywhere. Profit grew on price (₹106/kg in FY21, ₹${n1(A26.realisation)} in FY26), FX gains and treasury income.` },
    { h: 'The conversion bet is real but unproven', p: `A ₹300 cr Chilean order (3,000-3,500 t a quarter) and an NGDS win with a second mill order at a large South American mine are the first proof points. Management calls South America a potential 300,000-400,000 t market for AIA, but asks investors to "wait for one more quarter" before guiding (Q1FY27 call). Q1FY27 volume was +7.5%.` },
    { h: 'Valuation: already full', p: `At ₹${n0(price)} AIA trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS, above its ${n1(OWN.med)}x median since Apr-2021. Treasury is ₹${n0(CASH.treasPs)} a share by Mar-28E: the business alone is on ~${n1(CASH.peCore)}x Sep-28E core EPS. The rule gives ${peMult}x and {{dcf.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volume, margin after Q1\'s freight and mix hit, and the promised update on trials and FY27 capex.',
    'Outcome of the NGDS trials at medium and large mills and of the Peru copper and Ghana gold trials; any multi-mine order.',
    'First volume guidance since the trials began (management: "maybe wait for one more quarter").',
    'Use of cash: the board says it will decide on distribution after "a few more quarters"; a buyback or special dividend would lift ROE.',
    'Trade measures (anti-dumping reviews in Brazil, South Africa, Canada), ocean freight, ferrochrome, and the rupee.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Tonnes sold: flat for five years; +5-7% a year on our numbers', unit: 'Sales volume (\'000 t); FY27-29E = GAM', x: [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Volume', values: [...SA.map(a => Math.round(a.vol / 100) / 10), ...['FY27E', 'FY28E', 'FY29E'].map(y => X.BL[y].volume / 1000)], fmt: 'n1' }], labels: 'all', source: 'Investor presentations; GAM estimates' },
      { type: 'line', title: 'Realisation: ₹106/kg (FY21) to ₹169/kg (FY26); ₹178 in Q1FY27', unit: 'Product sales per kg (₹)', x: SA.map(a => a.fy), series: [{ name: 'Realisation', values: SA.map(a => a.realisation), fmt: 'n1' }], labels: 'all', min: 0, max: 200, source: 'Investor presentations (product sales / tonnes)' },
    ] },
    { pair: [
      { type: 'column', title: 'Mining is ~62% of tonnes; it fell after FY24', unit: 'Sales volume (\'000 t)', x: SA.map(a => a.fy), series: [{ name: 'Mining', values: SA.map(a => Math.round(a.miningVol / 100) / 10), fmt: 'n1' }, { name: 'Cement, power, others', values: SA.map(a => Math.round(a.otherVol / 100) / 10), fmt: 'n1' }], labels: 'none', source: 'Investor presentations' },
      { type: 'line', title: 'EBITDA margin by quarter: 26.4% in Q1FY27', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 20, max: 32, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Other income: ₹156 cr (FY22) to ₹485 cr (FY26)', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY19', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly volume: Q1FY27 +7.5% YoY', unit: 'Tonnes', x: QL, series: [{ name: 'Volume', values: SQ.map(q => q.vol), fmt: 'num' }], labels: 'all', source: 'Investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNP.med, text: `Since Apr-2023: ${n1(OWNP.med)}x`, color: '#8a6bb8' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street (May-Aug 2026)`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and aggregator tables (May-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.volumes, P3.pricing, P3.conversion, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

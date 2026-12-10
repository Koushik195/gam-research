// Honeywell Automation India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, domestic, exports, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in HONAUT.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./HONAUT.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNP, OWN12, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwd, mv, byFY } = X;
const P2 = require('./HONAUT.part2'), P3 = require('./HONAUT.part3'), P4 = require('./HONAUT.part4'), P5 = require('./HONAUT.part5'), P6 = require('./HONAUT.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100), F26 = C.fy26, RP = C.relatedParty;
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Honeywell Automation India: the market has given up on the margin recovery; the house rule says that is too pessimistic',
  lead: `Honeywell Automation India (HAIL; 75% Honeywell) designs, supplies and services control and safety systems for process plants and buildings in India and exports engineering services and contract manufacturing to Honeywell affiliates. Revenue grew to ₹${n0(A.sales[b])} cr in FY26 (+12%) but EPS (₹${n0(A.eps[b])}) is no higher than in FY20: loss-making legacy projects pushed cost of goods from 53% to 61.5% of sales. Q4FY26 and Q1FY27 margins (15.7%, 14.3%) suggest the worst is passing. The street (two brokers, both P/E on FY28E) is split: JM Buy ₹44,000, Antique Hold ₹34,369. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E. Applying **${peMult}x** (HAIL's ${n1(OWN.med)}x forward-P/E median since Apr-2021, adjusted ${sector5.toFixed(1)}% for the capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n0(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the stock has de-rated steadily (forward P/E ~85x in FY22, ~45x now); on the post-Apr-2024 window the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), on the last 12 months ${ALT.last12}x and ₹${n0(altTp.last12)} (${up(altTp.last12)}). DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A good franchise with a bad five years', p: `HAIL is Honeywell's system integrator in India: process control and safety (refineries, chemicals, metals, pharma), building systems (airports, metros, hospitals, data centres) and lifecycle services. Domestic revenue grew 15% in FY26 to ₹${n0(F26.domestic)} cr and the external order book 14% to ₹${n0(F26.orderBook)} cr. But margins fell from 19-20% (FY20-21) to ${n1(A.ebitdaMargin[b])}% (FY26).` },
    { h: 'The margin problem is project execution, and it is not fixed yet', p: `Provisions for loss-making contracts added ₹${n1(F26.costToComplete.additionsFY25)} cr in FY25 and ₹${n1(F26.costToComplete.additions)} cr in FY26 (AR note 35). JM (May-2026) says margins have "turned the corner"; Q1FY27 EBITDA margin was 14.3% (12.0% a year earlier) but revenue grew only 1.8%. We model 14.0-14.8%, not a return to 19%.` },
    { h: 'Honeywell decides a third of the revenue', p: `About ${RP.groupShareOfSales}% of revenue comes from Honeywell group companies (exports of engineering services and contract manufacturing) and Honeywell charges ₹${n0(RP.overheadAlloc)} cr of overhead allocations. The parent became a pure automation company on 29-Jun-2026 (Aerospace spin-off); HAIL says the separations did not affect it and it should gain from a focused parent. There is no royalty.` },
    { h: 'Valuation: the rule leans on a richer past', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS, near the bottom of its five-year range (low ${n1(OWN.min)}x), with ₹3,806 cr of cash (~13% of market value). Its forward P/E ran at ${n1(byFY(2022).med)}x in FY22 and ${n1(byFY(2026).med)}x in FY26; the since-2021 median is ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}; the DCF (₹${n0(dcfR)}) and the street (median ₹${n0(medTp)}) are far lower.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether revenue growth returns to double digits and the margin holds at 14%+.',
    'FY27 annual report: new provisions for loss-making contracts (₹110 cr in FY26) and gross margin.',
    'Honeywell Technologies\' plans for India after the Jun-2026 Aerospace spin-off: sourcing of engineering and manufacturing, and any change in overhead allocations.',
    'Domestic orders from semiconductors, gigafactories, airports, gas and data centres; external order book (₹3,514 cr at Mar-2026).',
    'Capital allocation: payout (19%) on a growing cash pile.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.exp != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +6% a year FY20-26; FY27-29E +9-11%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Domestic drove FY26; exports have stalled since FY24', unit: 'Revenue by geography (₹ crore)', x: SAY.map(a => a.fy), series: [{ name: 'India', values: SAY.map(a => a.dom), fmt: 'num' }, { name: 'Exports', values: SAY.map(a => a.exp), fmt: 'num' }], labels: 'all', source: 'AR FY26 performance highlights and note 28 (FY25 restated)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 11.5% in Q2FY26, 15.7% in Q4FY26, 14.3% in Q1FY27', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'Screener.in (standalone)' },
      { type: 'column', title: 'Loss-contract provisions: ₹100 cr+ in each of FY25 and FY26', unit: 'Provision for estimated cost to complete, additions (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Additions', values: [F26.costToComplete.additionsFY25, F26.costToComplete.additions], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 35' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: flat for six years; FY27-29E +13-17% a year', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Cash and deposits: ₹3,806 cr, up ₹1,800 cr in four years', unit: '₹ crore (year end)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash and deposits', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => A.cash[A.labels.indexOf(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 notes 7-8' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: from ~85x (FY22) to ~45x; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNP.med, text: `Since Apr-2024: ${n1(OWNP.med)}x`, color: '#8a6bb8' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Press reports of broker notes (May-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.domestic, P3.exportsCh, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

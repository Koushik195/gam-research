// Elgi Equipments report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// India, international, automotive, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in ELGIEQUIP.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./ELGIEQUIP.ctx');
const { C, F, V, A, BL, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNR, MULT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwdCoreW, mv, byFY, Q1, FY26, epsCoreB } = X;
const P2 = require('./ELGIEQUIP.part2'), P3 = require('./ELGIEQUIP.part3'), P4 = require('./ELGIEQUIP.part4'), P5 = require('./ELGIEQUIP.part5'), P6 = require('./ELGIEQUIP.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100);
const dcfR = Math.round(mv('dcf').value / 10) * 10, G = FY26.geo, intl = A.sales[b] - G.india - G.otherOp;
const R = Q1.regions, gq = (a, p) => Math.round((a / p - 1) * 100);

const cover = {
  headline: 'Elgi Equipments: a good compressor business still waiting for its overseas half to pay; fairly priced',
  lead: `Elgi Equipments is India's second-largest air-compressor maker and the world's sixth, selling in 120+ countries; compressors are 91% of revenue and garage equipment 9%. About half of FY26 revenue (₹${n0(A.sales[b])} cr) came from outside India, but the overseas businesses (Europe above all) earn far less than India, so the group EBITDA margin has sat at ~15% for four years. Q1FY27 was strong: revenue +${n1(Q1.yoy)}% (7 points from the weaker rupee), EBITDA +28%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values Elgi on P/E on FY28E (ICICI Direct 40x Buy, PL 35x Accumulate). Applying **${peMult}x** (Elgi's ${n1(OWN.med)}x forward-P/E median since Apr-2021, on EPS before property gains and other one-offs, adjusted ${sector5.toFixed(1)}% for the compressor and capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** On reported EPS the median is ${n1(OWNR.med)}x and the target ₹${n0(altTp.reported)}; the street median is ₹${n0(medTp)}. DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'India is the engine', p: `India (₹${n0(G.india)} cr, 53% of FY26 revenue) is a ~22%-share number two with parts at ~28-30% of revenue; it grew 11% in FY26 and 28% in Q1FY27, mostly on volume. Demand=Match, a control technology launched in Sep-2025, is winning new customers, and a low-cost "Tier-4" range launched in Sep-2026 answers Chinese machines.` },
    { h: 'Overseas is the debate', p: `The Americas (₹${n0(G.americas)} cr), Europe (₹${n0(G.europe)} cr), Australia (₹${n0(G.australia)} cr) and others (₹${n0(G.others)} cr) make up ₹${n0(intl)} cr. North America is growing fast (+37% in Q1FY27) but carries a ~25% US tariff on machines from India and Italy; Europe lost money in FY26 and aims for "marginal profitability" in FY27. The FY31 plan (US$750 mn, 18% EBITDA margin) depends on these units closing the gap.` },
    { h: 'Margins: up a little, not a lot', p: `Material costs rose 5-6% in Q1FY27; a ~9% price correction lands from Q3FY27, and in-house motors cut cost. But the CFO guided a "constant profit trajectory" for another year or two while IT, process and go-to-market spending continues. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, a little below PL, and EPS growth of ~${Math.round(X.epsCagr)}% a year from FY26's ₹${n1(epsCoreB)} before one-offs.` },
    { h: 'Valuation: fair', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS. Its forward P/E has ranged from ${n1(byFY(2022).med)}x (FY22) to ${n1(byFY(2024).med)}x (FY24), median ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}, in line with the street median (₹${n0(medTp)}). The DCF (₹${n0(dcfR)}) says the price already assumes many years of double-digit growth.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the ~9% price correction shows in the margin and how much restructuring cost follows Q1\'s ₹7.3 cr.',
    'Tier-4 low-cost range: launched in India in Sep-2026; first distributor orders and the rest-of-world rollout planned for next year.',
    'Demand=Match rollout outside India during FY27.',
    'US tariffs (~25% on machines from India and Italy) and the pending refund of past duties (~US$4 mn approved, US$1.6-1.8 mn received).',
    'Europe: management\'s "marginal profitability" for FY27 and the planned entry into Germany.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const HY = SA.map(a => a.fy), YR = [...HY, 'FY27E', 'FY28E', 'FY29E'];
const reg = k => [...SA.map(a => a[k]), ...['FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const fwdS = fwdCoreW.filter(x => x[0] >= '2021-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +15% a year FY21-26; FY27-29E +11-14%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'Half of revenue is outside India; India grew fastest', unit: 'Revenue by customer region (₹ crore); FY27-29E = GAM', x: YR, series: [['india', 'India'], ['americas', 'Americas'], ['europe', 'Europe'], ['australia', 'Australia'], ['others', 'Others']].map(([key, name], i) => ({ name, values: reg(key), fmt: 'num', ...(i === 4 ? { color: '#5b7083' } : {}) })), labels: 'none', source: 'AR FY23-FY26 note on segments (external customers); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 14-16% for two years', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Screener.in' },
      { type: 'column', title: 'Q1FY27 growth by region: India +28%, North America +37%', unit: 'Revenue (₹ crore), Q1FY26 vs Q1FY27', x: ['India (standalone)', 'North America', 'Europe', 'Australia'], series: [{ name: 'Q1FY26', values: [R.indiaPrior, R.naPrior, R.europePrior, R.australiaPrior], fmt: 'num' }, { name: 'Q1FY27', values: [R.india, R.na, R.europe, R.australia], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (14-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹9.0 → ₹13.2 FY23-26 before one-offs; FY27-29E +15% a year', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (reported; FY23 includes ₹2.7 of property gain); GAM estimates' },
      { type: 'line', title: 'Segment margin (PBT): compressors 14-15%, automotive swings', unit: 'Segment PBT ÷ revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Air compressors', values: SA.map(a => a.compMargin), fmt: 'pct' }, { name: 'Automotive equipment', values: SA.map(a => a.autoMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'AR FY23-FY26 note on segments (FY26 compressors include the US property gain)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~24x in FY22, ~48x in FY24-25, ~33x in FY26; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x), EPS before one-offs', x: fwdS.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EPS before one-offs, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, Aug-2026; median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.international, P3.automotive, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

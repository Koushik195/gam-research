// NMDC report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// volumes, prices and levies, pellets/coal, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in NMDC.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NMDC.ctx');
const { C, SG, F, A, b, V, n0, n1, pc, price, mv, MULT, OWN, evMove, ebitdaSep, ncSep, rating, postQ1, medTp, bld, evSeries, AS, evNowFy28, peNowFy28 } = X;
const P2 = require('./NMDC.part2'), P3 = require('./NMDC.part3'), P4 = require('./NMDC.part4'), P5 = require('./NMDC.part5'), P6 = require('./NMDC.part6');
const H = C.history5y, SA = SG.annual, Q = SG.quarterly, R = C.receivables;
const nc = `${ncSep >= 0 ? 'plus' : 'less'} ₹${n0(Math.abs(ncSep))} cr of net ${ncSep >= 0 ? 'cash' : 'debt'}`;

const cover = {
  headline: 'More tonnes at flat prices, paid for with the cash: fair value at ~5x EBITDA',
  lead: `NMDC mines ~17% of India's iron ore and sells it to Indian steelmakers at prices it sets each month. Volume is finally growing (production +26% in Apr-Aug 2026; rail doubling by Dec-2026; a slurry pipeline commissioned in late September), but sales lag output (+2%), prices were cut in July and August, levies take ~45% of revenue, and capex is rising to ₹6,000-10,000 cr a year. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. The street values NMDC on **EV/EBITDA on FY28E** (5.5-6.5x). Our multiple is derived, not picked: the stock's own one-year-forward EV/EBITDA median since the Oct-2022 demerger (${n1(OWN.med)}x), moved by the mining and steel peers' ${pc(evMove)} against their medians over the same window, gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${nc} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume growth is real, but logistics-bound', p: `Sales rose from ${n1(H.salesMt[1])} MT (FY23) to ${n1(H.salesMt[4])} MT (FY26). Management guides 60 MT of production in FY27 and 100 MT by FY30; the rail doubling (Dec-2026) and the 15 MTPA slurry pipeline relieve the bottleneck that kept Bailadila at ~28-30 MT of rail dispatch. We model ${AS.build.qty.join(' / ')} MT of sales in FY27-29E: real growth, well short of the 100 MT line.` },
    { h: 'Prices are set by NMDC, but not controlled by it', p: `Realisation was ₹${n0(SA[4].realisation)} a tonne in FY26 and ₹${n0(C.q1fy27.realisation)} in Q1FY27; list prices were then cut twice (lump ₹5,700 → ₹5,250) before a small lump rise in September. Royalty, the 150% additional amount and other levies (~₹2,200 a tonne in FY26) follow prices, so only about half of any price move reaches EBITDA. We keep realisation flat at ₹5,400.` },
    { h: 'The cash is being spent', p: `Net cash was ~₹6,350 cr at Mar-26, but ₹${n0(R.totalJun26)} cr is owed by NMDC Steel and RINL (sister PSUs) and capex steps up from ₹3,384 cr (FY26) to ₹6,000-10,000 cr a year, plus overseas mineral acquisitions. Free cash flow is about nil in FY28-29E in our model and the ~41% payout leaves little room for a higher dividend. The Karnataka tax threat (₹15,786 cr) was removed by the MMDR Amendment Act in August.` },
    { h: 'Valuation: fair on its own history, below the street', p: `At ₹${n1(price)} NMDC trades at ${n1(evNowFy28)}x FY28E EV/EBITDA (net cash at Mar-26) and ${n1(peNowFy28)}x FY28E EPS, in line with its ${n1(OWN.med)}x post-demerger median. The street's ₹86-100 targets (median ₹${n0(medTp)}) use 5.5-6.5x and positive net cash; our EBITDA is similar, but our multiple is lower and our model spends the cash. Fair value, with two-sided risk.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Monthly production and sales (first days of each month): does H2FY27 sales growth catch up with production?',
    'Q2FY27 results (due by mid-November 2026): the monsoon quarter after the Jul-Aug price cuts.',
    'Kirandul-Kottavalasa rail doubling (last section due by Dec-2026) and the slurry pipeline ramp-up.',
    'Monthly list-price decisions; steel prices and Odisha merchant supply.',
    'NSL and RINL dues; any overseas acquisition and the FY27 capex run-rate.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyAll = [...SA.map(a => a.fy), ...F.years];
const eptAll = [...SA.map(a => a.ebitdaPerT), ...AS.build.ebitdaPerT];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Ore sold: ${n1(H.salesMt[4])} MT in FY26, ${AS.build.qty[2]} MT in FY29E`, unit: 'Iron ore sold (million tonnes)', x: fyAll, series: [{ name: 'Sales', values: [...H.salesMt, ...AS.build.qty], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates' },
      { type: 'column', title: 'Realisation: ₹6,302 in the FY22 boom, ~₹4,900-5,100 since', unit: 'Iron ore revenue ÷ tonnes sold (₹)', x: fyAll, series: [{ name: 'Realisation', values: [...SA.map(a => a.realisation), ...AS.build.realisation], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ~₹1,840 in FY25-26, ₹1,975-2,000 in our forecasts', unit: 'EBITDA ÷ ore tonnes sold (₹)', x: fyAll, series: [{ name: 'EBITDA/t', values: eptAll, fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA; AR FY26 volumes; GAM estimates' },
      { type: 'column', title: 'Q1FY27: ₹2,104 a tonne at a higher price', unit: 'EBITDA per tonne sold, by quarter (₹)', x: Q.map(q => q.q), series: [{ name: 'EBITDA/t', values: Q.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Company decks; Screener.in quarterly EBITDA' },
    ] },
    { pair: [
      { type: 'column', title: 'Capex: from ₹1,118 cr (FY22) to ₹10,000 cr (FY29E)', unit: 'Capex (₹ crore)', x: [...H.fy, ...F.years], series: [{ name: 'Capex', values: [...H.capex, ...AS.capex], fmt: 'num' }], labels: 'all', source: 'AR FY26 five-year table; GAM estimates (guided ₹6,000-10,000 cr a year)' },
      { type: 'column', title: 'NSL and RINL owe NMDC ₹11,160 cr', unit: 'Dues at 30-Jun-2026 (₹ crore)', x: ['NSL: ore', 'NSL: demerger and other', 'RINL'], series: [{ name: 'Dues', values: [R.nslIronOre, R.nslJun26 - R.nslIronOre, R.rinlJun26], fmt: 'num' }], labels: 'all', source: 'Q1FY27 filing (via Indian Masterminds, 14-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since the demerger: ${n1(evNowFy28)}x FY28E vs a ${n1(OWN.med)}x median`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; realised EBITDA, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 notes)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 14-17 Aug-2026; all six standing targets' median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.volumes, P3.pricing, P3.other, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

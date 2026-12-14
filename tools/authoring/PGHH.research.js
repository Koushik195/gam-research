// P&G Hygiene and Health Care report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in
// PGHH.ctx.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./PGHH.ctx');
const { C, F, V, SC, n0, n1, pc1, SQ, SG, Q1, price, mv, MULT, HB, sWk, epsSep, rating, ST, peFY27, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, SENS, val, COMP, FY26, compCagr, divYield, SA } = X;
const P2 = require('./PGHH.part2'), P3 = require('./PGHH.part3'), P3b = require('./PGHH.part3b'), P4 = require('./PGHH.part4'), P4b = require('./PGHH.part4b'), P5 = require('./PGHH.part5'), P5b = require('./PGHH.part5b'), P6 = require('./PGHH.part6');
const TX = C.tax, YH = [2021, 2022, 2023, 2024, 2025, 2026], LAB = [...YH.map(y => COMP[y].fy), ...F.years], S25 = SA.find(a => a.fy === 'FY25'), S26 = SA.find(a => a.fy === 'FY26'), JY = SG.juneYears;

const cover = {
  headline: `Whisper and Vicks at half the old multiple. The rule says {{dcf.tp|inr}} and ${rating}; plan on less until sales grow again`,
  lead: `P&G Hygiene and Health Care (PGHH) sells Whisper sanitary pads, about two-thirds of its ₹${n0(FY26.revenue)} cr of sales, and Vicks, the other third. P&G owns 70.6%. The shares have fallen 63% from their 2023 peak because the business stopped growing: sales have risen ${n1(compCagr('revenue', 2022, 2026))}% a year since FY22, Whisper has lost about 2.5 points of market share in three years, and Q1FY27 profit fell ${n0(Math.abs(Q1.patYoY))}%. We forecast EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, against ₹${n1(FY26.eps)} in FY26. We value the stock on **P/E**, as the one broker with a dated note does. Our house rule takes the stock's own ${n1(HB.med)}x median forward P/E since 2021, less the sector's ${n0(Math.abs(SET_FACTOR))}% de-rating: **${MULT.base}x** on Sep-28E EPS of ₹${n1(epsSep.base)} gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}**. **Please read that with care.** PGHH's own multiple has fallen ${n0(Math.abs(ownDr))}%, far more than the sector's, and for good reasons. At multiples paid in the last 12 to 18 months the value is ₹${n0(val(SENS.w12))}-${n0(val(SENS.brk))}, which we find more believable and is still a ${rating}. If today's multiple holds, the stock is a HOLD. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. (The company moved its year-end from June to March; every growth rate here compares 12 months with 12 months.)`,
  arguments: [
    { h: 'Two strong brands, but the larger one is slipping', p: `Whisper has about 44% of the pad market, down about 2.5 points in three years as more than 50 new brands arrived. Hygiene sales were ₹${n0(JY.at(-1).hygiene)} cr in FY26, no higher than two years before. Vicks is gaining share in a market that grows only 2-3% a year.` },
    { h: 'The FY26 margin gain was partly borrowed from advertising', p: `The EBITDA margin rose from ${n1(S25.ebitdaMarginPct)}% to ${n1(S26.ebitdaMarginPct)}%, and 1.9 points of that came from lower advertising and promotion. In Q1FY27 it fell to ${Q1.ebitdaMargin}% as resin and pulp costs rose. We model {{F.ebitdaMargin.0|pct}} in FY27E and {{F.ebitdaMargin.2|pct}} by FY29E.` },
    { h: 'The cash is real', p: `The business needs about ₹50-60 cr of capex a year and produced ₹${n0(FY26.cfo - FY26.capex)} cr of free cash flow in FY26. It pays out nearly all of its profit. The dividend we forecast for FY27E is a ${n1(divYield)}% yield.` },
    { h: 'What decides the return is the multiple, not our EPS', p: `At ₹${n0(price)} the stock trades at ${n1(peFY27)}x FY27E EPS. Cross-checks disagree: EV/EBITDA gives ₹${n0(mv('ev').value)} on the same old multiples, and the DCF gives ₹${n0(mv('dcf').value)}, below the price. Motilal Oswal, the only broker with a dated note, is Neutral at ₹${n0(ST[0].tp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth (like for like)', 'kpi.salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth (like for like)', 'kpi.epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): do sales grow against an easy base, and does gross margin recover from 57%?',
    'Whisper’s market share: management says new spending on night pads and period pants will stop the decline.',
    'Resin and pulp prices, and whether the company raises prices, which it calls its last option.',
    'The winter season for Vicks, after a poor monsoon.',
    'First results under the new finance, sales and feminine-care heads; start of the new Vicks supply contract.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { p: 'All years are 12 months, April to March. The company reported July-June years until June 2024 and a nine-month FY2024-25; FY21-FY25 here are rebuilt from quarterly results so that growth compares like with like.' },
    { pair: [
      { type: 'column', title: 'Sales have been flat since FY25', unit: 'Revenue (₹ crore), April-March years; FY27-29E = GAM', x: LAB, series: [{ name: 'Revenue', values: [...YH.map(y => Math.round(COMP[y].revenue)), ...F.sales.map(Math.round)], fmt: 'num', growth: true }], source: 'Quarterly results (12-month years rebuilt by GAM); GAM estimates' },
      { type: 'column', title: 'Hygiene sales are no higher than in the June-2024 year', unit: '₹ crore; years to June, then FY26 (April-March)', x: JY.filter(j => j.months === 12).map(j => j.fy), series: [{ name: 'Hygiene', values: JY.filter(j => j.months === 12).map(j => Math.round(j.hygiene)), fmt: 'num' }, { name: 'Health care', values: JY.filter(j => j.months === 12).map(j => Math.round(j.healthcare)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY2020-21 to FY2025-26; the nine-month FY2024-25 is left out' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin fell 6.3 points in Q1FY27', unit: '% of revenue, by quarter', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'Advertising and promotion', values: SQ.map(q => q.aspPct), fmt: 'pct' }], labels: 'all', min: 0, max: 75, source: 'Quarterly results filings' },
      { type: 'column', title: 'EPS: back at the FY26 level only in FY28E', unit: 'EPS (₹), April-March years', x: LAB, series: [{ name: 'EPS', values: [...YH.map(y => Math.round(COMP[y].eps * 10) / 10), ...F.eps], fmt: 'n1' }], labels: 'all', source: 'Quarterly results (12-month years rebuilt by GAM); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now against a ${n1(HB.med)}x median`, unit: 'Price ÷ EPS of the next full 12-month year (x)', x: sWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS by 12-month year; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'PGHH has de-rated more than twice as much as its sector', unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'PGHH'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'PGHH', source: 'Screener.in P/E series scaled to the NSE close' },
    ] },
    { pair: [
      { type: 'hbar', title: 'The value depends on which multiple you believe', unit: '₹ per share', x: ['DCF', 'Price today', `Last 12 months (${SENS.w12}x)`, 'Bear case', 'Motilal Oswal target', `Since Apr-2025 (${SENS.brk}x)`, 'GAM target (house rule)', 'EV/EBITDA', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), price, val(SENS.w12), SC.bear.tp, ST[0].tp, val(SENS.brk), V.tp, Math.round(mv('ev').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target (house rule)', source: 'GAM Research; Motilal Oswal (29-Jul-2026)' },
      { type: 'column', title: `Disputed claims: ₹${n0(TX.contingent.jun22.total)} cr to ₹${n0(TX.contingent.mar26.total)} cr`, unit: '₹ crore, tax and other claims not provided for', x: ['Jun-22', 'Jun-23', 'Jun-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Contingent liabilities', values: ['jun22', 'jun23', 'jun24', 'mar25', 'mar26'].map(k => Math.round(TX.contingent[k].total)), fmt: 'num' }], labels: 'all', source: 'Annual reports, contingent-liabilities notes' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.hygiene, P3.healthcare, P3.parent, P3b.moat, p.financials, p.margins, P3b.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _u: { peSep28, pc1 },
};

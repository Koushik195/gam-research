// Embassy Office Parks REIT report, part B: cover, story in charts, merger of part2-5. Shared inputs in EMBASSY.ctx.js.
// Forecast and valuation figures are live tokens that follow assumptions.json. As of 30-Sep-2026.
const X = require('./EMBASSY.ctx');
const { C, F, V, SC, n0, n1, n2, price, DPU, dpuSep, OWN, MV, MULT, rating, ST, medTp, NAV, DDM, dcfM, evM, yieldFY27, yieldFY28, ttmYield, shortDate, Q, Y, G27, PF, SENS, R } = X;
const P2 = require('./EMBASSY.part2'), P3 = require('./EMBASSY.part3'), P4 = require('./EMBASSY.part4'), P5 = require('./EMBASSY.part5');
const flips = SENS.slice(1).filter(r => r.rating !== rating).length;

const cover = {
  headline: `India's biggest office landlord, at a ${n1(yieldFY28)}% forward distribution yield: DPU growth is back to about 10% a year, and the units are cheap against their own history and against Mindspace and Brookfield`,
  lead: `Embassy REIT owns 43.5 msf of completed offices (52.5 msf with projects), 75% of it by value in Bengaluru, plus 1,307 hotel keys and a 100 MW solar park. FY26 revenue was ₹${n0(Y.revenue)} cr, NOI ₹${n0(Y.noi)} cr and the distribution **₹${n2(Y.dpu)} a unit (+10%)**; FY27 guidance is ₹${n2(G27.dpuLow)}-${n2(G27.dpuHigh)}. We value a REIT on what it pays out. Since April 2021 the units have traded at a median **${n1(OWN.median)} times** next-year DPU (a ${n1(100 / OWN.median)}% yield); Mindspace and Brookfield India trade a median ${n1(MV)}% above their own five-year multiples. That gives **${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}** and a target of **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The call is close to the line: ${flips} of five sensitivity rows give HOLD, and BUY holds only while the units are below ₹${n0(X.buyBelow(V.tp))}. Cross-checks: NAV ₹${n2(NAV.mar26)} (Mar-2026), a dividend-discount value of ₹${n0(DDM.value)}, the DCF ₹${n0(dcfM.value)}; the street median is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'Demand is real and it is reaching Embassy', p: `Global capability centres took ${Q.gccShare}% of Q1FY27 leasing; new leases were signed ${Q.premiumToMarket}% above market rent. Occupancy rose from 87% to 90% in FY26 and is guided to 92-93% in FY27. In-place rent is ${PF.mtmPct}% below market, so renewals add rent too.` },
    { h: 'DPU growth is back, but interest takes a cut', p: `FY27 guidance implies NOI +13% and DPU +10% at the midpoint. We forecast DPU of ₹${n2(DPU[0])} / ₹${n2(DPU[1])} / ₹${n2(DPU[2])} for FY27E-FY29E. DPU grows slower than NOI because debt (₹${n0(Q.netDebt)} cr net, ${Q.leverage}% of GAV) funds the pipeline and reprices.` },
    { h: 'Cheap against its own history', p: `At ₹${n2(price)} the units trade at ${n1(OWN.current)}x FY28E DPU (a ${n1(yieldFY28)}% yield) against a median of ${n1(OWN.median)}x since 2021, and at ${n2(NAV.pNav)} times Mar-2026 NAV. The trailing yield is ${n1(ttmYield)}%, against a 7.32% average cost of its own debt.` },
    { h: 'What can go wrong', p: 'Bengaluru is 75% of value; Pune is 59% occupied; the Four Seasons hotel needs a new operator from March 2027; the sponsor group (8%) and the manager decide on acquisitions from the sponsor; SEBI acted against the manager in 2024-25 over disclosures about its former CEO.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['DPU (₹)', 'dps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'GREEN' }],
  catalysts: [
    'Q2FY27 results and distribution (due by mid-November 2026): is the company on track for the ₹27.00-28.60 DPU guidance after the Q1 property-tax quarter?',
    'Opening of the 318-key Hilton and convention centre at Embassy TechVillage (guided for later in 2026) and the choice of a new operator for the Embassy One hotel (Four Seasons leaves on 28-Feb-2027).',
    'Refinancing: about ₹4,400 cr of debt matures in FY27 and ₹4,300 cr in FY28 at an average cost of 7.32% today.',
    'Acquisitions: management sees 12-13 msf of sponsor and third-party opportunities; the price and the funding (units or debt) decide whether they add to DPU.',
    'Leasing of the 4.6 msf of vacant space, especially Block H1 at Manyata (refurbishment due within three months of the Q1 call) and Pune.',
  ],
};

const dpuX = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const ser = OWN.series.filter((_, i) => i % 2 === 0 || i === OWN.series.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Occupancy: back to 90%, guided to 92-93%', unit: 'Office occupancy by area, year end (%)', x: ['FY25', 'FY26', 'Q1FY27', 'FY27E (guidance mid)'], series: [{ name: 'Occupancy', values: [87, 90, 90, 92.5], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 presentation p7; Q1FY27 presentation p9' },
      { type: 'column', title: 'Distribution per unit: growth is back', unit: 'DPU (₹); FY27E = guidance midpoint', x: dpuX, series: [{ name: 'DPU', values: [24.39, 21.48, 21.76, 21.71, 21.33, 23.01, 25.28, ...DPU], fmt: 'n1' }], labels: 'all', source: 'Distribution history; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Bengaluru is three-quarters of the value', unit: 'Share of gross asset value, Mar-2026 (%)', x: PF.gavByCity.map(c => c[0]), series: [{ name: 'Share', values: PF.gavByCity.map(c => c[1]), fmt: 'pct0' }], labels: 'all', highlight: 'Bengaluru', source: 'Q1FY27 presentation p40' },
      { type: 'hbar', title: 'Pune is the weak spot', unit: 'Occupancy by asset group, Jun-2026 (%)', x: PF.assets.map(a => a[0].replace(/ \(.*$/, '')), series: [{ name: 'Occupancy', values: PF.assets.map(a => a[3]), fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p42' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/DPU: median ${n1(OWN.median)}x since April 2021, ${n1(OWN.current)}x now`, unit: 'Price ÷ next full fiscal year\'s DPU (x)', x: ser.map(x => x[0]), series: [{ name: 'Forward P/DPU', values: ser.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.median, text: `Median ${n1(OWN.median)}x` }, { v: MULT.base, text: `Our multiple ${n1(MULT.base)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; distribution history; GAM estimates FY27-28E' },
      { type: 'column', title: 'Each other office REIT trades above its own five-year multiple', unit: 'Trailing P/DPU at 30-Sep-2026 vs five-year median (%)', x: R.peers.map(p => p.peer === 'BIRET' ? 'Brookfield India' : 'Mindspace'), series: [{ name: 'Move', values: R.peers.map(p => p.move), fmt: 'chg' }], labels: 'all', source: 'Screener.in prices; company distribution disclosures; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the street and our cases', unit: `₹ per unit; price ₹${n2(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM bull', 'GAM (base)', 'GAM bear'], series: [{ name: 'Value', values: [...ST.map(s => s.tp), SC.bull.tp, V.tp, SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes and Trendlyne (to 30-Sep-2026); GAM Research' },
      { type: 'hbar', title: 'Cross-checks bracket the target', unit: '₹ per unit (base case)', x: ['P/DPU (target method)', 'Dividend discount', 'NAV, Mar-2026 (1.0x)', 'DCF (WACC)', 'EV/EBITDA', 'Unit price'], series: [{ name: 'Value', values: [Math.round(X.primary.value), Math.round(DDM.value), Math.round(NAV.mar26), Math.round(dcfM.value), Math.round(evM.value), price], fmt: 'inr' }], labels: 'all', highlight: 'P/DPU (target method)', source: 'GAM Research; Q4FY26 presentation p35 (NAV)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.portfolio, P2.hotels, P2.moat, p.financials, P3.guidance, P3.distributions, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P5.risks, P5.statements, P5.glossary],
  statementNotes: P5.statementNotes,
};

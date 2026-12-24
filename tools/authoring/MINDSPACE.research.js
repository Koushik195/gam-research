// Mindspace REIT report, part B: cover, story in charts, merger of part2-6. Shared inputs in MINDSPACE.ctx.js.
// Forecast and valuation figures are live tokens that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MINDSPACE.ctx');
const { C, D, V, SC, n0, n1, n2, price, bridge, dpuSep, OWN, PEERS, sectorMv, MULT, rating, ST, medTp, NAV, pNav, dcfM, nowFwd, SENS, buyBelow, sellAbove } = X;
const P2 = require('./MINDSPACE.part2'), P3 = require('./MINDSPACE.part3'), P4 = require('./MINDSPACE.part4'), P5 = require('./MINDSPACE.part5'), P6 = require('./MINDSPACE.part6');
const PF = C.portfolio, DPU = bridge.map(b => b.dpu), y28 = DPU[1] / price * 100;
const flips = SENS.slice(1).filter(r => r.rating !== rating).length;
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };

const cover = {
  headline: `The office REIT with the most rent still to re-price, priced for it: DPU should grow 11% a year, but at ${n1(nowFwd)}x forward DPU the units already trade above their own history`,
  lead: `Mindspace REIT owns 46.2 msf of business parks (36.0 msf completed) in Hyderabad, Mumbai, Pune and Chennai, sponsored by K Raheja Corp, which keeps 67% of the units. FY26 distributions were ₹1,516 cr, **₹24.09 a unit (+10%)**, and Q1FY27 DPU rose 15% to ₹6.67. In-place rent is ${PF.mtmPct}% below market (${PF.hydMtmPct}% in Hyderabad) and two Chennai parks bought in Q1 are half empty, so we forecast DPU of ₹${n2(DPU[0])} / ₹${n2(DPU[1])} / ₹${n2(DPU[2])} for FY27E-FY29E. We value a REIT on what it pays out: since April 2021 the units have traded at a median **${n1(OWN.med)} times** next-year DPU; Embassy and Brookfield India trade a median ${n1(sectorMv)}% above their own five-year multiples. That gives **${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}** and a target of **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** ${flips ? `${flips} of ${SENS.length - 1} sensitivity rows give a different rating.` : `The rating holds in all ${SENS.length - 1} sensitivity rows.`} Cross-checks: NAV ₹${n0(NAV)} (Mar-2026), DCF ₹${n0(dcfM.value)}; the street median is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'The best rent re-pricing story among Indian office REITs', p: `Market rent is ₹${PF.marketRent} psf a month against ₹${PF.inPlaceRent} in place; at Madhapur, Hyderabad, new deals close at about ₹132 against an ₹80 park average (CEO, Q1 call). Re-leasing spreads averaged 23% since listing and were 32% in FY26.` },
    { h: 'Growth is bought, and some of it is waiting to be let', p: `The REIT added 5.2 msf in Chennai and 0.8 msf from its sponsor in six months. Committed occupancy is ${PF.committedOcc}% overall but ${PF.committedOccExAcq}% excluding the acquisitions; management expects the 1.45 msf of vacant Chennai space to be let by March 2027. That lease-up is the biggest single lever in our FY28E.` },
    { h: 'Interest and new units take a cut', p: `Net debt rose from ₹11,573 cr to ₹15,405 cr in one quarter (LTV 24% to 30%) and units rose 2% in May-2026. With 58% of debt maturing in FY27-FY29, we have finance cost rising from ₹836 cr in FY26 to ₹${n0(X.AS.interest[2])} cr in FY29E. DPU grows 11% a year, distributable cash 13%.` },
    { h: 'Fully priced', p: `At ₹${n2(price)} the units trade at ${n1(nowFwd)}x FY28E DPU (a ${n1(y28)}% yield) against a median ${n1(OWN.med)}x since 2021, and at ${n2(pNav)} times NAV. The ${n1(100 / MULT.base)}% yield at our multiple is below the 7.42% cost of the REIT's own debt: the return from here is yield plus DPU growth, not a re-rating.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Profit to unitholders (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['DPU (₹)', 'dps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results and distribution (due in November 2026): leasing in the two Chennai parks (55% economically occupied at June) and the first quarter of the 1.5 msf Madhapur 1A-1B building, 100% pre-let.',
    'Tax: the move of SPVs from the 35% bracket to the 28.6% regime under the amended law; management had not yet quantified the effect on NDCF.',
    'Refinancing: ₹3,515 cr matures in FY27 and ₹3,992 cr in FY28, including ₹2,825 cr of commercial paper at about 7.0%.',
    'Further deliveries: Madhapur B7/8 (1.7 msf, 84% pre-let), Pallikaranai Block 1 (1.2 msf) and the Airoli data centre in Q4FY27.',
    'Sponsor pipeline: any further purchase from K Raheja Corp, and its price and funding (units or debt).',
  ],
};

const occX = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'Q1FY27 ex acq.'];
const ser = OWN.rows.filter((_, i) => i % 2 === 0 || i === OWN.rows.length - 1);
const cityNames = C.cities.map(c => c[0]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Occupancy dipped with the acquisitions; 96% on the old portfolio', unit: 'Committed occupancy, year end (%)', x: occX, series: [{ name: 'Occupancy', values: [84.3, 89.0, 88.6, 91.2, 94.0, PF.committedOcc, PF.committedOccExAcq], fmt: 'pct' }], labels: 'all', source: 'BOB Capital Markets 7-Aug-2026 fig 2 (company data); Q1FY27 investor presentation p5' },
      { type: 'column', title: 'DPU: faster growth from FY26', unit: 'DPU (₹); FY25 includes ₹0.77 one-off', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'DPU', ref: 'fin.dps', fmt: 'n1' }], labels: 'all', source: 'Distribution history; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Hyderabad and Mumbai are 71% of value', unit: 'Share of gross asset value, Mar-2026 (%)', x: Object.keys(C.gav.byCity), series: [{ name: 'Share', values: Object.values(C.gav.byCity), fmt: 'pct' }], labels: 'all', highlight: 'Hyderabad', source: 'Q1FY27 investor presentation p73' },
      { type: 'hbar', title: 'Chennai is the vacancy to fill', unit: 'Committed occupancy by city, Jun-2026 (%)', x: cityNames, series: [{ name: 'Occupancy', values: C.cities.map(c => c[4]), fmt: 'pct' }], labels: 'all', highlight: 'Chennai', source: 'Q1FY27 investor presentation p69' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/DPU: median ${n1(OWN.med)}x since April 2021, ${n1(nowFwd)}x now`, unit: 'Price ÷ next full fiscal year\'s DPU (x)', x: ser.map(r => r.d), series: [{ name: 'Forward P/DPU', values: ser.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${n1(MULT.base)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; distribution history; GAM estimates FY27-28E' },
      { type: 'column', title: 'Embassy at its median, Brookfield above, Mindspace further above', unit: 'Trailing P/DPU at 30-Sep-2026 vs five-year median (%)', x: [...PEERS.map(p => p.sym === 'BIRET' ? 'Brookfield India' : 'Embassy'), 'Mindspace (memo)'], series: [{ name: 'Move', values: [...PEERS.map(p => Math.round(p.move * 10) / 10), Math.round(X.SELF.move * 10) / 10], fmt: 'chg' }], labels: 'all', highlight: 'Mindspace (memo)', source: 'Screener.in prices; company distribution disclosures; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the street and our cases', unit: `₹ per unit; price ₹${n2(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM bull', 'GAM (base)', 'GAM bear'], series: [{ name: 'Value', values: [...ST.map(s => s.tp), SC.bull.tp, V.tp, SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes; S&P Global via StockAnalysis (Jefferies); GAM Research' },
      { type: 'hbar', title: 'Cross-checks sit close to the target', unit: '₹ per unit (base case)', x: ['P/DPU (target method)', 'DCF (WACC)', 'NAV, Mar-2026 (1.0x)', 'Street median', 'Unit price'], series: [{ name: 'Value', values: [Math.round(V.blend.methods[0].value), Math.round(dcfM.value), Math.round(NAV), Math.round(medTp), price], fmt: 'inr' }], labels: 'all', highlight: 'P/DPU (target method)', source: 'GAM Research; Q4FY26 presentation p6 (NAV)' },
    ] },
  ],
};

module.exports = {
  rating, cover, shortDate,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.portfolio, P3.development, P3.moat, p.financials, P4.guidance, P4.distributions, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, P6.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// Schaeffler India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, divisions,
// exports, moat, H1 CY26, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement
// notes). Shared inputs in SCHAEFFLER.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./SCHAEFFLER.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwd26, fwd27, trailPe, fwd, mv, byCY, CY, H1, RP, BL } = X;
const P2 = require('./SCHAEFFLER.part2'), P3 = require('./SCHAEFFLER.part3'), P4 = require('./SCHAEFFLER.part4'), P5 = require('./SCHAEFFLER.part5'), P6 = require('./SCHAEFFLER.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100);
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const DV = CY.divisions;

const cover = {
  headline: 'Schaeffler India: a quality compounder priced near its own median; growth is real, the re-rating is not',
  lead: `Schaeffler India (74% Schaeffler AG) makes bearings, clutches, flywheels, engine parts and now e-axles, and sells them to Indian vehicle makers (AT, ${Math.round(DV.at / CY.revenueSA * 100)}% of CY25 revenue), the aftermarket (VLS, ${Math.round(DV.vls / CY.revenueSA * 100)}%), industrial and automotive bearing customers (BIS, ${Math.round(DV.bis / CY.revenueSA * 100)}%) and Schaeffler companies abroad (exports, ${Math.round(DV.icx / CY.revenueSA * 100)}%). Revenue grew 18% in CY25 to ₹${n0(A.sales[b])} cr and 18% again in H1 CY26, led by AT (+32%) and exports (+28%), while the margin held at ~18%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for CY26-28E. The street values it on P/E on one-year-forward EPS (Nuvama 50x). Applying **${peMult}x** (Schaeffler's ${n1(OWN.med)}x forward-P/E median since Apr-2021, adjusted ${sector5.toFixed(1)}% for the bearing and capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n0(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the target is ~2% short of the BUY line; with Timken on Screener's consolidated series the same rule gives ${ALT.rawFactor}x and ₹${n0(altTp.rawFactor)} (${up(altTp.rawFactor)}, a BUY). DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Four engines, two of them fast', p: `AT grew ${H1.h1Growth.at}% and exports ${H1.h1Growth.icx}% in H1 CY26 on clutch, tractor and e-axle wins and on group sourcing from India; the aftermarket grew ${H1.h1Growth.vls}% and BIS only ${H1.h1Growth.bis}%. We model revenue +{{F.salesGrowth.0|pct}} in CY26E (H1 actual plus a slower H2) and ~11-12% a year after.` },
    { h: 'A steady margin, not a rising one', p: `The EBITDA margin (Screener basis) has been ${n1(A.ebitdaMargin[b - 1])}-${n1(A.ebitdaMargin[b - 3])}% for four years. Wage rises, fuel and freight costs, a mix shift to exports and AT, and Koovers' losses offset scale. We assume {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; brokers who forecast faster profit growth (Sharekhan CY26E EPS ₹94.5 vs our ₹${n1(F.eps[0])}) need a margin step-up we do not yet see.` },
    { h: 'The parent is on both sides of the P&L', p: `Schaeffler India pays a ${RP.royaltyPctSales}% royalty (₹${n0(RP.royalty)} cr) plus ₹${n0(RP.itCharges + RP.supportFees)} cr of IT and support fees, buys ${Math.round((RP.purchasesFG + RP.purchasesRM) / CY.revenueSA * 100)}% of revenue from the group and sells it ${Math.round(RP.salesToGroup / CY.revenueSA * 100)}%. Vitesco's Indian business stays outside the listed company. The parent brings technology and export volumes; it also sets the prices.` },
    { h: 'Valuation: fair on its own history', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd26)}x / ${n1(fwd27)}x our CY26E / CY27E EPS. Its forward P/E ranged from ${n1(byCY(2021).med)}x (2021) to ${n1(byCY(2023).med)}x (2023), median ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}, below the median street target (₹${n0(medTp)}). The DCF (₹${n0(dcfR)}) says cash flows alone support about half the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q3CY26 results (due late October 2026): whether AT and exports keep growing 25%+ and whether steel and FX indexation lifts the margin in H2 as management expects.',
    'Industrial orders: conversion of the record Q2CY26 BIS order wins; wind and railway demand.',
    'Hosur aftermarket capacity additions and the CY26 capex of ₹400-500 cr.',
    'Any move on Vitesco India or other group businesses, and the parent\'s sourcing plans for India.',
    'Koovers losses (−17% EBITDA margin in Q2CY26) on the path to 2029 breakeven.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAX = SA.filter(a => a.fy !== 'CY22');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +12% a year CY22-25; CY26-28E +11-15%', unit: 'Revenue (₹ crore); CY26-28E = GAM', x: 'fin.labels', from: 'CY18', to: 'CY28E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Four divisions: AT and exports grow fastest', unit: 'Revenue by division (₹ crore, standalone)', x: [...SAX.map(a => a.fy + (a.fy === 'CY23' ? '*' : '')), 'CY26E'], series: ['at', 'vls', 'bis', 'icx'].map((key, i) => ({ name: ['AT', 'VLS', 'BIS', 'Exports'][i], values: [...SAX.map(a => a[key]), BL.CY26E[key]], fmt: 'num' })), labels: 'none', source: 'Annual reports (*CY23 before the CY24 re-cut); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 17.8-18.7% for six quarters', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 14, max: 21, source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Exports to the group by quarter', unit: 'Intercompany exports (₹ crore, standalone)', x: SQ.map(q => q.q + (q.derived ? '*' : '')), series: [{ name: 'Exports', values: SQ.map(q => q.icx), fmt: 'num' }], labels: 'all', source: 'Investor presentations; *derived' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹56 in CY22, ₹74 in CY25; CY26-28E +14% a year', unit: 'EPS (₹); CY26-28E = GAM', x: 'fin.labels', from: 'CY18', to: 'CY28E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net cash: ₹1,181 cr in CY20, ₹1,791 cr in CY25 (dip in CY24 on peak capex)', unit: 'Cash and bank deposits less lease debt (₹ crore, year end)', x: A.labels.slice(-6), series: [{ name: 'Net cash', values: A.labels.slice(-6).map((_, i) => { const j = A.labels.length - 6 + i; return Math.round((A.cash[j] || 0) + (A.investments[j] || 0) - A.borrowings[j]); }), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~20x in 2021, ~50x in 2023-24, ~42x now; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; GAM estimates CY26-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker.replace(' Institutional Equities', '')), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes Nov-2025 to Jul-2026; median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.autoCh, P3.vlsBis, P3.exportsCh, P3.moat, p.financials, P4.h1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

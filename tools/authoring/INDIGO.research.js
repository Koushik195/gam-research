// IndiGo report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, revenue and
// capacity, costs, fleet, moat, guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in INDIGO.ctx.js; forecast and valuation figures are live tokens ({{...}}) that
// follow assumptions.json. As of 30-Sep-2026.
const X = require('./INDIGO.ctx');
const { ratingFor } = require('../../src/ratings');
const { F, V, A, b, Q1, f26, f25, f24, f23, n0, n1, n2, pc1, price, HEV, kEv, sectorEv, sens, evMULT, evALT, evAt, fxSep28, rating, medTp, nBuy, latest, evNow, evSepNow, SQ, SA, C, D, rawTp, rawUp, exFx, BASE, drW, shortName, mv } = X;
const P2 = require('./INDIGO.part2'), P3 = require('./INDIGO.part3'), P4 = require('./INDIGO.part4'), P5 = require('./INDIGO.part5'), P6 = require('./INDIGO.part6');
const FC = X.fwdEvChart.filter(x => x[0] >= X.WIN);
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const exact = HEV.med * kEv, exactTp = evAt(exact), up = v => (v / price - 1) * 100, BZ = C.business, Y = C.fy26;
const leiTp = evAt(evALT.leisure);

const cover = {
  headline: `Cash-rich, dominant and priced for a fuel recovery: at ${n1(evSepNow)}x Sep-28E EBITDA before forex the stock is close to the ${evMULT.base}x our rule gives`,
  lead: `IndiGo flies about two-thirds of India's domestic passengers (${BZ.domesticSharePct.jun26}% in Jun-2026) with ${BZ.fleetJun26.total} aircraft and ${BZ.orderBook.yetToBeDelivered} more on order. FY26 revenue was ₹${n0(Y.revenue)} cr and EBITDA before forex ₹${n0(f26.exFxEbitda)} cr, but a weaker rupee and one-off charges turned that into a net loss of ₹${n0(-Y.pat)} cr. Q1FY27 brought a fuel shock (fuel per seat-km +80%) that fares only partly covered (yield +${Q1.yieldGrowthPct}%). We value the airline at ${evMULT.base}x Sep-28E EBITDA before forex with leases as debt: **${rating}, target {{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}).`,
  arguments: [
    { h: 'The franchise is the strongest in Indian aviation', p: `Lowest unit cost before fuel and forex (₹${Y.caskExFuelExFx} per seat-km in FY26), the largest network (${BZ.fy26Ops.destinations} destinations) and the largest order book. Management aims to double in size by FY30 (about ${BZ.fy30Targets.askBn} bn seat-km, ${BZ.fy30Targets.paxMn} mn passengers, ${BZ.fy30Targets.intlSharePct}% international). Free cash was ₹${n0(Q1.cash.free)} cr at Jun-2026.` },
    { h: 'But fuel and the rupee decide each year, and FY27 is a bad one', p: `Fuel cost per seat-km rose from ₹${Q1.fuelCaskPrior} to ₹${Q1.fuelCask} in Q1FY27 and the quarter lost ₹${n0(-Q1.pat)} cr against a ₹${n0(Q1.patPrior)} cr profit a year earlier. We forecast EBITDA before forex of ₹${n0(exFx[0])} cr in FY27E, below FY26's ₹${n0(f26.exFxEbitda)} cr, before a recovery to ₹${n0(exFx[1])} cr in FY28E as fuel per seat-km eases.` },
    { h: 'Our multiple is close to what the market already pays', p: `The stock's own forward EV/EBITDA before forex has a median of ${n1(HEV.med)}x since April 2023; the transport and infrastructure-asset stocks we measure it against trade ${n1(Math.abs(sectorEv))}% below their medians over the same window, which gives ${n2(exact)}x and ${evMULT.base}x after rounding. The market pays ${n1(evSepNow)}x Sep-28E today. The street's median target is ₹${n0(medTp)} (${nBuy} of ${latest.length} notes positive).` },
    { h: 'A HOLD, with the peer set as the main judgement', p: `The target is ${n1(V.upside)}% above the price; BUY needs +15%. Leisure and consumer stocks, which some brokers compare IndiGo with, de-rated ${n0(Math.abs(sens.leisure))}% over the window: on that set the multiple is ${evALT.leisure}x and the value ₹${n0(leiTp)}, a ${ratingFor(up(leiTp))}. We use the transport set because that is where the exchange and the index providers place IndiGo; the valuation chapter shows both.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin (reported)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: D.governance.flag },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by early November 2026): management guided flat capacity and passenger unit revenue up more than 25% year on year for the quarter.',
    'Jet fuel and the rupee: every move in either changes the year; hedge cover is to rise from about 15% towards a third by FY27-28 (Motilal Oswal, 28-Aug-2026, citing management).',
    'The CCI case: IndiGo has offered commitments in the investigation into alleged abuse of dominance; the Commission\'s decision on them was not known at 30-Sep-2026.',
    'The new CEO, William Walsh (appointed 31-Mar-2026, due to join by 3-Aug-2026): his first plan for costs, international growth and ownership of aircraft.',
    'Pratt & Whitney groundings: "in the 40s" in May-2026, expected in "the 30s" by the end of the year.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp), QL = SQ.map(q => q.q), PU = BASE.slice().sort((a, c) => drW[a] - drW[c]);
const costs = [['Fuel', Y.fuel], ['Maintenance', Y.maintenance], ['Employees', Y.employee], ['Airport and navigation', Y.airport], ['Aircraft rentals', Y.rentals]];
const other = Y.revenue - f26.exFxEbitda - costs.reduce((s, c) => s + c[1], 0);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(f24.revenue)} cr (FY24) to ₹${n0(Y.revenue)} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `The forex line swings the quarter: ₹${n0(Math.min(...SQ.map(q => q.forex)))} cr to ₹${n0(Math.max(...SQ.map(q => q.forex)))} cr`, unit: '₹ crore', x: QL, series: [{ name: 'EBITDA before forex', values: SQ.map(q => Math.round(q.exFxEbitda)), fmt: 'num' }, { name: 'Forex loss in expenses', values: SQ.map(q => Math.round(q.forex)), fmt: 'num' }], labels: 'none', source: 'Company results presentations; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `EBITDA before forex: ₹${n0(f23.exFxEbitda)} cr (FY23) to ₹${n0(f26.exFxEbitda)} cr (FY26); ₹${n0(exFx[0])} cr in FY27E`, unit: 'EBITDA before forex (₹ crore)', x: [...SA.slice(1).map(r => r.fy), ...X.YRS], series: [{ name: 'EBITDA before forex', values: [...SA.slice(1).map(r => r.exFxEbitda), ...exFx].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company results presentations; GAM estimates FY27-29E' },
      { type: 'donut', title: `Fuel is ${n0(Y.fuel / Y.revenue * 100)}% of revenue`, unit: '% of FY26 revenue', x: [...costs.map(c => c[0]), 'Other costs', 'EBITDA before forex'], series: [{ name: 'Share', values: [...costs.map(c => c[1]), other, f26.exFxEbitda].map(v => Math.round(v / Y.revenue * 1000) / 10), fmt: 'pct' }], source: 'Q4FY26 presentation; AR FY26; GAM Research (other costs as the balance)' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt incl. leases: ₹21,462 cr (FY23) to ₹26,075 cr (FY26)', unit: 'Borrowings incl. leases less cash and investments (₹ crore)', x: [...A.labels.slice(-6), ...X.YRS], series: [{ name: 'Net debt incl. leases', values: [...A.netDebt.slice(-6), ...F.treasury.map(v => -v)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (forecast capex includes new right-of-use aircraft)' },
      { type: 'line', title: `Forward EV/EBITDA before forex: ${n1(evNow.fx)}x now vs a ${n1(HEV.med)}x median since Apr-2023`, unit: 'EV incl. leases ÷ next full-year EBITDA before forex (x)', x: FC.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: FC.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; company EBITDA before forex; FY27-28E GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `Transport and infrastructure peers vs their medians since Apr-2023: median ${pc1(sectorEv)}`, unit: 'Trailing EV/EBITDA on 30-Sep-2026 vs median since 1-Apr-2023 (%)', x: PU.map(shortName), series: [{ name: 'vs own median', values: PU.map(s => Math.round(drW[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in EV/EBITDA series; GAM Research' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(' (PCG)', '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Dated notes May to Aug-2026 (see the street table); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.revenue, P3.costs, P3.fleet, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

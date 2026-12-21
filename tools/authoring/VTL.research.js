// Vardhman Textiles report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, yarn and the spread, fabric / new lines / associates, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in VTL.ctx.js; forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./VTL.ctx');
const { C, F, V, SG, n0, n1, n2, pc1, price, OWN, MULT, SENS, sectorMv, rating, medTp, fwdEvNow, fwdEv27, fwdPe, evRows, ST, ebSep, atMult, ND, NDY, TP, RAWMULT, USED, evMove, shortName, need, VSSL } = X;
const P2 = require('./VTL.part2'), P3 = require('./VTL.part3'), P4 = require('./VTL.part4'), P5 = require('./VTL.part5'), P6 = require('./VTL.part6');
const SA = SG.annual, QS = SG.quarterly, yrs = SA.map(a => a.fy);
const r1 = v => Math.round(v * 10) / 10;
const dt = s => s.split('-').reverse().join('-');

const cover = {
  headline: `India's largest spinner at its own average multiple, in an industry that has lost its weak mills: ${rating}, by a small margin`,
  lead: `Vardhman Textiles spins cotton yarn on 1.25 million spindles and weaves a third of it into fabric. Its profit follows the gap between yarn and cotton prices: ₹1,547 cr in FY22, ₹632 cr in FY24, ₹${n0(C.fy26.patOwners)} cr in FY26. In Q1FY27 the gap widened and operating profit rose 45%; management says part of that will not last. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E and value the company at ${MULT.base}x Sep-28E EBITDA plus net cash, less minorities: ₹${n0(V.tp)}, ${pc1(TP.upRounded)} from ₹${n2(price)}.`,
  arguments: [
    { h: 'The industry has changed on the supply side', p: `Management counts 12-13 million spindles closed for good in India in three years and China's capacity down by over 30 million. The spread recovered from US$0.60-0.70 a kg to about US$0.90 in Q1FY27 without a demand boom. Vardhman's spindles are full, its balance sheet has no net debt (CRISIL AA+), and ₹3,660 cr of new capacity began producing in March 2026.` },
    { h: 'FY27 is a peak year, and we forecast it as one', p: `Q1FY27's 17.5% margin included a gain on cheap cotton in stock; the Joint MD said "surely, it will moderate". We have ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} for FY27-29E, so EBITDA is ₹${F.ebitda.map(n0).join(' / ')} cr and EPS dips in FY28E. Our FY28E EPS is ${n0((1 - F.eps[1] / X.D.street.estimates.mofslSep.eps[1]) * 100)}% below Motilal Oswal's.` },
    { h: 'The price asks for no re-rating', p: `₹${n2(price)} is ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA, and ${n1(need.mult)}x Sep-28E: the stock's own forward median since Apr-2021 (${n2(OWN.med)}x). The stock is 20% below its July high. Textile peers trade ${pc1(sectorMv)} against their five-year medians.` },
    { h: 'The BUY comes from the sector move, and it is thin', p: `Own median ${n2(OWN.med)}x × the textile set's move = ${n2(RAWMULT)}x, rounded to ${MULT.base}x: ₹${n2(TP.unroundedAtRoundedMult)} unrounded (${pc1(TP.upUnrounded)}), against a BUY line of +15%. Without the sector move the value is ₹${n0(atMult(SENS.ownOnly))} (HOLD). The P/E cross-check gives ₹${n0(X.mv('pe').value)} and the DCF ₹${n0(X.mv('dcf').value)}; ROE is 8-10%. We publish on the rule and flag it.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (other income 29% of FY26 PBT; EBITDA quoted incl. other income; cotton stock gains not disclosed)', v: 'AMBER' },
    { k: 'Governance (clean filings; CMD aged 84 paid 3% of profit; five family directors of twelve)', v: 'AMBER' },
    { k: 'Predictability (margin between 10% and 24% in five years, set by cotton)', v: 'RED' },
    { k: 'Earnings momentum (Q1FY27 revenue +13%, profit +50%; Q2 guided strong)', v: 'GREEN' },
    { k: 'Competitive position (largest spinner, no pricing power, ROCE 9-11%)', v: 'AMBER' },
    { k: 'Balance sheet (net cash ₹56 cr; CRISIL AA+)', v: 'GREEN' },
    { k: `Valuation (${n1(fwdEvNow)}x FY28E EBITDA vs our ${MULT.base}x on Sep-28E; P/E cross-check at the price)`, v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the April-May yarn price rises lifted the margin above Q1\'s 17.5%.',
    'The new cotton season (from October): arrivals, the price against the higher support price, and whether duty-free imports continue.',
    'Yarn exports to China and the monthly cotton-yarn spread.',
    'Fabric volumes: US orders expected back from August 2026; utilisation of the synthetic fabric plant.',
    'Land and power for the Dhar site (December 2026 and mid-2027 on management\'s dates) and any capex approval.',
    'The Sep-2026 shareholding pattern (due in October).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹9,500-10,150 cr for five years; +12% in FY27E on yarn prices', unit: 'Revenue from operations (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'Revenue', values: [...SA.map(a => a.sales), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Operating margin: 23.6% in FY22, 10-13% since; we assume 16% then 15%', unit: 'Operating profit ÷ revenue (%, Screener basis)', x: [...yrs, ...F.years], series: [{ name: 'Margin', values: [...SA.map(a => a.screenerMargin), ...F.ebitdaMargin.map(r1)], fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly operating profit: ₹474 cr in Q1FY27 after two years near ₹310 cr', unit: 'Operating profit (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net cash: back to about nil after the capex; it builds again on our numbers', unit: 'Cash and investments less borrowings (₹ crore, Screener basis)', x: [...NDY.slice(-4).map(f => 'Mar-' + f.slice(2)), ...F.years], series: [{ name: 'Net cash', values: [...NDY.slice(-4).map(f => -ND[f]), ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (actuals: cash + investments at book − borrowings); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Textile peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: USED.map(shortName), series: [{ name: 'Move', values: USED.map(s => r1(evMove[s])), fmt: 'pct' }], labels: 'all', source: 'Screener.in files of each peer at the NSE close on 30-Sep-2026; set fixed in the Alok Industries report; Welspun Living left out as in the KPR Mill report' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net cash (Sep-27E)', 'Minorities'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs Motilal Oswal's three targets of 2026 and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.date >= '2026').map(s => `MOFSL ${dt(s.date).slice(0, 5)}`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.date >= '2026').map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Motilal Oswal notes of 22-Jun, 1-Aug and 30-Sep-2026 (only the last is standing); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

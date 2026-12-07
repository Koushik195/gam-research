// Waaree Energies report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// modules & cells, US & exports, EPC & new businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in WAAREEENER.ctx.js / ctx2.js. Forecast figures are live tokens.
const X = require('./WAAREEENER.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, MULT, ALT, altTp, epsSep, sectorW, evMULT, EVS, sectorEv, ebSep, evNow, fwdEv, MIN_BOOK, rating, latest, medTp, fwdNow, fwd27, trailPe, fwd, mv, Q1, FROM, streetEps } = X;
const P2 = require('./WAAREEENER.part2'), P3 = require('./WAAREEENER.part3'), P4 = require('./WAAREEENER.part4'), P5 = require('./WAAREEENER.part5'), P6 = require('./WAAREEENER.part6');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const gap = i => { const y = ['FY27E', 'FY28E'][i], g = streetEps(y).map(e => Math.round((1 - F.eps[i] / e) * 100)).sort((a, c) => a - c); return `${g[0]}-${g.at(-1)}%`; };

const cover = {
  headline: 'Waaree Energies: the policy-built leader of Indian solar manufacturing, priced for the rents to fade faster than we think',
  lead: `Waaree Energies is India's largest solar module maker (~26 GW, incl. 1.6 GW in Texas) and is adding 10 GW of cells, 10 GW of wafers, BESS, inverters, transformers, glass and T&D on a ₹31,500 cr programme. FY26 revenue rose 84% to ₹${n0(A.sales[b])} cr at a 22.3% EBITDA margin, helped by India's ALMM rules and US demand for non-Chinese modules. Q1FY27 was a miss: ₹${n0(Q1.adjEbitda)} cr of EBITDA (${Q1.adjEbitdaMargin}%) once a ₹${Q1.usTariffRefund} cr US tariff refund is stripped out, against FY27 guidance of ₹7,000-7,700 cr. The US set final anti-dumping and countervailing duties of ~249% on Indian cells and modules in Sep-2026, and a US Customs (EAPA) case is open. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ${gap(0)} below the brokers that publish EPS on FY27E and ${gap(1)} on FY28E, mainly because we hold FY27 EBITDA below guidance and depreciation triples as the capex is commissioned. Like the street, we value Waaree on **EV/EBITDA**: **${evMult}x** (Waaree's ${n1(EVS.med)}x one-year-forward EV/EBITDA median since Mar-2025, adjusted ${sectorEv >= 0 ? 'up' : 'down'} ${Math.abs(sectorEv).toFixed(1)}% for the peers' move over the same window) on **Sep-28E EBITDA of ₹${n0(ebSep)} cr**, plus net cash, less minorities at book (₹${n0(MIN_BOOK)} cr), gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (10-13x FY28E) has a median target of ₹${n0(medTp)}. Cross-checks: P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}) ₹${n0(mv('pe').value)}; DCF only ₹${n0(dcfR)}, because policy rents fade. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Scale and integration are real', p: `Module output rose from 7.1 GW (FY25) to 12.65 GW (FY26); the order book is ₹${n0(Q1.orderBook)} cr (${Q1.orderBookGW} GW) at 28-Jul-2026, 1.5-2 years of revenue. Cells go from 5.4 GW to 15.4 GW in H2FY27, lifting cell-to-module integration from ~20% to ~65%; ingot-wafers (10 GW, FY28) follow. Integrated module lines earn 35-41% gross margin (company).` },
    { h: 'But the margins are policy rents', p: `DCR modules sell at $0.20-0.25/Wp against $0.13-0.14 for non-DCR; US-made modules add a $0.07/Wp 45X credit. Both depend on rules (ALMM-II from 1-Jun-2026, IRA/FEOC) and both attract capacity: India's ALMM-II cell supply is rising fast. Q1FY27's adjusted 14.4% margin shows the downside when DCR volume, exports and pricing slip together.` },
    { h: 'US: the best market, and the riskiest', p: `36% of the order book is US domestic and 24% exports from India. Final US duties on Indian cells/modules (AD 123%, CVD 126%) push Waaree to Texas (1.6 GW, +2.6 GW coming) and non-Indian cells. The EAPA probe (₹295 cr provided, auditor emphasis of matter) covers exports since 2021.` },
    { h: 'Valuation: cheap on its own history, if earnings hold', p: `At ₹${n0(price)} the stock trades at ${n1(evNow)}x our FY27E EV/EBITDA and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS, below its ${n1(EVS.med)}x forward EV/EBITDA median since Mar-2025; the peers barely moved over the same window. The rule gives ${evMult}x and {{dcf.tp|inr}}; P/E gives a similar ₹${n0(mv('pe').value)}. The upside rests on FY28-29 earnings that depend on cells ramping on time and policy holding; the DCF at ₹${n0(dcfR)} is the warning.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether EBITDA recovers towards ~₹2,000 cr a quarter, as the FY27 guidance needs.',
    'Commissioning of the 10 GW cell line at Unn (H2FY27) and its ALMM-II listing; cell output 1.2 GW in Q2 and 1.5 GW in Q3 as guided.',
    'US: the ITC final injury vote (mid-October 2026) and duty orders; the EAPA outcome; Texas phase II and Arizona start-up and 45X credit monetisation.',
    'QIP of up to ₹10,000 cr (approved); capex phasing of ₹22,000 cr over FY27-29.',
    'ALMM-II implementation after the non-DCR window closes (Dec-2026) and DCR price trends as rivals add cells.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SQ6 = SQ.filter(q => q.pv), ob = SQ.filter(q => q.orderBook);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 13x in five years; +15-24% a year in FY27-29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Quarterly EBITDA margin: 25.5% peak in Q3FY26, 14.4% adjusted in Q1FY27', unit: 'Operating EBITDA margin (%)', x: QL, series: [{ name: 'Reported', values: SQ.map(q => q.opm), fmt: 'pct' }, { name: 'Adjusted (ex US tariff refund)', values: SQ.map(q => q.adjOpm ?? q.opm), fmt: 'pct' }], labels: 'last', min: 10, max: 28, source: 'Screener.in; Emkay (31-Jul-2026) for the Q1FY27 adjustment' },
    ] },
    { pair: [
      { type: 'column', title: 'Solar PV segment EBIT margin fell from 22% to 9% in two quarters', unit: 'Solar PV segment EBIT (% of segment revenue)', x: SQ6.map(q => q.q), series: [{ name: 'PV EBIT margin', values: SQ6.map(q => Math.round(q.pvEbit / q.pv * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Emkay (31-Jul-2026), company segment data' },
      { type: 'column', title: 'Order book: ₹61,500 cr, highest ever', unit: 'Order book (₹ crore)', x: ob.map(q => q.q), series: [{ name: 'Order book', values: ob.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations; Emkay' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹129 in FY26, roughly flat in FY27E as depreciation triples', unit: 'EPS after minorities (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Cell output must triple: 2.3 GW in FY26, 10 GW guided for FY28', unit: 'Cell production (GW)', x: [...SA.filter(a => a.cellProdGW).map(a => a.fy), 'Q1FY27 x4', 'FY28 (guided)'], series: [{ name: 'Cells', values: [...SA.filter(a => a.cellProdGW).map(a => a.cellProdGW), Math.round(Q1.cellProductionGW * 4 * 10) / 10, 10], fmt: 'n1' }], labels: 'all', source: 'Company; Emkay; Q1FY27 call (FY28 guide)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(Math.min(...fwdEv.map(x => x[1])))}-${n1(Math.max(...fwdEv.map(x => x[1])))}x; ${n1(EVS.med)}x median since Mar-2025`, unit: 'EV ÷ next full-year EBITDA (x)', x: fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Since Mar-2025: ${n1(EVS.med)}x` }, { v: evMult, text: `Our target: ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EV incl. minorities at book; reported EBITDA, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and Business Today (May-Jul 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.modules, P3.us, P3.newbiz, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

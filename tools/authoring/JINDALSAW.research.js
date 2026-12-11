// Jindal Saw report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// order book and businesses, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in JINDALSAW.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./JINDALSAW.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, EVS, EVB, evSector, evMULT, ALT, ebSep, epsSep, rating, ST, medTp, tpAt, evAtPrice, peAtPrice } = X;
const P2 = require('./JINDALSAW.part2'), P3 = require('./JINDALSAW.part3'), P4 = require('./JINDALSAW.part4'), P5 = require('./JINDALSAW.part5'), P6 = require('./JINDALSAW.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A pipe maker caught between a closed Gulf and a dry Jal Jeevan Mission, priced for a quick recovery',
  lead: `Jindal Saw makes every kind of large pipe (welded SAW, ductile iron, seamless, stainless) for water, oil and gas lines, mostly in India, with a DI pipe plant in Abu Dhabi and new plants coming in the UAE and Saudi Arabia. Operating EBITDA fell from ₹3,444 cr (FY25) to ₹2,229 cr (FY26) and ₹391 cr in Q1FY27 (8.8% margin) as Indian water-pipe orders slowed and, from March 2026, the MENA conflict stopped all Gulf shipments. The shares nonetheless rose from ~₹167 in early March to ₹${n0(price)} on 30-Sep. We forecast EBITDA of ₹{{F.ebitda.0|num}} / ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr for FY27-29E, below the street. The house rule (own forward EV/EBITDA median since April 2021, ${n1(EVS.med)}x, moved by the ${pc1(evSector)} five-year move of the steel-pipe peers) gives **${evMULT.base}x** Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, less net debt: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The street's median target is ₹${n0(medTp)} (three brokers).`,
  arguments: [
    { h: 'A broad franchise with real assets', p: 'One of the world\'s largest DI pipe makers (580 kt at Samaghogha, 240 kt in Andhra Pradesh, 300 kt in Abu Dhabi), integrated back into iron ore, pellets and blast furnaces; large-diameter SAW line pipe and seamless OCTG with API approval. The standalone order book was 1.78 Mt (US$1.17 bn) at Jun-2026, plus US$188 mn in Abu Dhabi. CARE rates it AA (Stable).' },
    { h: 'The earnings fell before the war, and the war made it worse', p: 'Margins slid from 16.5% (FY25) to 12.4% in Q3FY26 as Indian DI demand slumped and DI capacity went into surplus (management: "some oversupply"). Then the Hormuz closure froze ~30% of the order book (exports, incl. a 0.6 Mt Saudi job-work order) and the API suspension idled seamless. Management guides flat FY27 volumes and only an H2 recovery; utilisation is ~60-65%.' },
    { h: 'More debt for plants everyone is building', p: 'Term debt is guided from ~₹500 cr to ~₹3,500 cr to build a ~US$300 mn Abu Dhabi seamless plant (FY29) and a 51% Saudi SAW JV, in a region where Welspun, EPIC and others are adding capacity. Net debt on our basis is ₹4,043 cr (Mar-2026). Governance is family-run, the Group CEO stepped down in July 2025, and a related party converted ₹400 cr of loans into Jindal ITF shares in 2025 (outside holders now own 43.6% of ITF and its NTPC claim).' },
    { h: `Valuation: the rule says ${rating}`, p: `At ₹${n0(price)} the stock trades at ${n1(evAtPrice)}x our Sep-28E EBITDA and ${n1(peAtPrice)}x Sep-28E EPS, against a ${n1(EVS.med)}x median forward EV/EBITDA since 2021. ${evMULT.base}x gives {{dcf.tp|inr}}; P/E (cross-check) ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. The market is pricing a fast return to FY24-25 earnings; on the since-April-2025 window the method gives ~₹${n0(tpAt(ALT.postBreak))} (flagged), and the street ₹198-347.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether Q2 is "similar" to Q1 as guided, and any MENA shipments.',
    'Re-opening of Gulf shipping: release of the 0.6 Mt Saudi job-work order and ~30-40 kt of finished pipe waiting to ship.',
    'Jal Jeevan Mission 2.0 fund releases to states; DI pipe pricing.',
    'Seamless utilisation after the API reinstatement (management: 70-80 kt a quarter from Q3FY27).',
    'Delhi High Court division-bench order in Jindal ITF v NTPC (award ₹1,891 cr plus interest; order reserved).',
    'Financial closure of the Abu Dhabi seamless and Saudi SAW projects; final project costs.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = ST.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹3,444 cr (FY25) to ₹2,229 cr (FY26)', unit: 'EBITDA excl. other income (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Operating EBITDA', values: SA.map(a => a.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Operating margin by quarter: 16-18% in FY25, 8.8% in Q1FY27', unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.screenerEbitda / q.sales * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Pipe sales volume: 400-434 kt a quarter in FY25, 293-387 kt in FY26', unit: 'Standalone sales (kt, incl. pig iron and job work)', x: QL.slice(0, 8), series: [{ name: 'Pipes', values: SQ.slice(0, 8).map(q => q.pipeKt), fmt: 'num' }, { name: 'Pellets', values: SQ.slice(0, 8).map(q => q.pelletKt), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY25 to Q4FY26). Q1FY27 sales not disclosed in our sources (production 371 kt)' },
      { type: 'column', title: 'Order book in tonnes stayed high: the problem is shipping, not orders', unit: 'Standalone pipe order book (million tonnes)', x: Object.keys(X.SG.orderBookMt).filter(k => k[0] !== '_'), series: [{ name: 'Order book', values: Object.entries(X.SG.orderBookMt).filter(([k]) => k[0] !== '_').map(([, v]) => v), fmt: 'n2' }], labels: 'all', source: 'Q4FY26 and Q3FY26 presentations; Q1FY27 call. From Sep-25 includes a ~0.61 Mt Saudi job-work order, on hold since Mar-2026' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹27 at the peak, ₹15 in FY26, ~₹{{F.eps.0|n1}} in FY27E', unit: 'EPS to owners (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(X.epsR[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (split-adjusted); GAM estimates' },
      { type: 'line', title: `Forward EV/EBITDA: 2-5x at the peak, 8-10x now; median ${n1(EVS.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median ${n1(EVS.med)}x` }, { v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point); EV with year-end net debt; actual EBITDA, GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'The share price rose ~66% from March to September 2026 while profit fell', unit: '₹ per share (weekly close)', x: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[0]), series: [{ name: 'Jindal Saw', values: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', source: 'Screener.in weekly prices to 30-Sep-2026 (split-adjusted)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest target per broker on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes Dec-2025 to Apr-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// JSW Infrastructure report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, ports, logistics, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in JSWINFRA.ctx.js (+ ctx2.js); forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./JSWINFRA.ctx');
const { F, V, A, SA, QS, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdEv27, fwdPe, evRows, ST, nd27Qip, ebSep, pc2, C, SEGK, yr } = X;
const P2 = require('./JSWINFRA.part2'), P3 = require('./JSWINFRA.part3'), P4 = require('./JSWINFRA.part4'), P5 = require('./JSWINFRA.part5'), P6 = require('./JSWINFRA.part6');
const Q = C.q1fy27, G = C.guidance;
const segName = { port: 'Port operations', log: 'Logistics' };
const hk = { port: 'portEbitda', log: 'logEbitda' };

const cover = {
  headline: `A JSW Steel-anchored port platform about to double its EBITDA; the price already pays for it: ${rating}`,
  lead: `JSW Infrastructure runs ${C.business.capacityMtpa} mtpa of ports and terminals, half of whose cargo comes from the JSW group, and a fast-growing rail and container logistics arm. Q1FY27 EBITDA rose ${n0((Q.ebitda / Q.ebitdaPrev - 1) * 100)}% to ₹${n0(Q.ebitda)} cr despite the near-shutdown of its Fujairah terminal; a ₹7,503 cr QIP in June left it with net cash of ₹${n0(Q.netCash)} cr to fund ~₹16,500 cr of capex over FY27-28. Three projects due by Mar-2027 take our EBITDA from ₹${n0(F.ebitda[0])} cr (FY27E) to ₹${n0(F.ebitda[1])} cr (FY28E), a little below guidance. The street values the stock on EV/EBITDA; its own forward median since Jun-2024 is ${n1(OWN.med)}x and the infrastructure-asset set trades ${pc2(sectorMv)} against its medians over the same window, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27Qip)} cr (after the QIP cash) and minorities: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) is close. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Sticky cargo, by design', p: `Jaigarh and Dharamtar sit next to JSW Steel's Dolvi plant; Paradip and Ennore serve its Odisha and southern plants. JSW Steel paid ₹${n0(yr('FY26').jswSteelRev)} cr (${n0(yr('FY26').jswSteelRev / yr('FY26').sales * 100)}%) of FY26 revenue and the group gave 52% of cargo. Group cargo is low-risk volume; the price of it is dependence on one customer group and related-party deals.` },
    { h: 'FY28 is a step change, not a trend', p: `The slurry pipeline (30 mtpa, take-or-pay with JSW Steel), Jatadhar (30 mtpa) and the 36 mtpa Jaigarh/Dharamtar expansion are all due by Mar-2027. Guidance is ~₹${n0(G.fy27.ebitda)} cr of EBITDA in FY27 and ~₹${n0(G.fy28.ebitda)} cr in FY28; we take ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} cr. A slip of a few months moves FY28 a lot (Keni has already slipped a year).` },
    { h: 'Logistics: fast growth, unproven returns', p: `Logistics revenue rose ${n0((Q.logRev / Q.logRevPrev - 1) * 100)}% to ₹${n0(Q.logRev)} cr in Q1FY27 (Navkar plus 25 rakes bought from a promoter company for ₹1,210 cr); the rake fleet goes from 42 to 80+ by Feb-2027 and 250 in 2-3 years. The 30.8% Q1 margin is flattered by net revenue booking on rakes (~25% gross, CFO).` },
    { h: 'Valuation: fair on the house rule', p: `At ₹${n0(price)} the stock trades at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA (after the QIP cash) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)} (before the QIP cash). The growth is real, but it is in the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (net rake revenue, one-offs, QIP outside the model\'s base)', v: 'AMBER' },
    { k: 'Governance (promoter-group customer and asset sales to the company)', v: 'AMBER' },
    { k: 'Predictability (Mar-2027 project timing, Fujairah)', v: 'AMBER' },
    { k: 'Earnings momentum (EPS flat in FY27E, then up)', v: 'AMBER' },
    { k: 'Competitive position (anchored cargo, contestable third-party)', v: 'GREEN' },
    { k: 'Valuation (close to fair on the rule and the street)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Fujairah restart and the insurance claim (resolution expected by end-October, per the July call).',
    'Commissioning of the slurry pipeline, Jatadhar and the Jaigarh/Dharamtar expansion (all targeted by Mar-2027).',
    'Rake deliveries: 40 ordered in Apr-2026, due by Jan/Feb-2027.',
    'Concession signing at Murbe (expected within 2-3 months of the July call) and Oman; Keni environment clearance.',
    'Acquisitions: NCR Rail bid "at the fag end of closure" and NCLT logistics assets (July call).',
    'JSW Steel\'s Dolvi and Odisha expansion timing.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segE = k => [...['FY25', 'FY26'].map(f => yr(f)[hk[k]]), ...F.seg[k].adjEbitda.map(Math.round)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Cargo: 93 MMT (FY23) to 122 MMT (FY26)', unit: 'Cargo handled incl. UAE (MMT)', x: SA.map(a => a.fy), series: [{ name: 'MMT', values: SA.map(a => a.cargo), fmt: 'n1' }], labels: 'all', source: 'Company presentations' },
      { type: 'stacked', title: 'EBITDA by segment: ports carry the group; FY28E is the step up', unit: 'EBITDA (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: SEGK.map(k => ({ name: segName[k], values: segE(k), fmt: 'num' })), labels: 'none', source: 'Company segment disclosure (FY25 ports derived); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹581 cr (Q1FY26) to ₹674 cr (Q1FY27)', unit: 'Operating EBITDA (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.coEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Net debt (model, before the QIP cash): rises with ~₹22,500 cr of capex', unit: 'Net debt (₹ crore; FY27-29E excl. the ₹6,555 cr QIP)', x: ['Mar-24', 'Mar-25', 'Mar-26', ...F.years], series: [{ name: 'Net debt', values: [...[3, 2, 1].map(j => A.netDebt[A.labels.length - j]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates. Subtract ₹6,555 cr for the QIP cash.' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Jun-2024: median ${n1(OWN.med)}x, ${n1(evRows[evRows.length - 1].m)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Infrastructure-asset peers' EV/EBITDA vs their medians since Jun-2024: median ${pc2(sectorMv)}`, unit: '% vs own median since 1-Jun-2024 (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (set from the Adani Ports report; GMR Airports excluded)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*\)/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ports, P3.logistics, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

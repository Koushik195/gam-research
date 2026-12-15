// Tata Power report, part B: cover, the story in charts, and the merger of part2-7 (business, history, industry,
// Mundra, renewables, T&D, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// risks, glossary, statement notes). Shared inputs in TATAPOWER.ctx.js / ctx2.js; forecast and valuation figures are
// live tokens ({{...}}) or read from the model, so they follow assumptions.json.
const X = require('./TATAPOWER.ctx');
const { F, V, AS, A25, A26, Q1, Q1P, n0, n1, price, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, SP, evRows, ST, segE, nBuy, nSell, EXTRA } = X;
const P2 = require('./TATAPOWER.part2'), P3 = require('./TATAPOWER.part3'), P4 = require('./TATAPOWER.part4'), P5 = require('./TATAPOWER.part5'), P6 = require('./TATAPOWER.part6'), P7 = require('./TATAPOWER.part7');
const CL = [['thermal', 'Thermal, coal & hydro', 'thEbitda'], ['re', 'Renewables', 'reEbitda'], ['td', 'Transmission & distribution', 'tdEbitda'], ['oth', 'Others (net of eliminations)', 'othNetEbitda']];
const nd = F.treasury.map(t => Math.round(-t));
const upTxt = `${V.upside >= 0 ? '+' : '−'}${Math.abs(V.upside).toFixed(1)}%`;
const K = X.SG.kpi;
const SHORT = [[/^Thermal/, 'Thermal, coal & hydro'], [/^Renewables/, 'Renewables (TPREL)'], [/^Transmission/, 'T&D'], [/^Others/, 'Others'], [/other income/i, 'Less: other & regulatory income'], [/net debt/i, 'Less: net debt (Sep-27E)'], [/pumped/i, 'Add: PSP & Bhutan (book)'], [/minorities/i, 'Less: minorities (book)']];

const cover = {
  headline: `Four businesses, one fair price: regulated wires and plants, a renewables build-out, a protected solar factory and a fixed Mundra; ${rating}`,
  lead: `Tata Power earns about half its EBITDA from regulated businesses (Odisha, Delhi and Mumbai distribution, Mumbai transmission, regulated plants), over a third from renewables and its 4.3 GW cell and module plant, and about a tenth from Mundra (FY27E). Mundra's losses ended with a cost-plus contract in Mar-2026, and Q1FY27 profit to owners rose 11%. But the growth plan (₹25,000 cr of capex in FY27) is debt-funded, a quarter of profit belongs to minorities, and the solar factory's margins rest on protection. We value every cluster at ${MULT.base}x Sep-28E EBITDA, the stock's own median, for a target of ₹${n0(V.tp)} (${upTxt}): ${rating}.`,
  arguments: [
    { h: 'The regulated half is dependable, and growing ~8-10% a year', p: `Regulated equity rose from ₹13,697 cr to ₹15,178 cr in the year to Jun-2026; Odisha's losses fell to 15.5% in FY26 and its EBITDA rose to ₹${n0(A26.odEbitda)} cr; Mumbai transmission has ~₹10,000 cr of approved capex over five years. T&D EBITDA was ₹${n0(A26.tdEbitda)} cr in FY26; we forecast ₹${segE('td').map(n0).join(' / ')} cr for FY27-29E.` },
    { h: 'Renewables carry the growth, at mixed quality', p: `RE generation (${n1(K.reCapacityMwJun26 / 1000)} GW) grows only as fast as projects are commissioned (226 MW in Q1 against 2.5-2.7 GW guided); TP Solar earned a 25% margin in Q1FY27 behind ALMM and DCR rules; rooftop is a real franchise. We take renewables EBITDA from ₹${n0(A26.reEbitda)} cr to ₹${n0(segE('re')[2])} cr by FY29E with manufacturing margins falling to ~18%.` },
    { h: 'Profit grows slower than EBITDA; debt rises', p: `Each ₹24,000 cr year of capex adds ~₹900 cr of depreciation and ~₹700-800 cr of interest before the new assets earn in full: our EPS is ₹${F.eps.map(v => v.toFixed(1)).join(' / ')} for FY27-29E (PL ₹13.8 / 15.3; MOSL ₹15.5 / 20.1) and net debt (Screener basis) rises to ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E. The FY30 aspiration (EBITDA ₹30,000 cr, PAT ₹10,000 cr) is well above what we can model.` },
    { h: 'Valuation: the street\'s method, the stock\'s own multiple', p: `Every broker that discloses a method uses a sum of the parts. We apply ${MULT.base}x (own forward EV/EBITDA median since Apr-2021, ${n1(OWN.med)}x, × the Power peers' ${X.pc2(sectorMv)} move) to every cluster, deduct net debt once and minorities at book: ₹${n0(V.tp)}, against a street median of ₹${n0(medTp)} (${nBuy} buys, ${nSell} sells). The stock trades at ${n1(fwdEvNow)}x FY28E EBITDA. The street's 12-13x for renewables would give ₹${n0(EXTRA[2].tp)}; minorities at value ₹${n0(EXTRA[0].tp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (regulatory income, JV share, one-offs)', v: 'AMBER' },
    { k: 'Governance (Tata group; minorities take ~26% of profit)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 owners\' profit +11%)', v: 'GREEN' },
    { k: 'Balance sheet (3.4x net debt/EBITDA, rising)', v: 'AMBER' },
    { k: 'Valuation (at its own median)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): RE additions (800-900 MW planned for Q2) and Mundra\'s first half under the SPPA.',
    'Mundra: approvals of the SPPA by Maharashtra, Punjab, Haryana and Rajasthan (expected Aug-Sep 2026 on the Q1 call; not confirmed by 30-Sep).',
    'RE commissioning against the 2.5-2.7 GW FY27 target; TP Solar margins as external cell sales wind down.',
    'Regulatory orders in Delhi and Odisha (recovery of ₹10,790 cr of regulatory assets; Odisha loss trajectory).',
    'Funding the ₹25,000 cr FY27 capex: leverage vs 3.4x net debt/EBITDA; any new equity at TPREL.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'EBITDA by cluster: T&D and renewables do the lifting', unit: 'Cluster EBITDA, company basis incl. other income (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: CL.map(([k, name, f]) => ({ name, values: [A25[f], A26[f], ...segE(k).map(Math.round)], fmt: 'num' })), labels: 'none', source: 'Q4FY26 presentation; GAM FY27-29E. FY26 thermal hit by Mundra\'s nine-month shutdown.' },
      { type: 'column', title: 'Q1FY27 vs Q1FY26: Mundra back, the factory doubled', unit: 'EBITDA (₹ crore)', x: ['Mundra & coal', 'RE generation', 'TP Solar', 'Odisha', 'Delhi', 'Mumbai trans.'], series: [{ name: 'Q1FY26', values: [Q1P.mundraEbitda, Q1P.regenEbitda, Q1P.mfgEbitda, Q1P.odEbitda, Q1P.dlEbitda, Q1P.mtEbitda], fmt: 'num' }, { name: 'Q1FY27', values: [Q1.mundraEbitda, Q1.regenEbitda, Q1.mfgEbitda, Q1.odEbitda, Q1.dlEbitda, Q1.mtEbitda], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Owners\' profit jumps in FY27E as Mundra returns, then grows ~4-5% a year', unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'EBITDA (Screener basis)', values: [13271, ...F.ebitda.map(Math.round)], fmt: 'num' }, { name: 'Net profit (owners)', values: [3747, ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (FY26); GAM FY27-29E' },
      { type: 'column', title: 'Net debt: rising with ₹24,000 cr a year of capex', unit: 'Net debt, Screener basis (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [2024, 2025, 2026].map(y => Math.round(X.bsBy[y].debt - X.bsBy[y].cash - X.bsBy[y].inv)).concat(nd), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM model (borrowings incl. leases less cash and investments)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(OWN.med)}x since Apr-2021; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in; GAM' },
      { type: 'column', title: 'TP Solar: protected margins we expect to fall', unit: 'EBITDA margin (%)', x: ['FY25', 'FY26', 'Q1FY27', ...F.years], series: [{ name: 'TP Solar EBITDA margin', values: [Math.round(A25.mfgEbitda / A25.mfgRev * 1000) / 10, Math.round(A26.mfgEbitda / A26.mfgRev * 1000) / 10, K.mfgMarginQ1, ...AS.segBuild.re.mfgEbitda.map((e, i) => Math.round(e / AS.segBuild.re.mfgRev[i] * 1000) / 10)], fmt: 'pct' }], labels: 'all', source: 'Company presentations; GAM FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: SP.map(p => SHORT.find(([re]) => re.test(p.name))?.[1] || p.name), series: [{ name: '₹/share', values: SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Clusters at ${MULT.base}x Sep-28E EBITDA; net debt at Sep-27E; minorities at book.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, text: `CMP ₹${n0(price)}` }], source: 'Broker notes and press reports as cited (standing on 30-Sep-2026); GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.mundra, P3.renewables, P3.td, P4.growth, P4.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P6.street, P6.valuation, P7.risks, p.statements, P7.glossary],
  statementNotes: P7.statementNotes,
};

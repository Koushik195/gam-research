// JSW Steel report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, steel economics, overseas/JVs, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in JSWSTEEL.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JSWSTEEL.ctx');
const { F, V, A, SA, SG, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, adjSep, fwdEvNow, fwdPe, SP, evRows, ST, Q1, PF, JVADJ, shares } = X;
const P2 = require('./JSWSTEEL.part2'), P3 = require('./JSWSTEEL.part3'), P4 = require('./JSWSTEEL.part4'), P5 = require('./JSWSTEEL.part5'), P6 = require('./JSWSTEEL.part6');
const ps = name => SP.find(p => p.name.startsWith(name))?.perShare || 0;
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const cover = {
  headline: 'The best-placed grower in Indian steel, priced for a spread that is near its high: HOLD',
  lead: `JSW Steel is India's largest steelmaker: 29.6 MT sold in FY26, ~32 MTPA in India outside its joint ventures, going to 50 MTPA by FY30-31. In March 2026 it moved Bhushan Power & Steel into a 50:50 joint venture with JFE, booked an ₹18,051 cr gain and cut net debt to ₹46,157 cr (1.46x EBITDA). Q1FY27 EBITDA was ₹${n0(Q1.adjEbitdaPerT)} a tonne, a level last seen in FY22, helped by a safeguard duty on imports and HRC at a multi-year high. We assume it eases to ₹12,000-12,500 in FY28-29E as the duty steps down and capacity arrives. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(adjSep)} cr (the stock's own forward median of ${n1(OWN.med)}x, with steel peers ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}% vs their five-year medians), less net debt and minorities, plus the JFE stake at JFE's price less 20%, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) uses 7.8-9.5x on ~11% more EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume growth is real and mostly in JSW\'s hands', p: `Sales are guided at 28.6 MT for FY27 (6.25 MT in Q1) and we forecast ${n1(bld[1].vol)} MT and ${n1(bld[2].vol)} MT for FY28-29E as Vijayanagar BF-3 (lit Jun-2026) and Dolvi Phase-III (10→15 MTPA by Sep-2027) fill. JVML and Utkal (5 MTPA each) follow by FY30. India's demand grows 7-9% a year; JSW is taking share.` },
    { h: 'The margin is borrowed from the cycle and trade policy', p: `EBITDA per tonne ran ₹8,000-21,500 over FY20-26 (₹${n0(PF.adjEbitdaPerT)} pro forma FY26) and ₹${n0(Q1.adjEbitdaPerT)} in Q1FY27. The safeguard duty steps down to 11.5% in Apr-2027 and 11% in Apr-2028, India was a net importer again in Q1, and JSW buys almost all its coking coal. Each ₹1,000/t is ~₹${n0(1000 * bld[1].vol / 10 * MULT.base / shares)} a share.` },
    { h: 'The JFE deal fixed the balance sheet and left value off it', p: `BPSL's plant went to a JV at an equity value of ₹31,500 cr for 100%. JSW's 41.3% look-through (via 82.65%-owned Piombino) is carried at nil; we add ₹${n0(JVADJ.base)} cr (₹${n0(JVADJ.base / shares)} a share) after a 20% discount. Net debt is ~₹46,000 cr; capex rises to ₹23,000-30,000 cr a year, so free cash flow stays thin: ₹${F.fcf.map(v => (v < 0 ? '−' : '') + n0(Math.abs(v))).join(' / ')} cr in FY27-29E.` },
    { h: 'Valuation: fair for the base case, not for the bear', p: `At ₹${n0(price)} the stock is ${n1(fwdEvNow)}x FY28E EBITDA (own forward median ${n1(OWN.med)}x) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; the DCF (₹${n0(mv('dcf').value)}) says cash flows alone do not support the price. A return to FY23/FY25 spreads gives {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (BPSL gain, deferred gain, FX)', v: 'AMBER' },
    { k: 'Governance (related parties, promoter-group mergers)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA per tonne with HRC at ~₹58,000-62,000/t against coking coal up US$12-15/t; volumes after the BF-3 ramp-up.',
    'Trade policy: the anti-dumping probe on HR coil from China, Japan and Russia (opened Jun-2026); the safeguard duty steps down to 11.5% on 21-Apr-2027.',
    'Dolvi Phase-III (10→15 MTPA) commissioning by Sep-2027; Utkal pellet plants by FY28.',
    'NCLT sanction of the Piombino merger (~6.54 cr new shares to a promoter entity) and approvals for the BMM Ispat merger.',
    'Any use of the ₹7,000 cr QIP approval; JSW One Platforms IPO (JSW may sell up to ₹811 cr).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QS = SG.quarterly;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ₹8,000 in bad years, ₹21,500 at the peak, ₹15,000 in Q1FY27', unit: 'Adjusted EBITDA per tonne sold (₹)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹ per tonne', values: [...yrs.map(f => EPT[f]), Q1.adjEbitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year summary; presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Sales volume: 14.9 MT (FY20) → 34.5 MT (FY29E)', unit: 'Consolidated steel sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; FY27E guidance; GAM estimates. FY27E excludes BPSL (26.55 MT pro forma in FY26).' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly adjusted EBITDA: ₹5,400 cr (Q3FY25) to ₹9,700 cr (Q4FY26)', unit: 'Adjusted EBITDA (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.adjEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q1FY27 excludes BPSL)' },
      { type: 'column', title: 'Net debt after investments: lowest in five years after the JFE deal', unit: 'Net debt (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [A.netDebt[A.labels.length - 4], A.netDebt[A.labels.length - 3], A.netDebt[A.labels.length - 2], A.netDebt[A.labels.length - 1] - 7875, ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates. Mar-26 net of the ₹7,875 cr JFE CCD receivable (cashed Jun-2026).' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex steps up: ₹23,000-30,000 cr a year', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Steel operations', 'FX / other items', 'Net debt (Sep-27E)', 'JFE JV (41.3%)', 'JSW Energy revaluation', 'Minorities'], series: [{ name: '₹/share', values: ['Steel operations', 'Less: FX', 'Less: net debt', 'JSW JFE', 'Listed stake', 'Less: minorities'].map(nm => Math.round(ps(nm))), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.steel, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

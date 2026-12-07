// UltraTech report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, cement economics, acquired plants and other assets, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in ULTRACEMCO.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./ULTRACEMCO.ctx');
const { F, V, A, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, shares, nd27, ebSep, pc1, D } = X;
const P2 = require('./ULTRACEMCO.part2'), P3 = require('./ULTRACEMCO.part3'), P4 = require('./ULTRACEMCO.part4'), P5 = require('./ULTRACEMCO.part5'), P6 = require('./ULTRACEMCO.part6');
const yrs = SA.map(a => a.fy);
const CONS = D.street.consensus;

const cover = {
  headline: `India's best cement franchise at a fair price once the sector's de-rating is counted: ${rating}`,
  lead: `UltraTech sold ${n1(SA[SA.length - 1].salesMt)} MT of cement in FY26 from 200 MTPA in India (~30% of the market) and is building to ~235 MTPA by Mar-2028. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis) through a fuel shock; we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E as India Cements and Kesoram close their gap. The street values cement on EV/EBITDA; UltraTech's own forward median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians (EV/EBITDA), so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr and minorities: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}; consensus mean ₹${n0(CONS.mean)}, ${CONS.buy} of ${CONS.n} Buy) uses 17-20x on similar EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The volume engine is real', p: `Sales grew from 86.4 MT (FY21) to 154.3 MT (FY26), partly by acquisition (India Cements, Kesoram); Q1FY27 domestic grey volume +13.1% against an industry at ~7-8%. Capacity rises 37 MTPA in FY27-28, all limestone secured, funded from cash flow (~₹10,000 cr a year of capex). We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E.` },
    { h: 'Margins are steady, not rising', p: `EBITDA per tonne has stayed in a ₹924-1,339 band for six years (Screener basis). The acquired plants are the lever (India Cements ₹603/t in Q1FY27 vs a ₹1,000 target from Q4FY28), but the industry adds ~100 MTPA over FY27-28 and prices rise only with costs. Our FY28E EBITDA (₹${n0(bld[1].ebitda)} cr) matches the Bloomberg consensus (₹${n0(CONS.bloombergFY28EEbitda)} cr).` },
    { h: 'Returns are good, not great', p: `ROCE 11-15% in FY22-26 (Screener) and ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E on our numbers: a little above the cost of capital, because the company must keep building and buying to hold share. The FY26 dividend of ₹240 a share (₹7,072 cr) shows cash generation; it also lifts net debt in FY27.` },
    { h: 'Valuation: the market already pays a premium for quality', p: `At ₹${n0(price)} UltraTech trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS: below its own history, but the whole sector has de-rated more. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Without the sector move (the stock's own median, ${n1(OWN.med)}x) the value would be ~₹${n0(Math.round((ebSep * Math.round(OWN.med * 2) / 2 - nd27 - X.NCI + X.STAR.adj.base) / shares / 10) * 10)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (acquisitions, tolling, small one-offs)', v: 'GREEN' },
    { k: 'Governance (group company, related-party tolling)', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (sector de-rating vs street multiples)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the guided ₹130-140/t cost increase shows up, and whether prices held through the monsoon.',
    'Fuel: petcoke and coal prices as the West Asia conflict evolves; management expects H2 costs to be lower.',
    'India Cements: EBITDA per tonne on the way to ₹1,000 (Q4FY28); a merger into UltraTech after the capex and land sales.',
    'Cables and wires launch in Oct-Dec 2026 (₹1,800 cr investment).',
    'Capacity: 212.7 MTPA in India by Mar-2027; the plan beyond 240 MTPA; any acquisition.',
    'MD handover: Jayant Dua takes over from K. C. Jhanwar on 1-Jan-2027.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 86 MT (FY21) → 201 MT (FY29E)', unit: 'Consolidated sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24, FY26 (MD&A); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: a ₹924-1,339 band; we assume a modest step up', unit: '₹ per tonne (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹3,100 cr (monsoon quarter) to ₹5,600 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt jumps with the FY26 dividend, then falls', unit: 'Net debt (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [A.netDebt[A.labels.length - 4], A.netDebt[A.labels.length - 3], A.netDebt[A.labels.length - 2], A.netDebt[A.labels.length - 1], ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (excluding UltraTech, Ambuja, ACC, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`Cement EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Star Cement stake', 'Minorities (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

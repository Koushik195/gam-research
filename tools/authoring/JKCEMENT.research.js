// JK Cement report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, grey cement economics, white cement / putty / paints / UAE, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in JKCEMENT.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JKCEMENT.ctx');
const { F, V, A, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, C, atMult, half } = X;
const P2 = require('./JKCEMENT.part2'), P3 = require('./JKCEMENT.part3'), P4 = require('./JKCEMENT.part4'), P5 = require('./JKCEMENT.part5'), P6 = require('./JKCEMENT.part6');
const yrs = SA.map(a => a.fy);
const ND = C.netDebtHistory;

const cover = {
  headline: `A well-run grower with a white-cement niche, but the price already assumes the street's margin recovery and a multiple the sector no longer gets: ${rating}`,
  lead: `JK Cement sold ${n1(X.A26.salesMt)} MT of grey and white cement in FY26 (+16%) from 32.3 MTPA of grey capacity, building to 40 MTPA by H1FY28. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis); we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E, below the street. The street values cement on EV/EBITDA; JK's own forward median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}, ${ST.filter(s => /Buy|Add|Accum/.test(s.rating)).length} of ${ST.length} positive) uses 15-19x on higher EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume growth is real and funded by building, not buying', p: `Grey capacity went from 14.7 MTPA (Mar-21) to 32.3 MTPA (Mar-26); grey volume grew 19% in Q1FY27 on the new Central India plants. Jaisalmer, Bikaner and Bhatinda (7 MTPA) arrive in H1FY28; 50 MTPA is the FY30 aim. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E.` },
    { h: 'The niche is white cement and putty', p: `White cement, putty and paints were ₹3,216 cr of FY26 net sales (24%) in a near-duopoly with UltraTech's Birla White. Margins are not disclosed and management says they have been falling with competition; Q1FY27 got a temporary lift from fewer UAE imports. Paints (₹380 cr, ₹40 cr+ loss in FY26) reached break-even in Q1FY27.` },
    { h: 'Margins are the swing factor, and our numbers are below the street', p: `EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25 and ₹${n0(EPT.FY26)} in FY26; Q2FY27 costs rise ~₹150/t and new supply lands in Rajasthan and Central India just as JK's own plants do. Our FY28E EBITDA (₹${n0(bld[1].ebitda)} cr) is 11-16% below ICICI Direct and PL, close to BOBCAPS.` },
    { h: 'Valuation: priced for recovery', p: `At ₹${n0(price)} JK trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, about its own history: JK has barely de-rated (its trailing EV/EBITDA is ${pc1(X.evMove.JKCEMENT)} vs its five-year median) while the sector fell ${pc1(sectorMv)}. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Without the sector move (own median ${n1(OWN.med)}x → ${half(OWN.med)}x) the value would be ~₹${n0(atMult(half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (incentive income, restatements, small one-offs)', v: 'GREEN' },
    { k: 'Governance (family-controlled, small related parties)', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet (net debt ~1.8-2x EBITDA through FY28)', v: 'AMBER' },
    { k: 'Valuation (no de-rating vs own history; sector de-rated)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the guided ~₹150/t cost increase shows up, and whether prices held through the monsoon.',
    'Fuel: petcoke prices after the West Asia conflict; management expects Q2 to be the peak.',
    'Jaisalmer, Bikaner and Bhatinda commissioning (H1FY28) and the pricing response in Rajasthan.',
    'Board approval of the next leg to 50 MTPA (management: around Q4FY27) and its cost.',
    'Paints at break-even for the full year (₹500-550 cr revenue guided); white cement volumes as UAE imports return.',
    'Dalmia\'s ex-Jaypee plants supplying Central India from Q3FY27.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 11 MT (FY21) → 32 MT (FY29E)', unit: 'Sales volume, grey + white (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => Math.round(r.vol * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24 (standalone, FY21-24); Q4FY26 presentation (consolidated, FY25-26); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: ~₹1,000 for two years; we assume a modest recovery', unit: '₹ per tonne (Screener basis; FY21-24 on standalone volume)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹450-690 cr, lowest in the monsoon quarter', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt climbs with the North expansion', unit: 'Net debt (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [ND.FY23, ND.FY24, ND.FY25, ND.FY26, ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR capital-management notes (actuals); GAM estimates (model basis, unquoted investments inside)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices; AR net debt; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}; JK ${pc1(X.evMove.JKCEMENT)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'JK Cement (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.JKCEMENT * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'JK Cement (not in set)', source: 'Screener.in; GAM (set excludes JK Cement, Ambuja, ACC, Orient, India Cements; includes UltraTech)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Minorities (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.grey, P3.white, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

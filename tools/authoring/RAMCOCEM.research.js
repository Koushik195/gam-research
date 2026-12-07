// Ramco Cements report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, cement economics, construction chemicals / power / group stakes, moat, Q1FY27, earnings quality,
// ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in
// RAMCOCEM.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./RAMCOCEM.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, OWN_XWEAK, MULT, sectorMv, rating, medTp, medPost, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, atMult, half, k, STK } = X;
const P2 = require('./RAMCOCEM.part2'), P3 = require('./RAMCOCEM.part3'), P4 = require('./RAMCOCEM.part4'), P5 = require('./RAMCOCEM.part5'), P6 = require('./RAMCOCEM.part6');
const yrs = SA.map(a => a.fy);
const xw = atMult(half(OWN_XWEAK * k));

const cover = {
  headline: `A southern franchise priced near the bottom of its own range, with the limestone tax gone and new capacity arriving; on the house rule, ${rating}, but the case rests on a margin recovery the company has not delivered for four years`,
  lead: `Ramco sold ${n1(X.A26.salesMt)} MT of cement and dry-mix products in FY26 from 26.4 MTPA, rising to ~31 MTPA by Mar-2027. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis), half of FY21's ₹${n0(EPT.FY21)}; we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E, in line with the street. The street values cement on EV/EBITDA; Ramco's own forward median since Apr-2021 is ${n1(OWN.med)}x, and listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr, plus the listed group stakes at market less 20%: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}; three Sells, four Holds, one Buy) pays 10-14.5x. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Capacity is arriving; demand has to absorb it', p: `Cement capacity went from 19.4 MTPA (Mar-21) to 26.4 MTPA (Mar-26) and reaches ~31.1 MTPA by Mar-27 (Kolimigundla Line II, debottlenecking); a Karnataka greenfield is being prepared. Volume grew 12% in Q1FY27. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E (~70-75% utilisation).` },
    { h: 'Margins are the whole story, and they have been poor', p: `EBITDA per tonne fell from ₹${n0(EPT.FY21)} (FY21) to ₹${n0(EPT.FY25)} (FY25) as southern prices fell and costs rose; ₹${n0(EPT.FY26)} in FY26. Two things help now: Tamil Nadu's ₹160/t limestone levy (~₹150 cr a year, ~₹85 per tonne of cement) stopped on 22-Aug-2026, and southern prices rose ₹11 a bag in September. We assume ₹${n0(bld[1].ept)}/t in FY28E, the street's ₹759-900.` },
    { h: 'The balance sheet was mended by selling assets, not by earning', p: `Net debt fell from ₹4,481 cr (Mar-25) to ₹3,664 cr (Mar-26, 2.5x EBITDA) because ₹1,098 cr of non-core land and ₹327 cr of Ramco Industries shares (sold to promoter-group companies) were sold; only ~₹126 cr of saleable assets remain. Reported FY26 profit of ₹699 cr was ₹260 cr before those gains. ROCE has been 5-9% since FY22.` },
    { h: 'Valuation: cheap against its own history, but that history is flattered', p: `At ₹${n0(price)} Ramco trades at ${n1(fwdEvNow)}x FY28E EBITDA, below its own forward median (${n1(OWN.med)}x). The rule keeps FY23-FY25 (EBITDA 21-24% below the peak, short of the half-of-peak trough line), when weak EBITDA pushed the multiple to 20-22x. Without those forward years the median is ${n1(OWN_XWEAK)}x and the value ~₹${n0(xw)} (HOLD). Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}, both below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (profit inflated by land and share-sale gains in FY25-26)', v: 'AMBER' },
    { k: 'Governance (group cross-holdings; Ramco Industries stake sold to the promoter group; MD pay +129%)', v: 'AMBER' },
    { k: 'Earnings momentum (Q1 EBITDA −23%; limestone levy gone from Aug)', v: 'AMBER' },
    { k: 'Balance sheet (net debt 2.5x EBITDA; asset-sale lever nearly used up)', v: 'AMBER' },
    { k: 'Valuation (below own median; DCF and P/E below the price)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with part of the limestone-levy relief and the peak fuel cost.',
    'Whether September\'s southern price rise (+₹11 a bag, Centrum) holds into the October-December season.',
    'Commissioning of Kolimigundla Line II clinker and the RR Nagar / Jayanthipuram debottlenecking (to ~31.1 MTPA by Mar-2027).',
    'Board approval, size and cost of the Karnataka (Bommanahalli) greenfield plant.',
    'Fuel and the rupee after the West Asia conflict; packing (polymer) costs.',
    'Sale of the last ~₹126 cr of non-core assets; any further sale of group-company shares.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 10 MT (FY21) → 24 MT (FY29E)', unit: 'Sales volume, cement + construction chemicals (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => Math.round(r.vol * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'AR FY26 fifteen-year table; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: halved since FY21; we assume a partial recovery', unit: '₹ per tonne (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹280-400 cr; Q3FY26 hit by an 8% price fall', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt: down on land sales, then on cash flow (our model)', unit: 'Net debt (₹ crore, Screener basis)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => X.A.netDebt[X.A.labels.indexOf(f)]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases less cash and investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}; Ramco ${pc1(X.evMove.RAMCOCEM)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'Ramco (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.RAMCOCEM * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Ramco (not in set)', source: 'Screener.in; GAM (set excludes Ramco, Ambuja, ACC, Orient, India Cements; includes UltraTech)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Group stakes (market −20%, net of book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

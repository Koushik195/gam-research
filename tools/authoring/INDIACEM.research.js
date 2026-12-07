// India Cements report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, cement economics, UltraTech relationship and non-core assets, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in INDIACEM.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./INDIACEM.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, OWN21, MULT, MULT21, sectorMv, rating, medTp, fwdEvNow, evAll, ST, Q1, nd27, ebSep, pc1, atMult, ULT, SENSMV, BREAK_TXT } = X;
const P2 = require('./INDIACEM.part2'), P3 = require('./INDIACEM.part3'), P4 = require('./INDIACEM.part4'), P5 = require('./INDIACEM.part5'), P6 = require('./INDIACEM.part6');
const yv = SA.filter(a => a.salesMt);

const cover = {
  headline: `UltraTech's turnaround of India Cements is real and the stock has fallen 26% since July; on the house rule, ${rating}, but the parent sets the terms and minority holders get only part of the gain`,
  lead: `India Cements (14.75 MTPA, South India) lost money for three years before UltraTech took control in Dec-2024. Under its parent it now sells everything under the UltraTech brand, and EBITDA per tonne (Screener basis) went from −₹${n0(-EPT.FY25)} in FY25 to ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27. We assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E as a ₹2,014 cr modernisation lands. The street values cement on EV/EBITDA; because EBITDA broke up from losses after the takeover, the house turnaround rule measures India Cements' own forward multiple from the break (${BREAK_TXT}: median ${n1(OWN.med)}x) and the peers' move over the same window (${pc1(sectorMv)}): ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The two brokers who cover it pay 12-14x FY28E (median target ₹${n0(medTp)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The turnaround is in the numbers', p: `Volume +18.5% in Q1FY27 (2.58 MT) at ~70% utilisation; realisation net of logistics ₹3,847/t vs ₹3,569 in Q4FY25; clinker factor 1.53 (1.42 a year earlier); other costs −23% a tonne as UltraTech's brand and distribution replaced India Cements' own. EBITDA ₹156 cr in one quarter vs ₹395 cr for all of FY26. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E.` },
    { h: 'But UltraTech decides how the gains are split', p: `55% of FY26 revenue (₹2,473 cr) was sales to UltraTech, and since Mar-2026 every bag carries UltraTech's brand. UltraTech charges a mark-up per bag and, in its CFO's words, ~₹200 a tonne of EBITDA on India Cements' volume "is sitting in UltraTech books". Its "₹1,000 per tonne by Q4FY28" goal is very likely on that combined basis; we model ₹${n0(bld[1].ept)}-${n0(bld[2].ept)} in India Cements' own accounts.` },
    { h: 'The capex is real and so is the debt', p: `₹2,014 cr over two years (+2.8 MTPA to 17.55 MTPA; 6-stage preheaters, coolers, 24 MW WHRS, 263 MW of renewable power), ₹1,553 cr committed by Jun-2026. Net debt rose from ₹1,271 cr (Mar-26) to ₹1,540 cr (Jun-26); we see ~₹${n0(Math.round(-F.treasury[1] / 10) * 10)} cr by Mar-28E. A merger into UltraTech is not proposed: the CFO put the "journey" at Q4FY28 or a quarter earlier, so there is no swap ratio to value.` },
    { h: 'Valuation: the price has fallen below where the turnaround started', p: `At ₹${n0(price)} India Cements trades at ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, below its post-break median (${n1(OWN.med)}x) and below UltraTech's own ${n1(ULT.fwdEv)}x. The stock fell 26% between 17-Jul and 30-Sep (peers −3% to −17%) with no company news we could find. Cross-checks disagree: DCF ₹${n0(mv('dcf').value)} (below the price), P/E ₹${n0(mv('pe').value)} (flattered by small EPS). Since-2021 window (trough years out) × five-year move: ${MULT21}x, ~₹${n0(atMult(MULT21))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (land revaluation in book value; FY23-FY26 exceptional items; revenue basis changed in Q1FY27)', v: 'AMBER' },
    { k: 'Governance (UltraTech is customer, supplier, brand owner and lender; terms of the split not disclosed)', v: 'AMBER' },
    { k: 'Earnings momentum (Q1 EBITDA +88%; UltraTech flagged a softer Q2)', v: 'GREEN' },
    { k: 'Balance sheet (net debt rising with ₹2,014 cr capex; AAA on parent support)', v: 'AMBER' },
    { k: 'Valuation (below own post-break median and UltraTech; DCF below the price)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): UltraTech warned of an "optically softer" quarter (monsoon, West Asia fuel costs).',
    'Commissioning of the preheater, cooler, WHRS and renewable-power projects; benefits expected from Jan-Mar 2027 and in full from Q4FY28.',
    'Sale of the remaining non-core land (management: at least ₹500 cr more) and of Industrial Chemicals & Monomers.',
    'Any proposal to merge India Cements into UltraTech, and the swap ratio (the CFO pointed to after Q4FY28).',
    'Southern cement prices after the September rise; the Tamil Nadu limestone levy no longer payable from 22-Aug-2026.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 9-10 MT for years; 13.8 MT by FY29E on our numbers', unit: 'Cement and clinker sales (MT)', x: [...yv.map(a => a.fy), ...F.years], series: [{ name: 'MT', values: [...yv.map(a => a.salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26 (FY25-FY26); MOFSL quarterly exhibit (FY23-FY24, rounded); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: losses to ₹605 in one year; we assume ₹820 by FY29E', unit: '₹ per tonne (Screener basis)', x: [...yv.map(a => a.fy), 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yv.map(a => a.ebitdaPerT), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: negative for four quarters, ~₹80 cr a quarter in Q1-Q3FY26, ~₹155 cr since Q4FY26', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt: cut by asset sales, rising again with capex (our model)', unit: 'Net debt (₹ crore, Screener basis)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => X.A.netDebt[X.A.labels.indexOf(f)]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases less cash and investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since the break (${BREAK_TXT}): median ${n1(OWN.med)}x; ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their medians since ${BREAK_TXT}: median ${pc1(sectorMv)}`, unit: '% vs own median since 1-Apr-2025 (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'India Cements (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.INDIACEM * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'India Cements (not in set)', source: 'Screener.in; GAM (set excludes India Cements, Ambuja, ACC, Orient; includes UltraTech)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Assets held for sale (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.parent, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

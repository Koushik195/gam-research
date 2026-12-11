// Godawari Power & Ispat report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, core chain, new businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in GPIL.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json.
const X = require('./GPIL.ctx');
const { F, V, A, QS, n0, n1, pc1, price, mv, OWN, L2, L2MULT, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, shares, nc27, ebSep, segSep, atMult, C, A26 } = X;
const P2 = require('./GPIL.part2'), P3 = require('./GPIL.part3'), P4 = require('./GPIL.part4'), P5 = require('./GPIL.part5'), P6 = require('./GPIL.part6');
const Q = C.q1fy27;

const cover = {
  headline: 'A low-cost, captive-ore pellet maker turning itself into a battery and cold-rolled steel company; fairly priced for both: HOLD',
  lead: `Godawari Power & Ispat mines its own iron ore in Chhattisgarh, turns it into pellets, sponge iron, billets and wire, and earned ₹${n0(A26.ebitdaScreener)} cr of EBITDA in FY26, about where it has been every year since the FY22 peak (₹1,868 cr). FY27 started badly: Q1 margin fell to ${n1(Q.ebitdaMargin)}% as approvals for mine dumping land slipped and GPIL bought ore and costly gas, then shut a pellet line in July. From FY28 the ore should be fully captive and two new businesses start: a 20 GWh battery-storage (BESS) assembly plant and a 0.7 MTPA cold-rolling complex, while the ₹7,000 cr steel plant is on hold. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr in FY27-29E. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x since 2021; the steel set ${pc1(sectorMv)} vs its five-year medians), less ₹${n0(-nc27)} cr of net debt at Sep-27E, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The core is good and cheap to run, when the ore is its own', p: `Two captive mines (165 MnT reserves) give ore at ~₹3,000/t against ~₹5,500/t in the market, and 65% Fe pellets earn a ₹1,000-1,500/t premium. Ari Dongri's consent went from 2.35 to 6 MTPA in Feb-2026 and the pellet plant to 4.7 MTPA. Once the mine-site beneficiation plant runs (Q3FY27) and the dumping land is cleared, FY28 should be 100% captive: our core EBITDA rises from ₹{{F.seg.core.adjEbitda.0|num}} cr (FY27E) to ₹{{F.seg.core.adjEbitda.1|num}} cr (FY28E).` },
    { h: 'But the price of pellets, not the plan, sets the profit', p: `₹100/t on pellets is ~₹40 cr of EBITDA a year (management). Pellets touched ₹8,700/t in July-2026, a "COVID low", and the July shutdown shows what happens to a merchant pelletiser when ore and gas costs rise and steel softens. Our core margin assumption (24% in FY28-29E) is below Q4FY26's 27% but well above Q1FY27's 19%.` },
    { h: 'The new businesses add revenue more than value', p: `BESS (cells from China's EVE Power, assembled in Maharashtra) is planned at 7-8% margins and had no orders when quoting began in August-2026; the CRM is a 7-10% margin roller of bought-in coil, now due Dec-2027 after moving state. We take 4 GWh in FY28E and 10 GWh in FY29E (management: 5-6 and 12-14): ₹${n0(segSep.bess + segSep.crm)} cr of our ₹${n0(ebSep)} cr Sep-28E EBITDA. MNCL's ₹350 target rests on FY28E revenue of ₹12,525 cr, about ₹2,200 cr more than ours.` },
    { h: 'Valuation: fair at the stock\'s own history', p: `At ₹${n1(price)} the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers. Its forward EV/EBITDA has a median of ${n1(OWN.med)}x since Apr-2021 (${n1(L2.med)}x over the last two years). P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share. The two dated broker targets (₹${ST.map(s => n0(s.tp)).join(' and ₹')}) use 7-8x on higher EBITDA.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (clean audit; treasury and subsidiary-held shares)', v: 'GREEN' },
    { k: 'Governance (capital allocation outside the core, third-party loans)', v: 'AMBER' },
    { k: 'Earnings momentum (Q1FY27 margin, July shutdown)', v: 'RED' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the quarter with one pellet line shut; revised FY27 volume guidance.',
    'Tree-cutting and dumping approvals for Ari Dongri (hoped for by end-September) and the beneficiation plant start (Q3FY27).',
    'First BESS orders or tender wins; machine delivery from December-2026 and the first container in Q1FY28.',
    'CRM land allotment in Maharashtra (expected by end-August 2026; not confirmed in our sources by 30-Sep) and construction start (planned from October 2026).',
    'Pellet prices (₹10,000/t in August after ₹8,700 in July) and gas prices for pellet firing; conversion of the remaining 1.9 cr warrants at ₹245.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Pellet sales up 15% in FY26 and 36% YoY in Q1FY27 as the 4.7 MTPA plant ramps', unit: 'Pellets sold (lakh tonnes)', x: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Pellets sold', values: [C.business.sales.FY25.pellet, C.business.sales.FY26.pellet, C.business.sales.Q1FY26.pellet, C.business.sales.Q4FY26.pellet, C.business.sales.Q1FY27.pellet].map(v => Math.round(v / 1e4) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.11' },
      { type: 'column', title: 'Quarterly EBITDA: ₹218-439 cr; Q1FY27 fell 24% QoQ on bought ore and coal', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.slice(-9).map(q => q.q), series: [{ name: 'EBITDA', values: QS.slice(-9).map(q => q.ebitdaScreener), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Where our EBITDA comes from: the core does most of the work even in FY29E', unit: 'EBITDA (₹ crore)', x: ['FY26', ...F.years], series: [
        { name: 'Core', values: [A26.ebitdaScreener, ...F.seg.core.adjEbitda].map(Math.round), fmt: 'num' },
        { name: 'BESS', values: [0, ...F.seg.bess.adjEbitda].map(Math.round), fmt: 'num' },
        { name: 'CRM', values: [0, ...F.seg.crm.adjEbitda].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net cash ₹1,093 cr at Mar-26; FY27 capex turns it into modest net debt', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...A.netDebt.slice(-4), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: 2-14x; median ${n1(OWN.med)}x, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex: ₹2,300 cr in FY27E (BESS, CRM, solar, mine), then down', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 presentation p.23; GAM assumptions' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*$/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the broker targets and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM, last-two-years window (sensitivity)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), atMult(L2MULT), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MNCL (11-Aug-2026); YES Securities via Business Standard (19-Dec-2025); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.newbiz, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// Shyam Metalics and Energy report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, product lines, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SHYAMMETL.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./SHYAMMETL.ctx');
const { F, V, A, QS, A26, n0, n1, pc1, price, mv, OWN, MULT, sectorMv, rating, medTp, medPost, fwdEvNow, fwdPe, evRows, ST, shares, nc27, ebSep, segSep, SEGK, SEGN, vaShare, vaShare26, C, MINOR } = X;
const P2 = require('./SHYAMMETL.part2'), P3 = require('./SHYAMMETL.part3'), P4 = require('./SHYAMMETL.part4'), P5 = require('./SHYAMMETL.part5'), P6 = require('./SHYAMMETL.part6');

const cover = {
  headline: 'A disciplined builder in a price-taking business; the price already pays for the growth: SELL',
  lead: `Shyam Metalics turns iron ore, coal and chrome ore into pellets, sponge iron, long steel, ferro alloys, stainless and aluminium foil in eastern India, on its own cheap power. Revenue has tripled since its 2021 listing, but operating EBITDA (₹${n0(A26.ebitdaScreener)} cr in FY26) is still below the FY22 peak, and ₹9,580 cr of capex is still to come. FY27 will be strong: we forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr in FY27-29E as new iron-making, CRM, aluminium and stainless capacity fills. The problem is the price. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x since Oct-2021; steel peers ${pc1(sectorMv)} vs their five-year medians), less ₹${n0(-nc27)} cr of net debt at Sep-27E and ₹${n0(MINOR)} cr of minorities, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Good operators with a real cost edge', p: `Captive power gives ~79% of the electricity it uses at ₹2.65/kWh against ₹5-7 from the grid; plants sit within ~250 km of ore and coal; it has never made a loss and held net cash through ₹9,205 cr of capex since listing. CRISIL rates it AA+.` },
    { h: 'Growth is real, but mostly in the future and capital-hungry', p: `Value-added lines (CRM, stainless, alloys, aluminium, wagons) were ${n1(vaShare26)}% of FY26 EBITDA; we get them to ${n1(vaShare(2))}% by FY29E. The ₹5,400 cr hot strip mill and the stainless flat complex land in FY29-31. Capex of ₹2,900 / 3,000 cr in FY27-28 uses up the net cash.` },
    { h: 'Margins belong to the cycle', p: `Operating margin was 25% in FY22, ~12% in FY23-FY25 and 14.0% in Q1FY27. Carbon steel and intermediates are still ${n1(100 - vaShare26)}% of EBITDA. Rebar prices fell in the monsoon quarter; brokers expect Q2 to soften.` },
    { h: 'Valuation: the stock trades above its own history', p: `At ₹${n0(price)} the stock is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers, against a forward EV/EBITDA median of ${n1(OWN.med)}x. P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Each 0.5x is ~₹${n0(0.5 * ebSep / shares)} a share. The street (median ₹${n0(medTp)}; post-Q1 notes ₹${n0(medPost)}) is more positive, mainly on higher FY28 estimates.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (other income in headline EBITDA; supplier-funded working capital)', v: 'AMBER' },
    { k: 'Governance (ED attachment, loans to promoter-group companies, cross-holdings)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Balance sheet (net cash now; capex ahead)', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the monsoon quarter, with weaker rebar prices against new iron-making and CRM volume.',
    'Commissioning of the 0.5 mtpa sponge-iron expansion (end-Q2/early-Q3) and the ramp-up of the Odisha aluminium foil plant from Q3FY27.',
    'First railway wagons from Kharagpur (Phase I from Sep-2026) and the 210 MW captive power additions.',
    'Outcome of the ED provisional attachment (180 days from 15-Apr-2026) before the adjudicating authority.',
    'Any use of the ₹4,500 cr fund-raising approval, or a new downstream capex plan (management: "clear by third quarter").',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA by product line: carbon steel still ~73% in FY26; value-added lines grow on our numbers', unit: 'EBITDA (₹ crore)', x: ['FY26', ...F.years], series: SEGK.slice(0, 5).map((k, j) => ({ name: SEGN[k], values: [A26[{ carbon: 'carbonEbitda', crm: 'crmEbitda', ss: 'ssEbitda', alloys: 'alloyEbitda', al: 'alEbitda' }[k]], ...F.seg[k].adjEbitda].map(Math.round), fmt: 'num', ...(j === 4 ? { color: '#8a6d3b' } : {}) })), labels: 'none', source: 'Q1FY27 presentation p.49 (FY26 by product line); GAM estimates FY27-29E. The residual line (power, wagons, others) is left out of the chart.' },
      { type: 'column', title: `Sales volume: 33 lakh tonnes (FY23) to 49 (FY26); the company plans 62 in FY27`, unit: 'Sales volume (lakh tonnes)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27 plan'], series: [{ name: 'Volume', values: [33.44, 36.40, 39.39, 49.46, 61.62], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.45' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: a step up to ₹727-765 cr in Q4FY26-Q1FY27', unit: 'Operating EBITDA (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated), quarters to Q1FY27' },
      { type: 'column', title: 'Net cash turns to net debt as capex peaks in FY27-28E', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...A.netDebt.slice(-5), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (capex ₹2,900 / 3,000 / 2,200 cr)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Oct-2021: median ${n1(OWN.med)}x; ~9x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex: ₹2,900 / 3,000 / 2,200 cr in FY27-29E', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance (Q4FY26 call, 12-May-2026)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*$/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs broker targets and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports as listed in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.lines, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

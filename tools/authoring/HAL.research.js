// HAL report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in HAL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./HAL.ctx');
const { F, V, A, AS, n0, n1, pc, price, mv, OWN, OWNB, MULT, ALT, epsSep, tpAt, rating, medTp, latest, nBuy, b, SA, SQ, QL, A26, OB, fwdNow, sepNow, epsCagr } = X;
const P2 = require('./HAL.part2'), P3 = require('./HAL.part3'), P4 = require('./HAL.part4'), P4b = require('./HAL.part4b'), P5 = require('./HAL.part5'), P6 = require('./HAL.part6');

// Single-segment rule (PLAYBOOK §7): the business-line build must sum to model revenue.
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].mfg + BL[y].roh + BL[y].other;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.002) throw new Error(`HAL businessLines ${y} ${blSum(y)} vs model ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 1) throw new Error('HAL FY26 business lines');

const cover = {
  headline: 'India\'s military-aircraft monopoly has the orders; the price assumes it can deliver them, and it has not yet',
  lead: `HAL builds and maintains almost every military aircraft, helicopter and aero-engine India flies. Its order book has tripled in three years to ₹2.55 lakh crore (7.7x FY26 revenue) on contracts for 180 Tejas Mk1A fighters, 156 LCH Prachand helicopters, 12 Su-30MKI and 240 engines. Profit has grown ~16% a year since FY16 on higher margins and interest on customers' advances (₹46,197 cr of cash, no debt), but revenue only ~7%, because the new programmes keep slipping: no Tejas Mk1A had reached the Air Force by 30-Sep-2026, five and a half years after the first contract was signed, as GE delivered only ~10 engines. The street values HAL on **P/E (29-36x Sep-28E/FY28E EPS)**; the median target is ₹${n0(medTp)}. We forecast EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} for FY27-29E, close to the street. Applying **${MULT.base}x to Sep-28E EPS of ₹${n0(epsSep.base)}** (HAL's own forward median since 2021 moved by the defence sector's re-rating) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}; the post-2024 window alone gives ~₹${n0(tpAt(ALT.postBreak))}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The orders are there', p: `Order book ₹${n0(A26.orderBook)} cr at Mar-2026 against ~₹82,000 cr in Apr-2023, and ~₹90,000 cr more expected over FY27-28 (143 ALH, Su-30 upgrade). Repair and overhaul (62% of revenue, cost-plus) is a steady base. We model revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} as manufacturing rises from 28% to ~44% of revenue.` },
    { h: 'Execution is the problem', p: 'Revenue guidance was missed in FY25 and FY26, both times because Tejas Mk1A slipped. GE engines arrived two years late; by mid-2026 18+ airframes waited for engines and Air Force acceptance. Management again guides 10-12% growth and ~20 Tejas in FY27; we assume fewer jets and stay inside the guidance on engines, trainers and repairs.' },
    { h: 'A quarter of profit is interest', p: `Interest on deposits was ₹2,968 cr in FY26 (~a quarter of pre-tax profit), earned on customers' advances (₹73,936 cr of contract liabilities). As manufacturing grows the EBITDA margin should drift from ~30% to {{F.ebitdaMargin.2|pct}} by FY29E. EPS grows ~${Math.round(epsCagr)}% a year to FY29E in our model.` },
    { h: 'Valuation: fair on the rule, rich on the past', p: `At ₹${n0(price)} HAL trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E median since 2021 is ${n1(OWN.med)}x, but that mixes the ${n1(X.byFY(2022).med)}-${n1(X.byFY(2024).med)}x of FY22-24 with the ${n1(OWNB.p25)}-${n1(OWNB.p75)}x (interquartile) since Apr-2024 (median ${n1(OWNB.med)}x). Both windows give a HOLD (₹${n0(tpAt(MULT.base))} vs ~₹${n0(tpAt(ALT.postBreak))}). The street's 30-36x needs deliveries to run ahead of our forecasts.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'First Tejas Mk1A deliveries to the Air Force (guided Aug-Sep 2026, not met by 30-Sep) and GE F404 receipts (promised ~2 a month).',
    'Q2FY27 results (due by mid-November 2026): manufacturing revenue, margin and other income.',
    'New contracts: 143 ALH, Su-30MKI upgrade (Cabinet approval expected in FY27), Dornier upgrades; the GE F414 co-production contract.',
    'Government offer for sale from its 71.64% stake (none announced at 30-Sep-2026).',
    'HTT-40 trainer deliveries (20+ guided for FY27) and LCH Prachand from FY28.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const k1 = v => Math.round(v / 100) / 10;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'The order book tripled in three years', unit: "Order book (₹ '000 crore)", x: OB.label, series: [{ name: 'Order book', values: OB.valueCr.map(k1), fmt: 'n1' }], labels: 'all', source: 'Q4 call transcripts FY24-FY26' },
      { type: 'column', title: 'Revenue: ~7% a year; the orders have not reached the P&L', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Work in progress piles up while Tejas waits for engines', unit: 'Inventory (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Customers\' money becomes cash: ₹46,197 cr, no debt', unit: 'Cash and bank deposits (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 30%+ since FY24, fading as manufacturing grows', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Other income: a quarter of pre-tax profit', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021, ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in prices (house sampling); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Sep 2026); median ₹${n0(medTp)}, ${nBuy} of ${latest.length} positive` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.tejas, P3.roh, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

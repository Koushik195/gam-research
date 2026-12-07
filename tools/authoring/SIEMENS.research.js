// Siemens report, part B: cover, story in charts, and the merger of part2-6 (business, history & the year-end/demerger
// treatment, industry, tailwind test, segments, orders, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, notes). Shared inputs in SIEMENS.ctx.js / ctx2.js; forecast and valuation figures are live tokens.
const X = require('./SIEMENS.ctx');
const { C, F, V, A, n0, n1, SQ, QL, b, price, OWN, MULT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwd, mv, Q1, nBuy, nHold, nSell, pc1, eps27rec, A26 } = X;
const P2 = require('./SIEMENS.part2'), P3 = require('./SIEMENS.part3'), P4 = require('./SIEMENS.part4'), P5 = require('./SIEMENS.part5'), P6 = require('./SIEMENS.part6');
const peMult = MULT.base, tops = [...latest].sort((a, c) => c.tp - a.tp);
const obX = ['Sep-24', 'Sep-25', 'Mar-26', 'Jun-26'], obV = [39770, 42250, 45030, Q1.orderBook];

const cover = {
  headline: 'A first-rate franchise with a margin problem, priced for the recovery: HOLD',
  lead: `Siemens Ltd, 75% owned by the Siemens group, is now three businesses after demerging Energy (Apr-2025) and selling Low Voltage Motors (Jun-2026): **Smart Infrastructure** (switchgear, building technology; ${Math.round(A26.siRev / (A26.rev - A26.elim) * 100)}% of FY26 revenue), **Digital Industries** (factory automation; ${Math.round(A26.diRev / (A26.rev - A26.elim) * 100)}%) and **Mobility** (locomotives, signalling; ${Math.round(A26.moRev / (A26.rev - A26.elim) * 100)}%). Demand is strong: a record ₹${n0(Q1.orderBook)} cr backlog (30-Jun-2026) and revenue +15% in Q1FY27. Margins are not: EBITDA fell to ${n1(Q1.opm)}% in Q1FY27 from 12.6% a year earlier on commodities and a weak rupee. The street is mostly neutral (${nBuy} Buy, ${nHold} Hold, ${nSell} Sell), valuing it on **P/E (45-65x FY28E-Sep-28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(eps27rec)} (FY27E, before the ~₹1,800 cr motors gain) / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])}, below the street on margin. Applying **${peMult}x** (Siemens' ${n1(OWN.med)}x one-year-forward P/E median since the Apr-2025 demerger, adjusted ${pc1(sector)} for the peers' move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Demand is broad and visible', p: `Orders +16.5% in Q1FY27 (+44% without last year's large rail order); backlog ₹${n0(Q1.orderBook)} cr, ~2.7x FY26 revenue. Data centres, grid, renewables, metros and 80 locomotives a year in 2026-27 feed SI and Mobility; DI revenue rose 25% in Q1 as private capex picked up. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'Margins are the whole debate', p: `Smart Infrastructure EBIT fell from 13.4% (Sep-2025 year) to 7.6% in Q1FY27; Digital Industries from 12.0% (Sep-2024 year) to ~5%. Copper, silver and the euro hurt, price increases lag, and much of what Siemens sells is imported from its parent. We model EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, a recovery but below the street.` },
    { h: 'A strong parent and a cash pile, with strings', p: `No debt, ~₹6,100 cr of net treasury plus ~₹1,800 cr of motors proceeds. The parent supplies brand and technology for ~0.5% of turnover, but also sets transfer prices on imports, exports and contract manufacturing; operating cash was −₹535 cr over the 18 months to Mar-2026.` },
    { h: 'Valuation: full, and the history is short', p: `At ₹${n0(price)} the stock trades on ${n1(fwdNow)}x our FY28E EPS, close to its ${n1(OWN.med)}x post-demerger median. Older P/E history mixes the Energy business and an 18-month year, so it cannot be used. The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) shows how much growth the price already assumes.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does the Smart Infrastructure margin recover from 7.6%? H1 balance sheet (receivables, inventory).',
    'Commodity prices (copper, silver) and the rupee against the euro; whether the two price increases stick.',
    'Locomotive deliveries (80 a year in 2026-27) and billing; the merger of Siemens Rail Automation into the company.',
    'Final price adjustment on the motors sale (the Q1FY27 gain is provisional).',
    'Capacity announcements (Goa switchgear/vacuum interrupters is nearly done; others after board approval).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~₹17,500 cr after the two disposals; ~14% a year to FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'Sep20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (Sep-years; Sep20-Sep23 incl. Energy); FY26 Apr-Mar from quarters; GAM estimates' },
      { type: 'column', title: 'Order backlog: a record ₹46,670 cr', unit: 'Order backlog, continuing operations (₹ crore)', x: obX, series: [{ name: 'Backlog', values: obV, fmt: 'num' }], labels: 'all', source: 'Company presentations (Dec-2025, May-2026); PL/MOSL Q1FY27 notes' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA margin by quarter: 12.6% to 9.1% in a year', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 0, source: 'Screener.in quarterly results (continuing operations)' },
      { type: 'line', title: 'Segment EBIT: Smart Infrastructure fell to 7.6%', unit: 'Segment result ÷ revenue (%)', x: QL, series: [{ name: 'Smart Infrastructure', values: SQ.map(q => q.siMargin), fmt: 'pct' }, { name: 'Mobility', values: SQ.map(q => q.moMargin), fmt: 'pct' }, { name: 'Digital Industries', values: SQ.map(q => q.diMargin), fmt: 'pct' }], labels: 'last', source: 'Segment results (quarterly filings)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Mix in FY26: Smart Infrastructure is over half', unit: 'Segment revenue, FY26 (₹ crore)', x: ['FY26'], series: [{ name: 'Smart Infrastructure', values: [Math.round(A26.siRev)], fmt: 'num' }, { name: 'Digital Industries', values: [Math.round(A26.diRev)], fmt: 'num' }, { name: 'Mobility', values: [Math.round(A26.moRev)], fmt: 'num' }, { name: 'Others', values: [Math.round(A26.otRev)], fmt: 'num', color: '#8a8f98' }], labels: 'all', source: 'Quarterly segment results, Apr-2025 to Mar-2026' },
      { type: 'column', title: 'Operating cash turned negative over the 18 months', unit: '₹ crore (FY26 = 18-month cash flow)', x: A.labels.slice(-5), series: [{ name: 'Net profit', values: A.pat.slice(-5), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-5), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated); AR 2024-26' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since the demerger: ${n1(OWN.med)}x median, 50-71x range`, unit: 'Price ÷ next full March-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', min: 40, lines: [{ v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices from 7-Apr-2025 plus the 30-Sep-2026 close; GAM FY27E (before the LVM gain) and FY28E EPS' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...tops.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...tops.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and aggregators (Aug-2026; Kotak Securities May-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

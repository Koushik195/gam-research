// BDL report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in BDL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./BDL.ctx');
const { F, V, A, AS, n0, n1, pc, price, mv, OWN, OWNB, MULT, ALT, epsSep, tpAt, rating, medTp, latest, nBuy, nSell, b, SG, OB, fwdNow, trailPe, epsCagr, byFY } = X;
const P2 = require('./BDL.part2'), P3 = require('./BDL.part3'), P4 = require('./BDL.part4'), P4b = require('./BDL.part4b'), P5 = require('./BDL.part5'), P6 = require('./BDL.part6');

// Single-segment rule (PLAYBOOK §7): the business-line build must sum to model revenue.
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].domestic + BL[y].exports + BL[y].other;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.002) throw new Error(`BDL businessLines ${y} ${blSum(y)} vs model ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 1) throw new Error('BDL FY26 business lines');
const RPO = SG.rpo;

const cover = {
  headline: 'India\'s missile factory has a ten-year order book and a ten-year-old profit line; the rule says buy the recovery, the record says be careful',
  lead: `Bharat Dynamics builds almost every guided missile India's armed forces buy: Akash and MRSAM surface-to-air, Astra air-to-air, Milan, Konkurs, Invar and Nag anti-tank, and torpedoes. Its order book is ₹${n0(RPO.total)} cr (10.7x FY26 revenue), yet revenue fell 27% to ₹2,442 cr in FY26 because Akash batches waited for clearances and a vendor's Astra seekers came late; profit (₹420 cr) is where it was in FY15, and interest on customers' advances made three-quarters of pre-tax profit. Q1FY27 revenue rose 131% as Akash restarted. The street values BDL on **P/E (38-50x FY28E/Sep-28E)**; the median target is ₹${n0(medTp)}. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, below the street. Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (BDL's own forward median since 2021, moved by the defence sector's re-rating) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, with a regime-break flag: the own median mixes ~20-25x years with ~80-100x years. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}; the post-2024 window gives ~₹${n0(tpAt(ALT.postBreak))}, the pre-2024 window ~₹${n0(tpAt(ALT.preBreak))}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The orders are there', p: `Order book ₹19,434 cr (Mar-24) → ₹${n0(RPO.total)} cr (Mar-26). The company itself expects to execute ₹${n0(RPO.y1)} cr within a year, ₹${n0(RPO.y2)} cr in the next and ₹${n0(RPO.y3)} cr in the third (AR FY26). QRSAM (~₹10,000-12,000 cr for BDL) awaited Cabinet approval on 30-Sep-2026. We model revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr, inside that schedule.` },
    { h: 'Execution is the problem', p: 'BDL integrates other makers\' radars, seekers and motors, and books revenue only when the forces accept a batch. In FY26 ~₹2,000 cr slipped (Akash clearances, Astra seekers); inventory rose from ₹2,645 cr to ₹4,626 cr. Management\'s plan for ~₹1,300 cr of Akash in Q1FY27 became ₹572 cr of total revenue. Goldman Sachs counts seven straight years of missed targets.' },
    { h: 'Profit is mostly interest today', p: `Other income was ₹424 cr of ₹568 cr pre-tax profit in FY26 (interest on deposits ₹298 cr), and the EBITDA margin was 9%. Management guides 14-15% for FY27. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; EPS grows ~${Math.round(epsCagr)}% a year from a depressed FY26 base, to ₹{{F.eps.2|n1}} in FY29E, still only ~2x FY24's ₹16.7.` },
    { h: 'Valuation: the rule says BUY; the window decides how much', p: `At ₹${n0(price)} BDL trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Its forward P/E median since 2021 is ${n1(OWN.med)}x, but it was ${n1(byFY(2022).med)}-${n1(byFY(2023).med)}x in FY22-23 and ${n1(OWNB.med)}x since Apr-2024. On the house rule we pay ${MULT.base}x, above the street's ~40x, on lower EPS; brokers' targets cluster at ₹1,150-1,600 (${nBuy} positive, ${nSell} negative).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Astra Mk1 revenue (guided from Q3FY27) and whether the FY26 inventory is turning into accepted deliveries.',
    'QRSAM contract: Cabinet approval and BDL\'s share (~₹10,000-12,000 cr), the core of management\'s ~₹15,000 cr FY27 order target.',
    'MRSAM, VSHORADS and MPATGM contracts after the 3-Jul-2026 DAC approvals (~₹52,000 cr).',
    'A new chairman and managing director (approval reported at the 28-Sep-2026 AGM) and the long-vacant independent-director seats.',
    'Export orders (Akash, Astra pact with Indonesia\'s Republikorp): the export book was only ₹417 cr at Mar-2026.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const k1 = v => Math.round(v / 100) / 10;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'The order book: 8x to 11x revenue in two years', unit: "Order book (₹ '000 crore)", x: OB.label, series: [{ name: 'Order book', values: OB.valueCr.map(k1), fmt: 'n1' }], labels: 'all', source: 'ICICI Direct (Mar-24, Jun-26); AR FY26 and Jun-2026 presentation (Mar-25, Mar-26)' },
      { type: 'column', title: 'Revenue: a decade without growth, then the recovery we model', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Inventory piled up while missiles waited for clearance', unit: 'Inventory (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'column', title: 'When the company expects to execute its order book', unit: 'Unexecuted orders at 31-Mar-2026, by timing (₹ crore)', x: ['Within 1 year', '1-2 years', '2-3 years', 'Later'], series: [{ name: 'Order book', values: [RPO.y1, RPO.y2, RPO.y3, RPO.later], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38(20)D' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: from 26% (FY22) to 9% (FY26); we model a partial recovery', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Other income: three-quarters of FY26 pre-tax profit', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021, ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in prices (house sampling, split-adjusted); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Aug 2026); median ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.products, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

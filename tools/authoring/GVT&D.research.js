// GE Vernova T&D report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// orders/HVDC/exports, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in GVT&D.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./GVT&D.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWN21, MULT, ALT, altTp, epsSep, sectorB, rating, latest, medTp, fwdNow, trailPe, fwd, mv, BL, Q1, BREAK } = X;
const P2 = require('./GVT&D.part2'), P3 = require('./GVT&D.part3'), P4 = require('./GVT&D.part4'), P5 = require('./GVT&D.part5'), P6 = require('./GVT&D.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100);

const cover = {
  headline: 'GE Vernova T&D: a real turnaround and an HVDC franchise, priced for margins that management itself says will ease',
  lead: `GE Vernova T&D India, 51% owned by GE Vernova, makes high-voltage grid equipment and HVDC converter systems. After losses in FY22-23, revenue rose 45% in FY26 to ₹${n0(A.sales[b])} cr at a 27% EBITDA margin; the backlog was ₹${n0(Q1.orderBook)} cr in Jun-2026 (3.4x revenue) and in Sep-2026 it emerged lowest bidder for POWERGRID's 6 GW Barmer-South Kalamb HVDC link. The street values the stock on **P/E (58-65x FY28E to Dec-28E EPS)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, a little below the street, because management guides the margin down to the mid-20s and HVDC revenue arrives mostly from FY29. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x forward-P/E median since its earnings broke out of losses, Apr-2024, cut ${Math.abs(sectorB).toFixed(1)}% for the peer set's move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the stock re-rated within the window (36x on FY26 EPS, 61x on FY28E); on the post-Apr-2025 window the same method gives ₹${n0(altTp.w25)} (HOLD). Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The grid boom reaches this company', p: `Orders ₹10,778 cr (FY25) and ₹14,776 cr (FY26, incl. the Khavda VSC HVDC); backlog ₹21,456 cr at Mar-2026 (+70%). State utilities are 2% of it. L1 in Barmer-South Kalamb (PL estimates ~₹12,500 cr). But Q1FY27 orders fell 30% (domestic −56%) as TBCB awards slowed.` },
    { h: 'The margin peaked in FY26', p: `EBITDA margin rose from 10% (FY24) to 27.1% (FY26) on exports (33% of revenue), mix and fixed-cost leverage. Q1FY27: 25.1%, gross margin 41.3% vs 48.4%. Management guides "mid-20s" for FY27 and calls 20% a reasonable baseline. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'The parent decides a lot', p: `GE Vernova sold 24% in 2024 and holds 51%. It licenses the technology (₹186 cr of royalty, trademark and HQ charges, ~3% of revenue), allocates export orders, and borrows the company's cash through a group cash pool (₹971 cr at Mar-2026).` },
    { h: 'Valuation: far ahead of the history', p: `At ₹${n0(price)}: ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 16x on FY25 EPS, 36x on FY26 and 61x on FY28E; the median since the break is ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}; our DCF gives ₹${n0(Math.round(mv('dcf').value / 10) * 10)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'POWERGRID letter of award for Barmer II-South Kalamb (L1 since early Sep-2026) and its value.',
    'Q2FY27 results (due by mid-November 2026): domestic order intake after a weak Q1, gross margin vs Q1\'s 41.3%.',
    'The ₹1,300 cr US data-centre order through a GE Vernova entity (slipped twice; tariffs a factor).',
    'Use of ~₹1,600 cr of surplus cash ("under evaluation"); the parent guarantee on the cash-pool loan ends 31-Dec-2026.',
    'Capacity: Vallam and Vadodara phases (FY27-28), HVDC valve lines; Lakadia-Alephata HVDC tender (around Q4FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const OBY = SA.filter(a => a.orderBookEnd), QO = SQ.filter(q => q.orders != null);
const geo = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], E3 = ['FY27E', 'FY28E', 'FY29E'];
const gDom = [X.yr('FY25').domesticRev, X.yr('FY26').domesticRev, ...E3.map(y => BL[y].domestic)], gExp = [X.yr('FY25').exportRev, X.yr('FY26').exportRev, ...E3.map(y => BL[y].exports)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY24, then +35% and +45%; FY27-29E +23-30%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order backlog: 6x in four years', unit: 'Order backlog at year end (₹ crore)', x: OBY.map(a => a.fy), series: [{ name: 'Backlog', values: OBY.map(a => a.orderBookEnd), fmt: 'num' }], labels: 'all', source: 'AR FY26 (five-year charts)' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: peak 29% in Q1FY26, 25% now', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 10, max: 32, source: 'Screener.in' },
      { type: 'column', title: 'Orders are lumpy: Q4FY26 had the Khavda HVDC', unit: 'Orders booked (₹ crore)', x: QO.map(q => q.q), series: [{ name: 'Orders', values: QO.map(q => q.orders), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls' },
    ] },
    { pair: [
      { type: 'column', title: 'Exports grew to a third of revenue; we expect the share to fall', unit: 'Revenue by geography (₹ crore); FY27-29E = GAM', x: geo, series: [{ name: 'Domestic (incl. HVDC)', values: gDom, fmt: 'num' }, { name: 'Exports', values: gExp, fmt: 'num' }], labels: 'none', source: 'AR FY26 note 22; GAM estimates' },
      { type: 'column', title: 'EPS: losses in FY20, FY22-23; ₹48 in FY26', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2022-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2022-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2024: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); actual EPS, GAM estimates FY27-28E; FY23-forward dates (loss) not shown' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.hvdc, P3.exports, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// Schneider Electric Infrastructure report, part B: cover, story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, orders, margins, the parent, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SCHNEIDER.ctx.js / ctx2.js. Live tokens ({{...}}) for
// forecast and valuation figures.
const X = require('./SCHNEIDER.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWN21, MULT, ALT, altTp, epsSep, sectorB, rating, latest, medTp, fwdNow, trailPe, fwd, mv, BL, Q1, gsEps28 } = X;
const P2 = require('./SCHNEIDER.part2'), P3 = require('./SCHNEIDER.part3'), P4 = require('./SCHNEIDER.part4'), P5 = require('./SCHNEIDER.part5'), P6 = require('./SCHNEIDER.part6');
const peMult = MULT.base;

const cover = {
  headline: 'Schneider Electric Infrastructure: record orders, a collapsing margin and a multiple that already assumes the recovery',
  lead: `Schneider Electric Infrastructure, 75% owned by France's Schneider Electric, makes medium-voltage switchgear, ring main units, breakers, distribution transformers and grid software for utilities, industry and data centres. After seven loss years to FY21 it earned a 14.5% EBITDA margin in FY25; orders then rose 27% in FY26 and hit a record ₹${n0(Q1.orders)} cr in Q1FY27 (backlog ~₹${n0(Q1.orderBook)} cr, +33%), but copper and aluminium costs on fixed-price orders cut the margin to 5.2% in Q1FY27 and EPS to ₹${Q1.eps} for the quarter. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, well below the two brokers that cover it. Coverage is thin: Goldman Sachs (DCF, target implies 45x FY28E) and Ambit, median target ₹${n0(medTp)}; we value it on **P/E**, the sector's method. Applying **${peMult}x** (its ${n1(OWN.med)}x one-year-forward median since earnings broke out of losses, Apr-2023, adjusted ${sectorB.toFixed(1)}% for the peer set's move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the since-2021 house median (${n1(OWN21.med)}x) would give ₹${n0(altTp.since21)}; the DCF gives only ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Demand is not the problem', p: `Orders ₹2,693 cr (FY25), ₹3,430 cr (FY26, +27%) and ₹${n0(Q1.orders)} cr in Q1FY27, the best quarter ever; data centres are 10-12% of the backlog and emerging segments more than a fifth. A ₹477 cr capacity programme (Vadodara, Kolkata) lands mostly in calendar 2027.` },
    { h: 'Margins are the problem', p: `Gross margin 39.1% (FY25), 37.5% (FY26), ~36% (Q1FY27). Only 20-25% of contracts carry price-variation clauses; orders booked before Dec-2025 are at fixed prices. EBITDA margin 14.5% → 12.8% → 5.2% (Q1FY27). We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'The parent takes first', p: 'Schneider holds 75%, funds the company (₹443 cr of group loans and preference shares) and charges ~7% of revenue in trademark, data, management-support and shared-service fees (₹208 cr in FY26; management support nearly doubled). No equity dividend has ever been paid.' },
    { h: 'Valuation: rich on any earnings', p: `At ₹${n0(price)}: ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Forward P/E was ~21x in FY22-23, ~30x in FY24 and 90x+ since Apr-2024. The rule gives ${peMult}x and {{dcf.tp|inr}}; Goldman's ₹1,475 needs FY28E EPS of ~₹${n0(gsEps28)} (ours ₹${n1(F.eps[1])}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does the margin recover from 5.2% as legacy fixed-price orders run off and price increases flow through?',
    'Order intake vs the record ₹915 cr of Q1FY27; conversion of data-centre and semiconductor orders into revenue.',
    'Copper and aluminium prices and the rupee (imports 10-15% of material cost).',
    'Commissioning of the Kolkata vacuum-interrupter and breaker lines and the Vadodara panel expansion (mostly calendar 2027).',
    'Any first dividend, a change in group charges, or a group restructuring involving the unlisted Schneider companies in India.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const OBY = SA.filter(a => a.orders), QO = SQ.filter(q => q.orders != null);
const geo = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], E3 = ['FY27E', 'FY28E', 'FY29E'];
const gDom = [X.yr('FY25').domesticRev, X.yr('FY26').domesticRev, ...E3.map(y => BL[y].domestic)], gExp = [X.yr('FY25').exportRev, X.yr('FY26').exportRev, ...E3.map(y => BL[y].exports)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +19% a year FY21-25, +10% in FY26; FY27-29E +16-20%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Orders grew faster than revenue: +27% in FY26', unit: 'Orders booked (₹ crore); FY24 derived', x: OBY.map(a => a.fy), series: [{ name: 'Orders', values: OBY.map(a => a.orders), fmt: 'num' }, { name: 'Revenue', values: OBY.map(a => a.rev), fmt: 'num' }], labels: 'all', source: 'AR FY25, AR FY26; Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 17% in Q3FY26, 5% in Q1FY27', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
      { type: 'column', title: 'Quarterly orders: a record ₹915 cr in Q1FY27', unit: 'Orders booked (₹ crore); some quarters derived', x: QO.map(q => q.q), series: [{ name: 'Orders', values: QO.map(q => q.orders), fmt: 'num' }], labels: 'all', source: 'Company calls and presentations; GAM derivations' },
    ] },
    { pair: [
      { type: 'column', title: 'Exports are small (12%) and fell in FY26', unit: 'Revenue by geography (₹ crore); FY27-29E = GAM', x: geo, series: [{ name: 'India', values: gDom, fmt: 'num' }, { name: 'Outside India', values: gExp, fmt: 'num' }], labels: 'none', source: 'AR FY26 note 36; GAM estimates' },
      { type: 'column', title: 'EPS: losses to FY21, ₹11.2 peak in FY25, ₹8.9 in FY26', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~21x in FY22-23, ${n1(OWN.med)}x median since Apr-2023`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2023: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Goldman Sachs (17-Aug-2026), Ambit (18-Jun-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.margins, P3.parent, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

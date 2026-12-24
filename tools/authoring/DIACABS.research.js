// Diamond Power report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in DIACABS.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./DIACABS.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, SA, n0, n1, n2, pc1, price, mv, PEW, sector, MULT, ALT, epsSep, rating, medTp, tpAt, Q1 } = X;
const P2 = require('./DIACABS.part2'), P3 = require('./DIACABS.part3'), P4 = require('./DIACABS.part4'), P5 = require('./DIACABS.part5'), P6 = require('./DIACABS.part6');
const OB = C.orderBook, MX = C.profile.mix.q1fy27, CAP = C.profile.capacity;

const cover = {
  headline: 'A turnaround that is working, priced as if it has already finished',
  lead: `Diamond Power makes power cables (up to 400kV) and overhead conductors at one integrated plant near Vadodara. It went through insolvency in 2018-22; GSEC and the Shah family took over in Sep-2022 and restarted it in Dec-2022. Revenue rose from ₹343 cr (FY24) to ₹1,910 cr (FY26) and ₹690 cr in Q1FY27 alone (+129%), at an EBITDA margin of ~11-12%. A ₹1,614 cr QIP (Jul-2026) turned net debt into ~₹1,000 cr of net cash. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (FY29E falls as tax starts). The one broker with a public target (InCred, Add, ₹300) uses **P/E** (24x Jun-28 EPS). Under the house turnaround rule the window starts on 1-Apr-2026, after the first full recovery year: the stock's own forward P/E median since then (${n1(PEW.med)}x) moved by the cables and electricals peers' ${pc1(sector)} gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} The window is only six months and the stock re-rated after the QIP and the Q1 results: on the post-QIP weeks alone the rule gives ${ALT.postQip}x, **₹${tpAt(ALT.postQip)}**. We publish on the rule and would underwrite the post-break value only after two more quarters at the Q1 run-rate.`,
  arguments: [
    { h: 'The plant is two-thirds empty, so growth is cheap', p: `Utilisation was ${CAP.utilFy26.cables}% in cables and ${CAP.utilFy26.conductors}% in conductors in FY26; management guides ${CAP.utilGuide.fy27.cables}% / ${CAP.utilGuide.fy27.conductors}% in FY27 and ~60% in FY28. The order book was ₹${n0(OB.aug26)} cr on 11-Aug-2026 (₹${n0(OB.mar24)} cr at Mar-2024). We model revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr, below the ₹4,300-4,500 cr FY27 guidance, on capex of only ₹300 cr in FY27E.` },
    { h: 'Mix decides the margin', p: `Medium-voltage cables (11-33kV) earn 14-16%, 66kV and above 18-22%, conductors 9-10% and LV cables 8-9% (Q1FY27 call). 33kV cables alone were ₹${n0(X.SQ.at(-1).cables33kv)} cr of Q1FY27 sales (cables ₹${n0(MX.cablesCr)} cr, conductors ₹${n0(MX.conductorsCr)} cr). We model an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, inside the 11-13% guidance.` },
    { h: 'A short record, one big customer group, and accounts still being cleaned up', p: 'Three full years of operation; Adani group orders are over 40% of the order book; the auditor qualified the FY25 and FY26 accounts on depreciation of the pre-insolvency assets (₹370 cr of prior-period depreciation was then booked in Q1FY27); the promoters lend to the company and a promoter-group company holds the ₹1,899 cr of resolution bonds. None of this is fatal, but it is why the record should be tested before it is capitalised at peer multiples.' },
    { h: `Valuation: ${rating} on the rule; the post-QIP re-rating is the swing`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x Sep-28E and ${n1(X.fwd27)}x FY27E. EV/EBITDA (${X.evMULT.base}x, same window) gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. InCred's 24x on our EPS is ₹${tpAt(24)}; the post-QIP window gives ₹${tpAt(ALT.postQip)}. Every own-history yardstick except the last sits well below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance (promoter loans and bonds, board links)', v: 'AMBER' },
    { k: 'Accounting (qualified audit FY25-26, ₹370 cr catch-up)', v: 'RED' },
    { k: 'Predictability (three-year record, six-month window)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position (MV cables, conductors)', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first full quarter after the QIP; whether revenue holds near ₹700 cr a quarter and the margin near 11%.',
    'Order intake from customers other than Adani (board aim: Adani down to ~20% of the order book) and data-centre orders (₹435 cr in hand, target ₹1,000 cr by Mar-2027).',
    'New silane line (Sep-2026) and CCV line (by Mar-2027) coming on stream; a sixth CCV line ordered for Dec-2027.',
    'FY27 audit: whether the qualification on fixed assets and depreciation is removed, as management expects.',
    'Recovery of pre-insolvency receivables (₹978 cr) after the discharge from the CBI/ED proceedings (May-2026): any recovery would go to capital reserve, not profit.',
  ],
};

const ob = [...SA.map(r => [`Mar-${r.fy.slice(2)}`, r.orderBook]), ['11-Aug-26', OB.aug26]];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹343 cr in FY24, ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 6.0% in FY25, ~12% in FY26-29E', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB.mar24)} cr to ₹${n0(OB.aug26)} cr in 29 months`, unit: 'Unexecuted orders (₹ crore)', x: ob.map(r => r[0]), series: [{ name: 'Order book', values: ob.map(r => Math.round(r[1])), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
      { type: 'hbar', title: 'Q1FY27 sales: 33kV and 11kV cables lead', unit: '₹ crore, Q1FY27', x: ['33kV cables', '11kV cables', 'Other cables', 'AL-59 Zebra conductor', 'Moose conductor', 'Other conductors'], series: [{ name: 'Sales', values: [190.7, 109.3, n1(MX.cablesCr - 190.7 - 109.3), 120.9, 86.9, n1(MX.conductorsCr - 120.9 - 86.9)].map(Number), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.9' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹0.32 in FY24, ₹{{F.eps.1|n2}} in FY28E`, unit: 'EPS (₹; FY26 on post-QIP shares)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Utilisation: 34% / 20% in FY26, ~60% guided for FY28', unit: 'Capacity utilisation (%)', x: ['FY26', 'FY27 guide', 'FY28 guide'], series: [{ name: 'Cables', values: [34, 51, 60], fmt: 'pct0' }, { name: 'Conductors', values: [20, 40, 60], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation and call (FY27 cables guide 50-52%)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Apr-2026, ${n1(X.house.at(-1)[1])}x at 30-Sep`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; GAM estimates FY28E (post-QIP shares)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs InCred and the post-QIP sensitivity', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['InCred (8-Jul)', 'Post-QIP window (sensitivity)', 'GAM bull', 'GAM (base)', 'GAM bear'], series: [{ name: 'Target', values: [medTp, +tpAt(ALT.postQip).replace(/,/g, ''), X.SC.bull.tp, V.tp, X.SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GoodReturns (9-Jul-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.products, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

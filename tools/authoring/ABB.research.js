// ABB India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// orders, segments, moat, Q2CY26, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in ABB.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./ABB.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, rating, latest, medTp, fwdNow, trailPe, fwd, mv, byCY, eps26core, FACTOR, streetEps, ourVsStreet, GAIN } = X;
const P2 = require('./ABB.part2'), P3 = require('./ABB.part3'), P4 = require('./ABB.part4'), P5 = require('./ABB.part5'), P6 = require('./ABB.part6');
const peMult = MULT.base, up = t => pc((t / price - 1) * 100), Q2 = C.q2cy26, H1 = C.h1cy26;
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const c25 = SA.find(a => a.fy === 'CY25'), c24 = SA.find(a => a.fy === 'CY24');

const cover = {
  headline: 'ABB India: full order books, thinner margins, and a price that assumes they come back',
  lead: `ABB India (75% ABB group) makes electrification products, motors, drives, rail traction and automation systems in India. Revenue has grown ~16% a year since CY20 to ₹${n0(A.sales[b])} cr (CY25, continuing operations), and orders rose 36% in H1CY26 to a record ₹${n0(Q2.backlog)} cr backlog, led by data centres, rail and metals. But the EBITDA margin has fallen from ${n1(A.ebitdaMargin[A.labels.indexOf('CY24')])}% (CY24) to ${H1.ebitdaMarginPct}% in H1CY26 as metal costs, imported content and the rupee moved against it. The street values the stock on **P/E (55-75x on twelve-month EPS to mid- or end-2028)**, median target ₹${n0(medTp)}. We forecast EPS before one-offs of ₹${n1(eps26core)} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for CY26-28E, ${Math.abs(Math.round(ourVsStreet.CY27E))}% below the street for CY27E because we expect a slower margin recovery. Applying **${peMult}x** (ABB India's ${n1(OWN.med)}x forward-P/E median since Apr-2021 on EPS before one-offs, cut ${Math.abs(FACTOR.pe).toFixed(2)}% for the capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the stock re-rated in 2024 (forward P/E ~45x before, 74-95x since); on the post-Jan-2024 window the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}). Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Orders are not the problem', p: `Orders grew from ₹${n0(SA[0].orders)} cr (CY21) to ₹${n0(c25.orders)} cr (CY25) and +${H1.ordersGrowthPct}% in H1CY26; Q2CY26 orders were +${Q2.ordersGrowthPct}% with no large orders at all. Data centres were 15-17% of Q2 orders; Electrification orders rose 77%. About 40% of the ₹${n0(Q2.backlog)} cr backlog is executable within two quarters. Revenue growth of 15-18% a year to CY28E is well covered.` },
    { h: 'Margins are', p: `Segment EBIT margins fell in every business: Electrification ${c24.elMargin}% (CY24) to 14.8% (Q2CY26), Motion ${c24.moMargin}% to 12.0%, Process Automation ${c24.paMargin}% to 14.6%. Material cost rose from 55% of revenue to 63%; management will not promise mid-teens EBITDA and guides to 2-3 more quarters of pressure. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for CY26-28E; the street (PL) has 13.7% / 16.2% / 16.5%.` },
    { h: 'The parent and the portfolio', p: `ABB group takes royalty and trade-mark fees (4.2% of revenue, rising), group services (6.3%) and supplies 24% of revenue as purchases; some Indian orders are now booked by overseas ABB units. It also reshapes the listed company: Robotics was sold to the group on 1-Mar-2026 for ₹1,568 cr (gain ₹${n0(GAIN)} cr after tax), returned as a ₹90 dividend.` },
    { h: 'Valuation: the rule and the re-rating disagree', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our CY27E EPS. Its forward P/E was ~45x in 2021-23 and 74-95x since 2024; the since-2021 median is ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}; the post-2024 window would give ₹${n0(altTp.postBreak)}. Only a view that 2024-26 multiples and pre-2025 margins both return supports today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q3CY26 results (due mid-November 2026): whether price increases lift margins from 12.6% and whether orders hold after a +50% quarter.',
    'Metal prices (copper, aluminium, silver) and the rupee against the euro and Swiss franc.',
    'Data-centre and rail order flow; capacity at the second Nelamangala site.',
    'Leadership: T.K. Sridhar becomes MD on 1-Jan-2027; appointment of a new CFO.',
    'ABB group decisions on India (offshore booking of Indian orders, Rotork, further portfolio moves).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QS = SQ.map(q => q.q), FW = fwd.filter(x => x[0] >= '2021-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~16% a year since CY20; CY26-28E +15-18%', unit: 'Revenue (₹ crore); CY25 continuing; CY26-28E = GAM', x: 'fin.labels', from: 'CY19', to: 'CY28E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Orders and backlog: book-to-bill above 1 every year', unit: '₹ crore (as reported)', x: SA.map(a => a.fy), series: [{ name: 'Orders', values: SA.map(a => a.orders), fmt: 'num' }, { name: 'Year-end backlog', values: SA.map(a => a.backlog), fmt: 'num' }], labels: 'none', source: 'AR 2025 five-year summary' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 19% (CY24) to 12.7% (H1CY26); our path back to ~15.5%', unit: 'EBITDA margin (%); CY26-28E = GAM', x: 'fin.labels', from: 'CY19', to: 'CY28E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Segment EBIT margins: every segment fell in 2026', unit: 'Segment result / revenue (%)', x: [...SA.map(a => a.fy), ...QS.slice(2)], series: [{ name: 'Electrification', values: [...SA.map(a => a.elMargin), ...SQ.slice(2).map(q => q.elMargin)], fmt: 'pct' }, { name: 'Motion', values: [...SA.map(a => a.moMargin), ...SQ.slice(2).map(q => q.moMargin)], fmt: 'pct' }, { name: 'Process Automation', values: [...SA.map(a => a.paMargin), ...SQ.slice(2).map(q => q.paMargin)], fmt: 'pct' }], labels: 'last', min: 5, max: 25, source: 'AR segment notes; PL Capital (Q1/Q2CY26)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before one-offs: ₹20 (CY21) to ₹89 (CY24), down to ~₹70 in CY26E', unit: 'EPS before exceptional items (₹); CY26-28E = GAM', x: ['CY21', 'CY22', 'CY23', 'CY24', 'CY25', 'CY26E', 'CY27E', 'CY28E'], series: [{ name: 'EPS', values: [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => Math.round(X.EPSX[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (profit before exceptional items); GAM estimates' },
      { type: 'column', title: 'Fees and services paid to ABB group: ~10.5% of revenue', unit: '₹ crore', x: ['CY24', 'CY25'], series: [{ name: 'Royalty, technology and trade-mark fees', values: [C.royalty.royaltyTech.CY24 + C.royalty.trademark.CY24, C.royalty.royaltyTech.CY25 + C.royalty.trademark.CY25], fmt: 'num' }, { name: 'Group IT, management and other services', values: [C.royalty.groupServices.CY24, C.royalty.groupServices.CY25], fmt: 'num' }], labels: 'all', source: 'AR 2025 note 43' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~45x in 2021-23, 74-95x since 2024; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next calendar year\'s EPS before one-offs (x)', x: FW.map(x => x[0]), series: [{ name: 'Forward P/E', values: FW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWNP.med, text: `Since Jan-2024: ${n1(OWNP.med)}x`, color: '#8a6bb8' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS before exceptional items; GAM estimates for CY26-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes (1-27 Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.el, P3.mo, P3.pa, P3.moat, p.financials, P4.q2, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

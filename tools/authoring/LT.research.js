// Larsen & Toubro report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in LT.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) where the engine carries them.
const X = require('./LT.ctx');
const { C, F, V, A, n0, n1, pc, pc1, lcr, SA, SQ, b, price, shares, FY, Q1, CO, COP, MULT, ALT, altTp, SOTP, EPS, sector, rating, latest, medTp, fwdNow, fwd27, trailPe, coreNow, mv, stakePs, stakeMkt, core, BUILD, fy26Core, subPat, ppmMargin, PPMK, buyBelow, SUBS, byStake, shortName, DISC } = X;
const P2 = require('./LT.part2'), P3 = require('./LT.part3'), P4 = require('./LT.part4'), P5 = require('./LT.part5'), P6 = require('./LT.part6');
const B = SOTP.base, up = t => pc((t / price - 1) * 100);
const f26 = SA.at(-1), q27 = SQ[1], q26 = SQ[0];

const cover = {
  headline: 'Larsen & Toubro: a record order book, a margin that has not moved, and a price close to fair value',
  lead: `Larsen & Toubro is India's largest engineering and construction group (FY26 revenue ₹${n0(A.sales[b])} cr, profit before exceptional items ₹${n0(FY.recurringPat)} cr) and owns 66-74% of LTIMindtree, L&T Technology Services and L&T Finance. Its order book reached ${lcr(Q1.orderBook)} at Jun-2026 (+${Q1.orderBookGrowth}%), more than half of it abroad. Execution has lagged: revenue grew ${FY.revenueGrowth}% in FY26 against 15% guided and ${Q1.revenueGrowth}% in Q1FY27, with the West Asia conflict disrupting Gulf supply chains, and the project margin has stayed at 7-8%. The street values L&T as a sum of the parts, and so do we: the core business at ${MULT.base}x Sep-28E core earnings (its own forward P/E median since Apr-2021 of ${n1(CO.med)}x, adjusted for the capital-goods peers' ${pc1(sector)} five-year move) plus the three listed stakes at the 30-Sep-2026 close less ${DISC}% (₹${n0(stakePs)} a share). That gives {{dcf.tp|inr}}, {{dcf.upside|chg}} from ₹${n0(price)}: **${rating}**, a fraction below the BUY line.`,
  arguments: [
    { h: 'Orders are not the problem', p: `Order inflow rose ${FY.orderInflowGrowth}% in FY26 and ${Q1.orderInflowGrowth}% in Q1FY27; the order book is ${n1(Q1.orderBook / f26.ppmRev)}x project revenue and management sees ₹15 lakh cr of prospects for the rest of FY27. Gulf energy, Indian thermal power and European offshore wind are all adding to it.` },
    { h: 'Conversion and margin are', p: `Project revenue grew ${Math.round((q27.ppmRev / q26.ppmRev - 1) * 100)}% in Q1FY27 and the project margin was ${n1(q27.ppmEbitda / q27.ppmRev * 100)}% (7.8% for three years running). About half the book is fixed-price and 37% is in the Middle East. We forecast a margin of ${n1(ppmMargin[0])}% in FY27E rising to ${n1(ppmMargin[2])}% by FY29E; management guides to about 7.8%.` },
    { h: 'Profit growth leans on things below EBITDA', p: `Q1FY27 profit rose ${Q1.patGrowth}% because other income rose ${Q1.otherIncomeGrowth}% to ₹${n0(Q1.otherIncome)} cr, which management says is not the new norm. The exit of Nabha Power and the Hyderabad Metro helps finance cost. We forecast EPS of ₹${n0(F.eps[0])}, ₹${n0(F.eps[1])} and ₹${n0(F.eps[2])} for FY27-29E, with the subsidiaries' share taken from our own LTM, LTTS and LTF models.` },
    { h: 'Valuation: fair on the rule, with a wide range around it', p: `At ₹${n0(price)} L&T trades at ${n1(fwd27)}x FY27E and ${n1(fwdNow)}x FY28E consolidated EPS; after taking out the stakes at a 20% discount, the core is at ${n1(coreNow)}x FY28E. The rule gives {{dcf.tp|inr}}. The core multiple re-rated from ~20x to ~30x in 2023: the post-2023 window alone gives ₹${n0(altTp.postBreak)}, the brokers' 22.5-25x on our numbers ₹${n0(altTp.pl)}-${n0(altTp.mosl)}. We underwrite the rule's value. Street median: ₹${n0(medTp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Operating margin (Screener basis)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): project revenue growth, the Infrastructure margin after Q1\'s provisions, and whether other income stays near Q1\'s level.',
    'Large Gulf hydrocarbon awards that management expects in the coming quarters.',
    'The West Asia conflict and shipping through the Strait of Hormuz: supply chains for Gulf solar and hydrocarbon jobs.',
    'Completion of the Hyderabad Metro sale to the Telangana government\'s company.',
    'Net working capital against the ~10% guided for Mar-2027 (4.9% at Jun-2026).',
    'First commitments under Lakshya 31: green hydrogen, data centres and electronics.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const NM = { iu: 'Infrastructure & Urban', econv: 'Energy - Conventional', egreen: 'Energy - Green', mp: 'Manufacturing & Precision' };
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'The order book grew 28% in FY26 and 27% to June', unit: 'Order book (₹ crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Order book', values: [SA.at(-2).orderBook, q26.orderBook, f26.orderBook, q27.orderBook], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Revenue: +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} in FY27-29E on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Project margin: 9.0% in FY22, 7.7-7.8% since FY24', unit: 'Projects & Manufacturing EBITDA margin (%)', x: [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Project margin', values: [...SA.map(a => Math.round(a.ppmEbitda / a.ppmRev * 1000) / 10), ...ppmMargin.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 6, max: 10, source: 'Q4FY26 presentation (restated); GAM estimates' },
      { type: 'column', title: 'Q1FY27 revenue growth by project segment', unit: 'Year-on-year change (%)', x: PPMK.map(k => NM[k]), series: [{ name: 'Q1FY27', values: PPMK.map(k => Math.round((q27[k + 'Rev'] / q26[k + 'Rev'] - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation (28-Jul-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit: core business and share of listed subsidiaries', unit: '₹ crore (before exceptional items)', x: ['FY26', ...BUILD.map(x => x.y)], series: [{ name: 'Core business', values: [Math.round(fy26Core), ...BUILD.map(x => Math.round(x.core))], fmt: 'num' }, { name: 'Share of listed subsidiaries', values: [Math.round(subPat(2026)), ...BUILD.map(x => Math.round(x.subs))], fmt: 'num' }], labels: 'all', source: 'GAM Research; our LTM, LTTS and LTF models' },
      { type: 'column', title: `The sum of the parts: the core is ${Math.round(B.core / B.perShare * 100)}% of our value`, unit: '₹ per share (base case)', x: ['Core business (P/E)', ...SUBS.map(s => shortName(s))], series: [{ name: 'Value', values: [Math.round(B.core), ...SUBS.map(s => Math.round(byStake[s].ps))], fmt: 'inr' }], labels: 'all', source: 'GAM Research; stakes at the 30-Sep-2026 close less 20%' },
    ] },
    { pair: [
      { type: 'line', title: `Core forward P/E: ~20x to early 2023, ~30x since; median ${n1(CO.med)}x`, unit: '(Price − stakes at market less 20%) ÷ next-year core EPS (x)', x: core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: core.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: CO.med, text: `Since Apr-2021: ${n1(CO.med)}x` }, { v: COP.med, text: `Since Apr-2023: ${n1(COP.med)}x`, color: '#888' }], source: 'Screener.in weekly prices; GAM Research' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (after Q1FY27 results)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports dated 27 to 30-Jul-2026; median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.orderBook, P2.industry, P3.projects, P3.subsidiaries, P3.realtyExits, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

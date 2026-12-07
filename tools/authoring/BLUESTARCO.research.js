// Blue Star report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, segments, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in BLUESTARCO.ctx.js; forecast and valuation figures are live tokens.
const X = require('./BLUESTARCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, QL, SA, C, Q1, n0, n1, n2, pc1, price, mv, PE, PEB, sector5, MULT, ALT, epsSep, rating, latest, medTp } = X;
const P2 = require('./BLUESTARCO.part2'), P3 = require('./BLUESTARCO.part3'), P4 = require('./BLUESTARCO.part4'), P5 = require('./BLUESTARCO.part5'), P6 = require('./BLUESTARCO.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const cover = {
  headline: 'A good growth business on a thin margin, priced as if the 2024-25 boom were normal',
  lead: `Blue Star is India's largest listed air-conditioning contractor and the No. 3-4 room-AC brand: ₹12,402 cr of FY26 revenue, 55% from MEP projects and commercial air conditioning (with ~30% of data-centre MEP work) and 43% from room ACs and commercial refrigeration. FY26 was a poor cooling year and Q1FY27 worse for margins: room-AC sales grew 21% but the Unitary EBIT margin fell to ${n1(Q1.upMargin)}% because only ~5% of a ~13% cost rise could be passed on. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below every broker for FY28. The street values the stock on **P/E on FY28E EPS** (40-50x, mostly by segment). The house rule takes Blue Star's own forward P/E median since April 2021 on EPS before one-offs (${n1(PE.med)}x) and applies the ${pc1(sector5)} by which appliance and electrical peers trade below their five-year medians: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The stock's own history breaks in 2024 (yearly median forward P/E 29-33x in FY22-FY24, 68-69x in FY25-FY26); on the post-2024 window the same method gives ~₹${tpAt(ALT.postBreak)}. We publish on the rule and flag the break.`,
  arguments: [
    { h: 'Two real growth engines', p: `Data-centre MEP orders of ~₹1,500 cr in Q1FY27 lifted the order book to a record ₹${n0(Q1.orderBook)} cr (+${n1(Q1.orderBookYoY)}%); management expects ~₹1,350-1,400 cr of data-centre revenue in FY27 and ~₹2,100 cr in FY28. Room ACs are under-penetrated and Blue Star holds ~14% by value. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'But margins are a contractor\'s and a price-taker\'s', p: `Projects earn a 6.5-7% EBIT margin by management's own guidance; room ACs earned 8.2% in FY26 and ${n1(Q1.upMargin)}% in Q1FY27, when competitors' cheaper old stock capped price rises. EBITDA margin has never exceeded 7.5%. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; the street's FY28E EPS of ₹35.8-41 needs 7.3-7.7%.` },
    { h: 'Growth has consumed the cash', p: 'Six years of operating cash flow (₹1,815 cr) went into capex (₹1,784 cr); dividends and working capital were funded by a ₹1,000 cr QIP in 2023 and a land sale. Net cash swings with the AC season (₹176 cr at Mar-2026, ₹900 cr at Jun-2026). ROE fell from 21% to 16% in FY26; we expect {{F.roe.1|pct0}} in FY28E.' },
    { h: 'Valuation: the rule says the price is far too high', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, against a ${n1(PE.med)}x forward median since 2021 and peers ${pc1(sector5)} below their own five-year medians. Our ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}) and the DCF (₹${n0(mv('dcf').value)}) agree that today's price needs growth well beyond FY29. The street median target is ₹${n0(medTp)}; the bull case is {{scen.bull.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the Unitary Products EBIT margin recovers from 2.9% after the festive season, as management promised.',
    'Data-centre MEP order inflow against the ₹3,000 cr FY27 guide, and its conversion into revenue in H2FY27.',
    'Summer 2027: the March and June quarters decide room-AC volumes, pricing and dealer stocks.',
    'Room-AC prices: whether the ~8 points of cost increase not yet passed on can be taken in the off-season.',
    'Exports: first evidence of the extra USD100 mn a year targeted from FY28 (US tariffs permitting).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Projects grow steadily; room ACs spike every March and June quarter', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'EMP & Commercial AC', values: SQ.map(q => q.empRev), fmt: 'num' }, { name: 'Unitary Products', values: SQ.map(q => q.upRev), fmt: 'num' }, { name: 'Prof. Electronics', values: SQ.map(q => q.peRev), fmt: 'num', color: '#8a8f98' }], minLabel: 900, source: 'Earnings-call CFO remarks, Q1FY26-Q1FY27' },
      { type: 'line', title: `Segment EBIT margins: projects 6.5-9%, room ACs from 10.4% to ${n1(Q1.upMargin)}% in one quarter`, unit: 'Segment result (EBIT), % of revenue', x: QL, series: [{ name: 'EMP & Commercial AC', values: SQ.map(q => q.empEbitMargin), fmt: 'pct' }, { name: 'Unitary Products', values: SQ.map(q => q.upEbitMargin), fmt: 'pct' }], labels: 'last', source: 'Earnings-call CFO remarks' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: a dip in FY27E, then back to ~7.4%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 9, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Order book: a record ₹${n0(Q1.orderBook)} cr at Jun-2026 on data centres`, unit: 'Carried-forward order book (₹ crore)', x: QL, series: [{ name: 'Order book', values: SQ.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Earnings calls' },
      { type: 'column', title: `EPS before one-offs: ₹${n1(X.epsAdj[2023])} (FY23) to ₹${n1(X.epsAdj[2026])} (FY26); ₹${n1(F.eps[2])} in FY29E`, unit: 'EPS (₹), FY23 ex land gain, FY26 ex Labour-Code charge', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [X.epsRep[2021], X.epsRep[2022], X.epsAdj[2023], X.epsRep[2024], X.epsRep[2025], X.epsAdj[2026], ...F.eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY24 and Q4FY26 call (one-offs); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~30x until 2024, ~68x in 2024-26, ${n1(X.fwdNow)}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: X.fwdAdjW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdAdjW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PE.med, text: `Median since Apr-21: ${n1(PE.med)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS are GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports, 7-22 Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

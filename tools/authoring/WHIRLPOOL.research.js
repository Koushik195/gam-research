// Whirlpool of India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, products and Elica, the parent's exit, moat, Q1FY27 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in WHIRLPOOL.ctx.js; forecast and
// valuation figures are live tokens.
const X = require('./WHIRLPOOL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, C, Q1, S, n0, n1, n2, pc1, price, mv, PE, PEB, PEL, sector5, MULT, ALT, epsSep, rating, medTp, ASOF } = X;
const P2 = require('./WHIRLPOOL.part2'), P3 = require('./WHIRLPOOL.part3'), P4 = require('./WHIRLPOOL.part4'), P5 = require('./WHIRLPOOL.part5'), P6 = require('./WHIRLPOOL.part6');
const SG = require('../../data/raw/WHIRLPOOL/research/segments.json'), SQ = SG.quarterly, QL = SQ.map(q => q.q);
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const cashPs = A.cash[b] / X.shares;

const cover = {
  headline: 'A cash-rich No. 2 in refrigerators and washers, a parent heading for the exit, and a house rule that reads its depressed earnings as cheapness',
  lead: `Whirlpool of India makes refrigerators (52% of FY26 standalone sales), washing machines (29%) and sells ACs (11%), and owns 100% of Elica India (kitchen hoods and hobs). It is No. 2 by volume in multi-brand outlets in refrigerators and washers, but its EBITDA margin has fallen from 11.2% in FY20 to 6.0% in FY26 and 5.1% in Q1FY27, as the Middle East war, the rupee, new energy norms and e-waste costs hit an industry that cannot pass on prices. About ₹${n0(A.cash[b])} cr of cash (₹${n0(cashPs)} a share) earns almost half of profit before tax. The US parent has cut its stake from 75% to 39.76% since 2024 and on 22-Sep-2026 said it was exploring a "control transaction"; no buyer, price or open offer existed on ${X.ASOF_TXT}. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E. Most brokers use **P/E**. The house rule takes the stock's own forward P/E median since April 2021 on EPS before one-offs (${n1(PE.med)}x, FY23 left out as a trough) and the ${pc1(sector5)} by which appliance and electrical peers trade below their five-year medians: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} We flag the result: that median was set while the parent held 75% and earnings were depressed; since the parent announced its exit (Feb-2025) the same method gives ~₹${tpAt(ALT.postBreak)}, over the last 12 months ~₹${tpAt(ALT.last12)}, and the two current broker targets average ₹${n0(medTp)}.`,
  arguments: [
    { h: 'A real franchise in a price-taking industry', p: `No. 2 by MBO volume in refrigerators and washers and No. 1 in direct-cool refrigerators; share up ~30-35bp in Q1FY27; ACs +50% and front-load volumes +80%; Elica India +26%. But EBITDA margin was 11-12% in FY18-FY20 and 5.6-6.9% since FY22: rivals (LG, Samsung, Haier, Godrej) do not follow price rises, and Whirlpool lost share the one time it led (2022). We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Cash is half the profit and a fifth of the value', p: `₹${n0(A.cash[b])} cr of cash and deposits and no debt; other income (mostly interest) was 39-53% of profit before tax in FY23-FY26. Management promises a plan for the cash within 12 months (capacity, products, acquisitions, "other options"); it has ruled out nothing but has not offered a buy-back. ROE is 7%; we expect {{F.roe.1|pct0}} in FY28E.` },
    { h: 'The parent: overhang and option at once', p: 'Whirlpool Corp sold 24% in Feb-2024 and 11.24% in Nov-2025 (at ₹1,045), said it would go to ~20%, and failed to agree a price with Advent in Dec-2025. New 30-year brand and 10-year technology licences (Oct-2025) protect the business from a change of control. A buyer of the 39.76% would have to offer for another 26%; until a deal is signed, every report of one moves the price, and a market sale would weigh on it.' },
    { h: 'Valuation: the rule and the market disagree by a factor of two', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}; EV/EBITDA gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)}; ICICI Securities (Sell, ₹730) and Jefferies (Hold, ₹850) are far lower. We publish on the rule, as the house rule on regime breaks requires, and say plainly that the base multiple comes from a different ownership regime.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'The parent\'s next step: a signed control sale (with a mandatory open offer for 26%), another market sale, or no sale.',
    'Q2FY27 results (due by mid-November 2026): the "very challenging" Jul-Sep quarter, after the April-May price increases took full effect.',
    'Management\'s plan for ~₹2,500 cr of cash, promised within 12 months of Aug-2026: capacity, acquisitions or a return to shareholders.',
    'E-waste: any settlement of the recycling-price dispute would release part of the ₹143 cr provision.',
    'Summer 2027: refrigerator and AC demand, and whether price increases hold.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = X.ST.slice().sort((a, c) => a.tp - c.tp);
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const pxW = S.charts.price.Price.filter(([d]) => d >= '2023-04-01' && d <= ASOF).concat([[ASOF, price]]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: a record ₹${n0(Q1.revenue)} cr in Q1FY27 (+${n1(Q1.revenueYoY)}%)`, unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated, as reported)' },
      { type: 'line', title: `EBITDA margin: 8.7% in Q1FY26, ${n1(Q1.ebitdaMargin)}% in Q1FY27`, unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Screener.in; Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 11.2% in FY20; we assume 4.3% in FY27E and 6.5% by FY29E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 13, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n1(X.epsAdj[2020])} in FY20, ₹${n1(X.epsAdj[2026])} in FY26, ₹${n1(F.eps[0])} in FY27E`, unit: 'EPS (₹), before exceptional items', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [2020, 2021, 2022, 2023, 2024, 2025, 2026].map(y => X.epsAdj[y]).concat(F.eps).map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (exceptional items after tax removed); GAM estimates' },
      { type: 'line', title: 'The parent\'s stake: 75% to 51% (Feb-2024) to 39.76% (Nov-2025)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoter (Whirlpool Corp.)', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Indian institutions', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Share price: ₹2,367 in Oct-2024, a 52-week low of ₹706 (18-Sep-2026), ₹${n0(price)} on 30-Sep-2026`, unit: '₹ per share (weekly close)', x: pxW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Share price', values: pxW.map(x => Math.round(x[1])), fmt: 'inr', thin: true }], labels: 'last', source: 'Screener.in weekly prices; exchange data' },
      { type: 'line', title: `Forward P/E: 50-90x while the parent held 51-75%, ~${n1(X.fwdNow)}x FY28E now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: X.fwdAdjW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdAdjW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PEL, text: `Last 12 months: ${n1(PEL)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS are GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (dates as shown); GAM Research' },
      { type: 'hbar', title: 'What the same method gives on other windows', unit: '₹ per share (Sep-28E EPS × multiple)', x: [`Since Apr-21 (base, ${MULT.base}x)`, `Since Feb-25 (${ALT.postBreak}x)`, `Last 12 months (${ALT.last12}x)`, `Own de-rating (${ALT.ownMove}x)`, 'Share price'], series: [{ name: 'Value', values: [V.tp, +tpAt(ALT.postBreak).replace(/,/g, ''), +tpAt(ALT.last12).replace(/,/g, ''), +tpAt(ALT.ownMove).replace(/,/g, ''), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: `Since Apr-21 (base, ${MULT.base}x)`, source: 'GAM Research (WHIRLPOOL.ctx.js)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.products, P3.parent, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

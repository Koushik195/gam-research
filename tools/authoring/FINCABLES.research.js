// Finolex Cables report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in FINCABLES.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./FINCABLES.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, CO, sector, MULT, SOTP, altTp, stakePs, stakeMkt, rating, latest, medTp, coreSepNow, Q1 } = X;
const P2 = require('./FINCABLES.part2'), P3 = require('./FINCABLES.part3'), P4 = require('./FINCABLES.part4'), P5 = require('./FINCABLES.part5'), P6 = require('./FINCABLES.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const B = SOTP.base;

const cover = {
  headline: 'A house-wire brand losing margin, a fibre windfall and a pipes stake; the price already pays for the windfall',
  lead: `Finolex Cables makes electrical wires and cables (87% of FY26 standalone revenue of ₹6,321 cr), optical fibre and telecom cable (8%) and sells a little FMEG; it is debt-free with ~₹2,600 cr of liquid treasury and owns 32.39% of Finolex Industries (₹${n0(stakeMkt)} cr at market). Q1FY27 profit rose 59% on copper and a global fibre shortage (fibre EBIT ₹${n1(Q1.ccRes)} cr vs ₹1.3 cr), and the stock rose ~80% from March to ₹${n0(price)}. We forecast standalone EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E. The street values Finolex as a **sum of the parts**: core P/E plus the Finolex Industries stake (Geojit 24x FY28E + stake; Anand Rathi 20x + stake at a 40% discount). On the house rule the core is worth **${MULT.base}x** Sep-28E core EPS of ₹${n2(B.coreEps)} (its own core forward median since 2021, ${n1(CO.med)}x, moved by the cables and electricals peers' ${pc1(sector)}) and the stake ₹${n0(stakePs)} a share (market less 20%): a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The post-Q1 street median is ₹${n0(medTp)}; the street's own method on our EPS gives ₹${n0(altTp.street24)}.`,
  arguments: [
    { h: 'The core cable margin has been falling for six years', p: 'Electrical-cables EBIT margin 15-16% (FY19-FY20), 12-13% (FY21-FY24), 10.3% (FY26 and Q1FY27). Building wire, ~60% of the segment, grew low single digits in Q1FY27, and it is where UltraTech (from 1-Sep-2026) and Adani are entering. Finolex has little exposure to power and EHV cables, where the boom has been.' },
    { h: 'Fibre is a windfall, and management says so', p: `Fibre prices tripled on AI and data-centre demand; Q1FY27 communication-cables margin ~30% on cheap inventory. Management: "refrain from annualising"; low double digits by year-end. Capacity doubles to 8 mn fibre-km and Finolex now makes its own preform: a real option, but fibre has boom-bust form (FY19 13.5%, then ~2% for five years).` },
    { h: 'A quarter of the value is a treasury and a stake you cannot easily realise', p: `~₹2,600 cr of mutual funds and cash plus a ₹${n0(stakeMkt)} cr stake in Finolex Industries (which owns 14.51% of Finolex Cables back). The cross-holding is tied up in a decade-old Chhabria family dispute still in the Bombay High Court; standalone ROE is only ~13% because the cash earns 6%.` },
    { h: `Valuation: ${rating}; every method we ran is below the price`, p: `The market pays ${n1(coreSepNow)}x our Sep-28E core EPS after taking out the stake; five years of history say ${n1(CO.med)}x. SOTP ₹${n0(mv('pe').value)}, EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}; the post-2023 window gives ₹${n0(altTp.post)} and the street's 24x core multiple ₹${n0(altTp.street24)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family dispute, cross-holding)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position (house wire)', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how fast the communication-cables margin falls from ~30% as low-cost fibre stock runs out.',
    'Fibre draw capacity at 8 mn fkm from end-Q2FY27; preform stabilisation; decision on preform phase 2 (~₹100 cr).',
    'Ultravolt\'s pricing in house wire and Finolex\'s building-wire volumes.',
    'Copper prices: they drive reported growth and inventory gains or losses.',
    'Any move on the Finolex Industries cross-holding or the Bombay High Court case on the 2018-19 votes.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore, standalone)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Electrical-cables EBIT margin: 16.0% (FY20) to 10.3% (FY26)', unit: 'Segment EBIT margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Electrical cables', values: SA.map(r => r.ecMargin), fmt: 'pct' }], labels: 'all', min: 6, max: 18, source: 'Annual reports (segment notes)' },
    ] },
    { pair: [
      { type: 'column', title: 'Fibre: ₹1-3 cr of EBIT a quarter, then ₹53 cr', unit: 'Communication cables EBIT (₹ crore)', x: QL, series: [{ name: 'EBIT', values: SQ.map(q => q.ccRes), fmt: 'n1' }], labels: 'all', source: 'Quarterly results filings' },
      { type: 'line', title: 'EBITDA margin: 9.4% (Q1FY26) to 12.3% (Q1FY27)', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 5, max: 14, source: 'Screener.in (standalone)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹18.5 in FY21, ₹40.7 in FY26, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹, standalone)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'What the price buys (₹ per share, 30-Sep-2026)', unit: '₹ per share', x: ['Share price', 'Finolex Industries stake at market', 'Liquid treasury', 'Left for the cable business'], series: [{ name: '₹', values: [price, stakeMkt / X.shares, 2625 / X.shares, price - (stakeMkt + 2625) / X.shares].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 6-8; NSE closes; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(CO.med)}x median since 2021, ${n1(X.core.at(-1)[1])}x at the last point`, unit: 'Price less the FIL stake ÷ next-year core EPS (x)', x: X.core.map(x => x[0]), series: [{ name: 'Core forward P/E', values: X.core.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; standalone EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 12-21 Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.electrical, P3.fibre, P3.fmeg, P3.stake, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

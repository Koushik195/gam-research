// KEI Industries report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in KEI.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KEI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, latest, medTp, segM, tpAt, POST } = X;
const P2 = require('./KEI.part2'), P3 = require('./KEI.part3'), P4 = require('./KEI.part4'), P5 = require('./KEI.part5'), P6 = require('./KEI.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A good cable business climbing the voltage ladder; after a 22% fall the price is about right',
  lead: `KEI makes power cables from low-tension to 400kV extra-high-voltage (EHV), house wires and a little EPC: ₹11,748 cr of revenue in FY26, 59% of it now sold through dealers, ~16% exported, net cash ₹850 cr (Jun-2026). EPS has tripled since FY21 to ₹96.1, but FY26 volume grew only 6% because the plants were full; the ₹2,000 cr Sanand plant is now ramping up. Q1FY27 profit rose 40% on a record 12.4% margin, though sales grew 23% against 33-35% at peers. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E, inside the street's range. The street values KEI on **P/E on FY28E-Sep-28E EPS** (40-45x). The house rule (its own forward P/E median since 2021, ${n1(FM.median)}x, moved by the cables and electricals peers' ${pc1(sector)}) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} KEI re-rated from 10-26x to 21-49x forward in 2023; on the post-re-rating window the same method gives ${ALT.post}x (₹${tpAt(ALT.post)}); at the street's 40-45x our EPS gives ₹${tpAt(40)}-${tpAt(45)}.`,
  arguments: [
    { h: 'Moving up the ladder, and it shows in the margin', p: `EHV sales rose 82% in FY26 and 47% in Q1FY27 (operating margin ~15%), dealers sell 59% of output (51% a year earlier) and EPC is down to 5% of segment revenue. After six years at 10-11%, the EBITDA margin hit 12.4% in Q1FY27, above management's own 11-12% guidance.` },
    { h: 'Growth now depends on filling Sanand', p: `FY26 volume +6.2% with the plants full; Q1FY27 sales +23% vs peers' 33-35%. Sanand (₹6,000 cr potential, 50% of phase 1 used by August, EHV by Mar-2027) and a new ₹700 cr Salarpur plant should restore 17-18% volume growth. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and C&W EBIT margin ${segM('cw').map(n1).join(' / ')}%.` },
    { h: 'New money is aiming at KEI\'s growth channel', p: 'UltraTech\'s Ultravolt started making house wires on 1-Sep-2026; Adani has a cables JV. KEI\'s wires business is smaller than the leaders\' and priced 3-4% below them. Cables need approvals that entrants lack, which protects EHV and institutional sales, not retail wires.' },
    { h: 'Valuation: HOLD; the cheap end of a re-rated range', p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x, below KEI's ${n1(POST.med)}x post-2023 median. EV/EBITDA gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. All seven post-Q1 targets (₹5,700-6,630; median ₹${n0(medTp)}) are above the price; the gap is the multiple, not the earnings.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family board, CMD pay)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position (wires)', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether revenue growth catches up with peers as Sanand ramps, and whether the 12%+ margin holds.',
    'Ultravolt\'s pricing in house wires in its first months; KEI\'s dealer share.',
    'Sanand EHV line commissioning (guided by Mar-2027) and EHV orders.',
    'Exports: Middle East shipments and US duties; the ₹822 cr export order book.',
    'Copper and aluminium prices: they drive reported growth both ways.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 10-11% for six years, ~12% from FY27E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 14, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 segment profit: cables and wires are 97% of it', unit: 'Segment EBIT (₹ crore)', x: ['Cables & Wires', 'EPC', 'SS wire'], series: [{ name: 'EBIT', values: [SA.at(-1).cwRes, SA.at(-1).epcRes, SA.at(-1).ssRes].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'line', title: 'Dealer share of sales: 51% to 59% in a year', unit: 'Sales through dealers and distributors (%)', x: SQ.filter(q => q.dealerPct).map(q => q.q), series: [{ name: 'Dealer share', values: SQ.filter(q => q.dealerPct).map(q => q.dealerPct), fmt: 'pct' }], labels: 'all', min: 40, max: 65, source: 'Company presentations and calls' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹30 in FY21, ₹96 in FY26, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'C&W EBIT margin: 13.6% in Q1FY27, a record', unit: 'C&W segment EBIT margin (%)', x: QL, series: [{ name: 'C&W EBIT margin', values: SQ.map(q => Math.round(q.cwRes / q.cwRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 15, source: 'Quarterly results (segment notes)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 4-Aug to 11-Sep-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cables, P3.epc, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

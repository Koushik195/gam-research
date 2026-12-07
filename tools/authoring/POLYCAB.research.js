// Polycab India report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in POLYCAB.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./POLYCAB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, latest, medTp, segM, tpAt, POST, sectorB, BREAK } = X;
const P2 = require('./POLYCAB.part2'), P3 = require('./POLYCAB.part3'), P4 = require('./POLYCAB.part4'), P5 = require('./POLYCAB.part5'), P6 = require('./POLYCAB.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'India\'s cable leader, priced for a growth rate that copper is doing much of the work for',
  lead: `Polycab makes wires and cables (87% of FY26 revenue), fans, lights, switches and solar inverters (FMEG) and runs power and fibre projects (EPC): ₹28,884 cr of revenue in FY26, 30-31% of the organised cable market on its own estimate, net cash ₹3,990 cr. EPS has tripled since FY21 to ₹177.5. Q1FY27 revenue rose 39% but cable volumes only low-to-mid single digits; the rest was copper and aluminium. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E, close to the street. The street values the stock on **P/E on FY28E/Jun-28E EPS** (40-45x). The house rule (its own forward P/E median since 2021, ${n1(FM.median)}x, moved by the cables and electricals peers' ${pc1(sector)}) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} The stock re-rated from ~22-28x to ~35-38x forward in 2023; on the post-re-rating window the same method gives ${ALT.post}x (₹${tpAt(ALT.post)}); at the street's 40-45x our EPS gives ₹${tpAt(40)}-${tpAt(45)}.`,
  arguments: [
    { h: 'The best franchise in Indian cables', p: 'No.1 with 30-31% of the organised market (18% at listing), 3,900+ dealers and distributors selling ~90% of volume, 26 plants, net cash, 20-24% ROE. W&C volumes grew 18% in FY26 against an industry ~11-12% (management), and the segment earns 13-15% EBIT margins, above the 11-13% EBITDA range management guides to.' },
    { h: 'But near-term growth is mostly metal', p: `Q1FY27 W&C revenue +39% came with low-to-mid single digit volume; Polycab cut prices 3-4% in July as copper and aluminium fell. UltraTech's Ultravolt started making wires on 1-Sep-2026 and Adani has a cables JV. We model W&C EBIT margin at ${segM('wc').map(n1).join(' / ')}% and revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}.` },
    { h: 'FMEG has finally turned', p: `FMEG revenue +71% in Q1FY27 (solar inverters more than doubled) and EBIT margin 8.0% after losses in FY23-FY25. We model ${segM('fm').map(n1).join(' / ')}%, inside the 8-10% FY30 EBITDA goal, but FMEG is only 7% of revenue and ~2-4% of profit.` },
    { h: 'Valuation: the rule says SELL; the range is wide', p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x. EV/EBITDA gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. All seven post-Q1 brokers (₹10,160-11,900; median ₹${n0(medTp)}) are above the price. The gap is the multiple: the rule uses Polycab's 2021-26 history, which includes the cheaper pre-2023 years; we flag this as a regime break and show the alternatives.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (tax search, family pay and sales)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): W&C volume growth after the July price cut, and whether FMEG keeps a mid-single-digit margin outside the summer quarter.',
    'Ultravolt\'s pricing in house wires in its first months; any dealer-margin war.',
    'Copper and aluminium prices: they drive reported growth both ways.',
    'EHV plant start-up (due by end-2026) and first tenders; export recovery towards the >10% FY30 goal.',
    'Tax: any further appeal against the ITAT order on the 2023 search additions; the AY2024-25 appeal.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: ~13-14% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 segment profit: wires and cables are 94% of it', unit: 'Segment EBIT (₹ crore)', x: ['Wires & Cables', 'EPC', 'FMEG'], series: [{ name: 'EBIT', values: [SA.at(-1).wcRes, SA.at(-1).epcRes, SA.at(-1).fmRes].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 41' },
      { type: 'line', title: 'Segment EBIT margins: W&C 10-15%, FMEG never above 6%', unit: 'Segment EBIT margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Wires & Cables', values: SA.map(r => Math.round(r.wcRes / r.wcRev * 1000) / 10), fmt: 'pct' }, { name: 'FMEG', values: SA.map(r => Math.round(r.fmRes / r.fmRev * 1000) / 10), fmt: 'pct' }, { name: 'EPC', values: SA.map(r => Math.round(r.epcRes / r.epcRev * 1000) / 10), fmt: 'pct' }], labels: 'last', source: 'Company presentations; AR FY26 note 41' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹59 in FY21, ₹177 in FY26, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly W&C revenue: +39% in Q1FY27, mostly metal prices', unit: 'W&C segment revenue (₹ crore)', x: QL, series: [{ name: 'W&C revenue', values: SQ.map(q => Math.round(q.wcRev)), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 16-18 Jul-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.wires, P3.fmeg, P3.epc, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

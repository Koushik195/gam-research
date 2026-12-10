// R R Kabel report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in RRKABEL.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./RRKABEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, PEW, sector, MULT, ALT, epsSep, rating, latest, medTp, segM, tpAt } = X;
const P2 = require('./RRKABEL.part2'), P3 = require('./RRKABEL.part3'), P4 = require('./RRKABEL.part4'), P5 = require('./RRKABEL.part5'), P6 = require('./RRKABEL.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const mg = (r, v) => Math.round(r / v * 1000) / 10;

const cover = {
  headline: 'Wires and cables are finally earning; after a 2.9x run the price already assumes the 10.5% margin target',
  lead: `R R Kabel makes house wires and power cables (90% of FY26 revenue of ₹9,722 cr; about a quarter exported) and fans, lights and switches (FMEG, 10%). It is run by the Kabra family, which owns 61%. After four years at a 6-7% EBITDA margin, FY26 profit rose 58% and Q1FY27 profit 129%: W&C volume grew 16-17%, the W&C margin reached 9.9% and FMEG broke even for the first time. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E, at the top of the street's range. The street values R R Kabel on **P/E on FY28E EPS** (35x at Motilal Oswal and PL Capital; Choice's DCF implies 40x). R R Kabel listed in Sep-2023, so the house rule uses its own forward P/E since Jan-2024 (${n1(PEW.med)}x, every weekly close) moved by the cables and electricals peers' ${pc1(sector)} over the same window: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} The street's 35x on our Sep-28E EPS would give ₹${tpAt(35)}.`,
  arguments: [
    { h: 'Scale is finally showing in the margin', p: `W&C segment EBIT margin 7.4% (FY25), 8.9% (FY26), 9.9% (Q1FY27) on 16-17% volume growth; FMEG losses fell from ₹69 cr (FY24) to ₹33 cr (FY26) and to zero in Q1FY27. Management targets a 10.5% W&C margin by FY28; we model ${segM('wc').map(n1).join(' / ')}%.` },
    { h: 'Wires are three-quarters of the business, and that is where the new money is aimed', p: 'Cables are only ~27% of W&C sales; house wires earn the best domestic margin (11-12%) and are exactly where UltraTech\'s Ultravolt started on 1-Sep-2026 and Adani is heading. Citi and JM Financial name R R Kabel as more exposed than KEI. Domestic cables still earn only 6-7%.' },
    { h: 'An exporter with a real edge, and real exposure', p: 'Exports were 26% of FY26 revenue (₹2,550 cr), ~40% of them to the Middle East. They rebounded in Q1FY27 (29% of sales) after the Iran-war disruption, and the rupee\'s fall lifted exchange gains (other income ₹33 cr in Q1 vs ₹12 cr). Good for growth, but it adds war, tariff and currency risk to the copper risk.' },
    { h: `Valuation: ${rating} on the house rule; the street is far higher`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x Sep-28E and ${n1(X.fwd27)}x FY27E. The stock re-rated from ~20x forward in 2025 to ~30x after the Q1 beat. EV/EBITDA gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Post-Q1 targets range ₹2,596-3,000 (median ₹${n0(medTp)}); the gap is the multiple, not the earnings.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family board, group stake)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position (house wires)', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by early November 2026): whether FMEG stays near breakeven in its weak quarter and the W&C margin holds above 9%.',
    'Ultravolt\'s pricing in house wires in its first months, and R R Kabel\'s wire volume growth (~12% in Q1FY27).',
    'New cable lines at Waghodia and wire lines at Silvassa (FY27); 220kV capability under Project RRise.',
    'Copper prices and the rupee: they drive reported growth, inventory gains or losses and exchange gains.',
    'Closing of the ₹77 cr U M Cables (optical fibre cable) purchase from Usha Martin, approved on 24-Sep-2026.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 6-7% for four years, ~10% by FY28E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 12, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'W&C EBIT margin: 5.1% (Q2FY25) to 9.9% (Q1FY27)', unit: 'W&C segment EBIT margin (%)', x: QL, series: [{ name: 'W&C', values: SQ.map(q => mg(q.wcRes, q.wcRev)), fmt: 'pct' }], labels: 'all', min: 4, max: 11, source: 'Company presentations (segment results)' },
      { type: 'column', title: 'FMEG: losses shrinking, breakeven in Q1FY27', unit: 'FMEG segment EBIT (₹ crore)', x: QL, series: [{ name: 'FMEG EBIT', values: SQ.map(q => q.fmRes), fmt: 'n1' }], labels: 'all', source: 'Company presentations (segment results)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹12 in FY21, ₹44 in FY26, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Exports: ₹1,270 cr (FY23) to ₹2,550 cr (FY26)', unit: 'Revenue outside India (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Exports', values: SA.map(r => Math.round(r.exports)), fmt: 'num' }], labels: 'all', source: 'Annual reports (segment note, revenue by geography)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Jan-2024, ${n1(X.house.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 27-Jul to 2-Sep-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.wires, P3.fmeg, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

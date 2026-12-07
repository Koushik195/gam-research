// Clean Science report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, segments, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in CLEAN.ctx.js; forecast and valuation figures are live tokens.
const X = require('./CLEAN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, QL, SA, Q1, n0, n1, n2, pc1, price, mv, PE, PEB, sectorO, MULT, ALT, epsSep, rating, latest, medTp, tpAt, BREAK } = X;
const P2 = require('./CLEAN.part2'), P3 = require('./CLEAN.part3'), P4 = require('./CLEAN.part4'), P5 = require('./CLEAN.part5'), P6 = require('./CLEAN.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A great process business whose old molecules stopped growing; the house rule says BUY, the street and the cross-checks say the price is about fair',
  lead: `Clean Science makes MEHQ, BHA, anisole, guaiacol, 4-MAP and other niche chemicals by its own catalytic routes at a ~42% EBITDA margin, and is building a second business in HALS light stabilisers through its subsidiary Clean Fino-Chem. FY26 revenue was flat at ₹${n0(A.sales[b])} cr: the standalone business fell 12% (a lost 4-MAP customer, Chinese MEHQ pricing) while HALS sales tripled. Q1FY27 revenue rose 10% on HALS (22% of sales). We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, in line with the street. The street values the stock on **P/E on FY28E EPS** at 22-32x. The house rule takes Clean Science's own forward P/E median since January 2022 (IPO months skipped; ${n1(PE.med)}x) and applies the ${pc1(sectorO)} by which specialty-chemical peers trade below their medians over the same window: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The stock's own history breaks in 2025: since the promoters' 24% sale (${sd(BREAK)}-2025) the forward P/E median is ${n1(PEB)}x, and on that window the same method gives ~₹${n0(tpAt(ALT.postBreak))}. We publish on the rule and flag the break: our target is above every broker (median ₹${n0(medTp)}).`,
  arguments: [
    { h: 'The old business: superb margins, no growth', p: `Standalone revenue peaked at ₹936 cr in FY23 and was ₹815 cr in FY26, yet the EBITDA margin held at 43%: the process advantage is real. But Chinese producers make MEHQ from cheap hydroquinone, analysts report two Indian rivals with similar routes, and the top four molecules are still ~60% of sales. We model legacy revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}} with a slowly falling margin.` },
    { h: 'The new business: HALS is real but low-margin', p: `Clean Fino-Chem's outside sales rose from ₹45 cr (FY25) to ₹142 cr (FY26) and ₹${n0(Q1.cfclRevenue)} cr in Q1FY27, half exported, at a 15% EBITDA margin after ~₹850 cr of investment. Guidance: HALS ₹250-300 cr in FY27; NOR HALS with Geneus and a five-year Kemin contract add from FY28. We model CFCL at ₹${n0(X.SEG.cfcl.revenue[2])} cr and a 25% margin by FY29E.` },
    { h: 'Cash-rich and debt-free, but returns have fallen', p: 'No debt, ~₹430 cr of cash and funds, cash conversion of ~90%. But ROCE fell from 61% (FY21) to 21% (FY26) as capital moved into the subsidiary, and the founders have sold ~₹4,800 cr of stock since 2021 (IPO, 2023 and the August 2025 block), all secondary.' },
    { h: 'Valuation: the rule versus the street', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, against a ${n1(PE.med)}x forward median since 2022. The rule's ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}), the DCF (₹${n0(mv('dcf').value)}), the street (₹${n0(medTp)}) and the post-break window (~₹${n0(tpAt(ALT.postBreak))}) all say the price is roughly fair. The bull case is {{scen.bull.tp|inr}}, the bear case {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): standalone volumes after the Q1 supply disruption, and whether Q1 price rises held.',
    'HALS run-rate against the ₹250-300 cr FY27 guide, and CFCL\'s EBITDA margin (15% in Q1FY27).',
    'Performance Chemicals-2 commercialisation (guided November 2026) and the Geneus NOR-HALS line (Q3FY27).',
    'Kemin offtake (+20-40% from about Q3FY27) and any further capacity announcements.',
    'The DGTR anti-dumping case on HALS UV-770 imports, and Chinese MEHQ and hydroquinone prices.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Legacy sales slipped; Clean Fino-Chem filled the gap', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Legacy (standalone)', values: SQ.map(q => q.legRev), fmt: 'num' }, { name: 'Clean Fino-Chem (outside sales)', values: SQ.map(q => q.cfclRev), fmt: 'num', color: '#8a8f98' }], minLabel: 40, source: 'Q4FY26 and Q1FY27 decks; Screener.in' },
      { type: 'line', title: 'Legacy margin 40-46%; group margin down to 36% as HALS grows', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Legacy (on product sales)', values: SQ.map(q => q.legMargin), fmt: 'pct' }, { name: 'Group', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 25, max: 50, source: 'Company decks; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: from 51% (FY21) to ~35% as the mix changes', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 25, max: 55, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹27.8 peak in FY23; ₹{{F.eps.2|n1}} in FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Promoters sold a quarter of the company in August 2025', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 60-90x until 2022, ~60x until 2025, ~${Math.round(X.fwdNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PE.med, text: `Median since Jan-22: ${n1(PE.med)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS are GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 1-19 Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

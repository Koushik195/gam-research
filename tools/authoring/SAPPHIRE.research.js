// Sapphire Foods report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, India, Sri Lanka, rent and margins, the merger into Devyani, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in SAPPHIRE.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SAPPHIRE.ctx');
const { F, V, A, b, Q1, f26, n0, n1, n2, pc1, price, mv, HEV, sectorEv, evMULT, evALT, evAt, ebitdaSep28, rating, post, medTp, preMultAt, preEbitda, preEbitda26, evSepNow, SW, SQ, C, D, rawTp, rawUp } = X;
const P2 = require('./SAPPHIRE.part2'), P3 = require('./SAPPHIRE.part3'), P4 = require('./SAPPHIRE.part4'), P5 = require('./SAPPHIRE.part5'), P6 = require('./SAPPHIRE.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpPre = preMultAt(V.tp), J = C.business.storesJun26;

const cover = {
  headline: 'KFC is growing again, but the stock already trades at the multiple our rule gives; it is priced as 1.77 Devyani shares, and that is where the upside is',
  lead: `Sapphire runs ${n0(J.total)} restaurants: KFC and Pizza Hut for Yum! in south and west India, and Pizza Hut and Taco Bell in Sri Lanka. FY26 revenue was ₹${n0(A.sales[b])} cr (+8%), EBITDA (before rent) ₹${n0(f26.ebitda)} cr, and the owners lost ₹32 cr. KFC same-store sales turned positive in Q3FY26 and reached +${Q1.kfc.sssg}% in Q1FY27, when EBITDA after rent rose ${Q1.adjEbitdaGrowthPct}%. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E. The street values Sapphire on **EV/EBITDA** (20-22x after rent). The house rule (its own forward EV/EBITDA median since April 2022, ${n1(HEV.med)}x, adjusted by the QSR peers' ${pc1(sectorEv)} move against their medians over the same period) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr, less net debt including leases = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** That is ≈${n1(tpPre)}x after-rent EBITDA on the street's basis. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. **Sapphire is being merged into Devyani at 177 Devyani shares per 100** (exchange letters received in June 2026; CCI and NCLT approvals pending on 30-Sep-2026). As in our ACC report, the target is on Sapphire's own numbers and the swap value is a cross-check: ₹${n0(SW.atMkt)} at Devyani's price and ₹${n0(SW.atTp)} at our Devyani target of ₹${n0(SW.devTp)}, which would be a BUY. We flag that inconsistency rather than hide it.`,
  arguments: [
    { h: 'KFC has turned, and KFC is two-thirds of the business', p: `KFC India is 68% of revenue. After six quarters of flat or falling same-store sales, growth was +1%, +4% and +${Q1.kfc.sssg}% in the last three, daily sales per store recovered to ₹${Q1.kfc.adsK}k and the restaurant margin to ${Q1.kfc.romPct}%. Management guides 60-80 new KFC stores a year and wants transactions before margins. We model KFC India revenue +${n0(X.indiaRows[0].kfcG)}% / +${n0(X.indiaRows[1].kfcG)}% / +${n0(X.indiaRows[2].kfcG)}% (net new stores ${X.BL.netAdds.join(' / ')}).` },
    { h: 'Operating leverage is visible after rent, but profit stays thin', p: `Q1FY27 EBITDA after rent was ₹${n1(Q1.adjEbitda)} cr (${Q1.adjEbitdaMarginPct}% of revenue, +1.3 points). On our numbers it rises from ₹${n0(preEbitda26)} cr in FY26 to ₹${n0(preEbitda[2])} cr in FY29E. Depreciation and lease interest absorb most of it (EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}), and ${J.pizzaHut} Pizza Huts still lose money at restaurant level, so the P/E is meaningless.` },
    { h: 'On its own numbers the stock is fairly priced', p: `At ₹${n2(price)} the stock trades at ${n1(evSepNow)}x Sep-28E EBITDA against the ${evMULT.base}x the rule gives. Its own median since April 2022 is ${n1(HEV.med)}x, but QSR peers have lost ${Math.abs(Math.round(sectorEv))}% of their multiples over the same period. The street's median target is ₹${n0(medTp)} (${post.length} post-results notes, all positive). The cross-checks are lower (P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}). The rating is sensitive to the peer set: the sector median is Devyani itself, and without it the same rule gives ${evALT.exDev}x and ₹${n0(evAt(evALT.exDev))}, a BUY.` },
    { h: 'The merger is the real debate', p: `Since the announcement on 1-Jan-2026 Sapphire has traded ${n1(-SW.post.max)}-${n1(-SW.post.min)}% below 1.77 Devyani shares (${n1(-SW.gapNow)}% on 30-Sep-2026). If the scheme completes, what matters is Devyani's value, not Sapphire's multiple: our ₹{{dcf.tp|num}} equals the swap value only if Devyani is worth ₹${n0(SW.devNeeded)}, close to its price of ₹${n2(SW.devPx)} but ${n0(-SW.devNeededVsTp)}% below our own Devyani target. Completion would therefore be good news for the share on our own arithmetic.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin (before rent)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: D.governance.flag },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Merger: the Competition Commission\'s decision, then the NCLT petition (the exchange letters of 12-Jun-2026 allow six months to file), shareholder and creditor meetings and sanction; management expects completion by the end of FY27.',
    'Q2FY27 results (due by mid-November 2026): KFC same-store sales after +5% in Q1, Pizza Hut and Sri Lanka margins after the gas and wage increases.',
    'Devyani\'s share price: the swap value moves ₹1.77 for every rupee.',
    'Yum! development agreements for the merged company and the plan for Pizza Hut once one franchisee runs it.',
    'KFC store openings against the 60-80 a year guide (16 net in Q1FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = X.latest.slice().sort((a, c) => a.tp - c.tp), QF = SQ.filter(q => q.preIndAs != null), px = X.M.price.series.filter(([d]) => d <= X.ASOF);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹1,722 cr (FY22) to ₹${n0(A.sales[b])} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Same-store sales: KFC positive since Q3FY26, Pizza Hut just positive in Q1FY27', unit: 'Same-store sales growth (%)', x: SQ.map(q => q.q), series: [{ name: 'KFC India', values: SQ.map(q => q.kfcSssg), fmt: 'pct0' }, { name: 'Pizza Hut India', values: SQ.map(q => q.phSssg), fmt: 'pct0' }], labels: 'all', source: 'Motilal Oswal brand table (24-Jul-2026); Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: `EBITDA after rent: ₹${n1(QF[0].preIndAs)} cr (Q1FY26) to ₹${n1(QF.at(-1).preIndAs)} cr (Q1FY27)`, unit: 'Adjusted EBITDA, pre-Ind AS 116 (₹ crore)', x: QF.map(q => q.q), series: [{ name: 'EBITDA after rent', values: QF.map(q => q.preIndAs), fmt: 'num' }], labels: 'all', source: 'Company presentations; Motilal Oswal (24-Jul-2026)' },
      { type: 'donut', title: 'Where the revenue comes from (FY26)', unit: '% of FY26 revenue', x: ['KFC India', 'Pizza Hut India', 'Sri Lanka'], series: [{ name: 'Share', values: [f26.kfcRev, f26.phRev, f26.slRev].map(v => Math.round(v / f26.revenue * 1000) / 10), fmt: 'pct' }], source: 'AR FY26; Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹233 cr (FY23, with a tax asset), −₹32 cr (FY26), ₹{{F.pat.2|num}} cr in FY29E', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (owners\' share); GAM estimates FY27-29E' },
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x FY28E now vs a ${n1(HEV.med)}x median since Apr-2022`, unit: 'EV (incl. leases) ÷ next full-year EBITDA (x)', x: X.fwdEvChart.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EBITDA; FY27-28E GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Sapphire vs 1.77 Devyani shares: ${n1(-SW.gapNow)}% below on 30-Sep-2026`, unit: 'Sapphire price ÷ swap value − 1 (%), weekly closes', x: SW.gapChart.map(x => x[0]), series: [{ name: 'Premium / discount to swap value', values: SW.gapChart.map(x => x[1]), fmt: 'pct', thin: true }], labels: 'last', lines: [{ v: 0, text: 'Swap value', color: '#8c8c8c' }], source: 'Screener.in weekly closes; merger announced 1-Jan-2026' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the swap value', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'Swap value (Devyani\'s price)', 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), Math.round(SW.atMkt), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Dated notes Apr to Aug-2026 (see the street table); post-results median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.intl, P3.margins, P3.merger, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// IKS report, part B: cover, story in charts, and the merger of part2-4b (business, history, market and US policy, AI, TruBridge
// and Aquity, people and moat, latest quarter and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// risks, glossary, statement notes). Shared inputs in IKS.ctx.js / IKS.mult.js. Forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { F, A, b, MX, SG, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, tps, Q1, Y26, TB, BUILD, fwdNow, peSepNow, Q, restTop10, legUsdGrowth } = X;
const P2 = require('./IKS.part2'), P2b = require('./IKS.part2b'), P2c = require('./IKS.part2c'), P3 = require('./IKS.part3'), P3b = require('./IKS.part3b'), P4 = require('./IKS.part4');

const cover = {
  headline: `A superb operator makes a bigger, harder bet with borrowed money: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}; we start at ${rating}`,
  lead: `IKS Health does the clinical paperwork and billing of large US doctor groups and health systems from India (FY26 revenue ₹${n0(Y26.revenueCr)} cr, ~US$${Y26.usdRevenueM} m; ~13,000 people; EBITDA margin ~34%; ROE ~31%). It listed in Dec-2024 through a ₹2,498 cr offer for sale at ₹1,329; the Jhunjhunwala family owns 49% and founder-CEO Sachin Gupta 10%. In Jul-2026 it bought TruBridge, a US software and billing business for ~700 rural and community hospitals, for an enterprise value of ~US$557 m (~₹5,300 cr), all with debt: revenue nearly doubles, the margin drops to ~30% and leverage starts a little above 3x. We value it the way the street does — P/E — but at today's IT-sector multiples: ${peMult}x our Sep-28E EPS of ₹${n2(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. All six brokers we found say Buy; the three post-deal targets have a median of ₹${n0(medTp)}.`,
  arguments: [
    { h: 'The core business: excellent, but narrowing', p: `Q1FY27 dollar revenue +${n1(Q1.usdYoYPct)}% YoY with a ${n1(Q1.adjEbitdaPct)}% underlying margin, and EBITDA per employee up 22% in a year: AI and automation are showing up as profit. But the top five clients now pay ${n1(Q1.top5Pct)}% of revenue (${n1(Q1.top5Q1Fy26Pct)}% a year ago) and revenue from everyone outside the top ten fell from ₹${n0(restTop10[1])} cr to ₹${n0(restTop10[0])} cr. We model legacy dollar growth of ${legUsdGrowth.map(n1).join('% / ')}% (FY27-29E).` },
    { h: 'TruBridge: the Aquity playbook at four times the size', p: `IKS paid ~8x EBITDA for a business whose revenue management has already cut to ~US$300 m (from ~US$340 m) and whose rural-hospital customers face the 2025 Medicaid cuts. The plan — cut costs, offshore, cross-sell — worked with Aquity in 2023-25. We give TruBridge flat revenue and margins of ${X.ASJ.usdBuild.truBridgeMarginPct.join('% / ')}% (FY27-29E), against management's "early-to-mid 30s" for the group.` },
    { h: 'Earnings: strong growth, partly bought', p: `EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (+${n0(X.epsCagrFwd)}% a year), ~7% above ICICI Direct in FY28E because we expect faster debt repayment and a lower tax rate. TruBridge adds ~₹${n0(P2c.tbRows[1].eps)} of FY28E EPS and ~₹${n0(P2c.tbRows[2].eps)} of FY29E. Net debt (before leases) ~₹${n0(X.netDebtExLeases[0])} cr at Mar-27E, ~₹${n0(X.netDebtExLeases[2])} cr at Mar-29E.` },
    { h: 'Valuation: the street\'s multiple, not the sector\'s', p: `At ₹${n0(price)} IKS trades at ${n1(fwdNow)}x our FY28E and ${n1(peSepNow)}x Sep-28E. Its own forward P/E since six months after listing has a median of ${n1(MX.HB.med)}x; the nine IT peers have de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% against their own medians over the same window (Indian healthcare/BPM names: also ${Math.abs(MX.FHC.pe).toFixed(1)}%), giving ${peMult}x. The street's 32-34x FY28E assumes IKS escapes that re-pricing.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due around early Nov-2026, going by past years): the first quarter with TruBridge — its revenue run-rate vs US$75 m, integration costs, the combined tax rate and net debt.',
    'Medicaid: work requirements and six-monthly eligibility checks start around 1-Jan-2027 (states may delay to 2028); watch rural-hospital budgets and TruBridge bookings.',
    'Deleveraging: the term-loan margin steps down from SOFR + 275 bp as leverage falls; each quarter\'s net debt shows whether the FY30 goal (~₹300 cr) is credible.',
    'Client concentration: renewals or re-tenders at the top-five clients (42% of revenue).',
    'Supply: the promoters\' lock-in has ended; insiders (e.g. chairman Berjis Desai, due to retire in Sep-2026) have been selling in blocks.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsB = ['FY26', ...BUILD.map(r => r.y)];
const mgn = (i, k) => (k === 'leg' ? BUILD[i].legEb / BUILD[i].legInr : k === 'tb' ? BUILD[i].tbEb / BUILD[i].tbInr : F.ebitdaMargin[i] / 100) * 100;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹${n0(Q.sales[0])} cr to ₹${n0(Q.sales.at(-1))} cr in ten quarters`, unit: 'Revenue (₹ crore)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'ends', source: 'Screener.in (consolidated; before TruBridge)' },
      { type: 'line', title: 'EBITDA margin: ~34% in FY26; 32% in Q1FY27 after deal costs', unit: 'EBITDA margin (%), Screener basis', x: Q.labels, series: [{ name: 'EBITDA margin', values: Q.opm, fmt: 'pct0' }], labels: 'all', min: 15, max: 40, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'stacked', title: `Revenue nearly doubles with TruBridge: ₹${n0(A.sales[b])} cr (FY26) to ₹${n0(F.sales[2])} cr (FY29E)`, unit: 'Revenue (₹ crore)', x: yrsB, series: [{ name: 'IKS (legacy)', values: [A.sales[b], ...BUILD.map(r => Math.round(r.legInr))], fmt: 'num' }, { name: 'TruBridge', values: [0, ...BUILD.map(r => Math.round(r.tbInr))], fmt: 'num' }], labels: 'none', source: 'Screener.in (FY26); GAM estimates' },
      { type: 'line', title: 'Margins: legacy ~35%, TruBridge from ~22.5% to 28%', unit: 'EBITDA margin (%)', x: BUILD.map(r => r.y), series: [{ name: 'Legacy IKS', values: [0, 1, 2].map(i => +mgn(i, 'leg').toFixed(1)), fmt: 'pct' }, { name: 'TruBridge', values: [0, 1, 2].map(i => +mgn(i, 'tb').toFixed(1)), fmt: 'pct' }, { name: 'Group', values: [0, 1, 2].map(i => +mgn(i, 'grp').toFixed(1)), fmt: 'pct' }], labels: 'all', min: 15, max: 40, source: 'GAM estimates (legacy after the associate\'s loss and FY27 deal costs)' },
    ] },
    { pair: [
      { type: 'column', title: `Concentration: top-5 clients ${n1(Q1.top5Q1Fy26Pct)}% → ${n1(Q1.top5Pct)}% of revenue in a year`, unit: '% of quarterly revenue', x: SG.quarterly.q, series: [{ name: 'Top 5', values: SG.quarterly.top5Pct, fmt: 'pct' }, { name: 'Top 10', values: SG.quarterly.top10Pct, fmt: 'pct' }], labels: 'all', source: 'IKS Q1FY27 presentation' },
      { type: 'column', title: `Net debt: ~₹${n0(-F.treasury[0])} cr after TruBridge, repaid from free cash`, unit: '₹ crore; net debt (+) / net cash (−), Screener basis incl. leases', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [A.netDebt[b - 2], A.netDebt[b - 1], A.netDebt[b], ...F.treasury.map(t => -Math.round(t))], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Jun-2025: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM EPS (standalone before 23-Apr-2026, consolidated after)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker}${s.postDeal ? '' : ' (pre-deal)'}`), `Post-deal median (${tps.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes to 30-Sep-2026; GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.aiq, P2c.deal, P2c.people, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

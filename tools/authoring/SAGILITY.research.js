// SAGILITY report, part B: cover, story in charts, and the merger of part2-4b (business, history, market and US policy, AI, latest
// quarter and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in SAGILITY.ctx.js / SAGILITY.mult.js. Forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { F, A, MX, SG, C, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, Q1, Y26, BUILD, fwdNow, peSepNow, Q, adjEps, mosl, emkay } = X;
const P2 = require('./SAGILITY.part2'), P2b = require('./SAGILITY.part2b'), P3 = require('./SAGILITY.part3'), P3b = require('./SAGILITY.part3b'), P4 = require('./SAGILITY.part4');
const AN = SG.annual, CN = C.profile.concentration;

const cover = {
  headline: `A steady back office for US health insurers, priced for the sector's AI de-rating and a seller on top: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}; we start at ${rating}`,
  lead: `Sagility runs claims, member and provider services, clinical reviews and payment checks for US health insurers, and billing for hospitals (FY26 revenue ₹${n0(Y26.revenueM / 10)} cr, US$${Y26.usdRevenueM} m; ~47,000 people, mostly in Bengaluru, Hyderabad and Manila; adjusted EBITDA margin ~25%). Carved out of Hinduja Global Solutions by BPEA (now EQT) in 2022, it listed in Nov-2024 at ₹30; EQT's vehicle has since sold down to ${C.promoter.pctMar26}%. All ${X.nPos} brokers we found say Buy (median ₹${n0(medTp)}, on 18-20x FY28E). We value it on the same P/E method but at the multiple the IT sector now commands against its own history, and start at ${rating} with a {{dcf.tp|inr}} target ({{dcf.upside|chg}}).`,
  arguments: [
    { h: 'The business: steady, sticky and concentrated', p: `Q1FY27 revenue +${n1(Q1.ccYoYPct)}% YoY in constant currency (+${n1(Q1.organicCcYoYPct)}% organic) with a ${n1(Q1.adjEbitdaPct)}% adjusted EBITDA margin, despite a state minimum-wage increase. It works for 7 of the 10 largest US insurers on multi-year contracts that are risky to move. The price of that: the top three clients pay ${n1(CN.top3[4])}% of revenue (down from ${n1(CN.top3[0])}% in FY23).` },
    { h: 'AI and US policy: more work, at lower prices', p: 'Insurers squeezed by Medicare Advantage costs and the 2025 Medicaid cuts are outsourcing more, which supports volumes. But most of the work (calls, claims, coding) is what AI automates first; management already concedes 100-150 bp a year of price deflation, possibly 200 bp or more. Its answer, outcome-based managed services on its own AI layer, is right but early.' },
    { h: 'Earnings: ~20% EPS growth, partly mechanical', p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E (+${n0(X.epsCagrFwd)}% a year): operating growth of ~12%, plus the promoter bonds repaid by Jan-2027 and interest on a growing cash pile. We are ${n0((1 - F.eps[0] / emkay.eps.FY27E) * 100)}% below Emkay for FY27E because we include the hedge losses management flagged (₹113 cr), but in line with it from FY28E; Motilal Oswal is ${n0((mosl.eps.FY28E / F.eps[1] - 1) * 100)}% above us for FY28E, mostly on higher revenue. On the company's adjusted basis EPS is ₹${n2(adjEps[0])} / ${n2(adjEps[1])} / ${n2(adjEps[2])}.` },
    { h: 'Valuation: the sector\'s multiple, not the street\'s', p: `At ₹${n2(price)} Sagility trades at ${n1(fwdNow)}x our FY28E and ${n1(peSepNow)}x Sep-28E. Its own forward P/E since six months after listing has a median of ${n1(MX.HB.med)}x; the nine IT peers have de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% against their own medians over the same window, giving ${peMult}x. The street's 18-20x assumes Sagility escapes that re-pricing, and ignores a promoter that still has ~25 pts to sell. The DCF (₹${n0(X.mv('dcf').value)}) is the cushion if AI disruption is slower than feared.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results: the first full quarter of CareSeed, a narrower FY27 margin guide (promised after Q2), the hedge loss and the size of this year\'s open-enrolment (seasonal) work.',
    'Debt-free: the last ₹417 cr of promoter bonds is due on 4-Jan-2027; after that, capital returns (dividend, buyback) or more acquisitions.',
    'Promoter supply: EQT\'s vehicle still owns 50.95%; further blocks are likely and have so far come at a discount.',
    'US policy: Medicaid work requirements and six-monthly eligibility checks from around Jan-2027; Medicare Advantage rates for 2027 and insurer budgets for 2027.',
    'AI: managed-service deals with committed savings, and whether revenue per client keeps growing as clients automate.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsU = ['FY24', 'FY25', 'FY26', ...BUILD.map(r => r.y)], usd = [AN.usdRevenueM[1], AN.usdRevenueM[2], AN.usdRevenueM[3], ...BUILD.map(r => +r.usd.toFixed(1))];
const yrsE = ['FY24', 'FY25', 'FY26', ...F.years];
const nd = [...A.netDebt, ...F.treasury.map(t => -Math.round(t))];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹${n0(Q.sales[0])} cr to ₹${n0(Q.sales.at(-1))} cr in twelve quarters`, unit: 'Revenue (₹ crore)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'ends', source: 'Screener.in (consolidated). Q3-Q4 include seasonal open-enrolment work from FY26; BroadPath from Feb-2025.' },
      { type: 'line', title: 'EBITDA margin, Screener basis: 21-27% in most quarters', unit: 'EBITDA margin (%), Screener basis', x: Q.labels, series: [{ name: 'EBITDA margin', values: Q.opm, fmt: 'pct0' }], labels: 'all', min: 10, max: 30, source: 'Screener.in (after share-based pay, earn-outs and, in some quarters, FX). The company\'s adjusted margin was 24.0% / 24.9% / 24.0% in Q1FY26 / Q4FY26 / Q1FY27.' },
    ] },
    { pair: [
      { type: 'column', title: `Dollar revenue: US$${n0(usd[0])} m (FY24) to US$${n0(usd.at(-1))} m (FY29E)`, unit: 'US$ m', x: yrsU, series: [{ name: 'US$ revenue', values: usd, fmt: 'num' }], labels: 'all', source: 'Sagility (FY24-26); GAM estimates (FY27-29E, CareSeed from Jun-2026)' },
      { type: 'line', title: 'EPS: reported vs company-adjusted (₹)', unit: '₹ per share', x: yrsE, series: [{ name: 'Reported', values: [...A.eps.slice(1), ...F.eps], fmt: 'n2' }, { name: 'Adjusted (company basis)', values: [AN.adjEps[1], AN.adjEps[2], AN.adjEps[3], ...adjEps], fmt: 'n2' }], labels: 'all', source: 'Screener.in and Sagility (FY24-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Top-3 clients: ${n1(CN.top3[0])}% → ${n1(CN.top3[4])}% of revenue`, unit: '% of revenue', x: CN.dates, series: [{ name: 'Top 3', values: CN.top3, fmt: 'pct' }, { name: 'Top 10', values: CN.top10, fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: 'Sagility presentations and AR FY26' },
      { type: 'column', title: 'Net debt to net cash: debt-free from Jan-2027', unit: '₹ crore; net debt (+) / net cash (−), Screener basis incl. leases', x: yrsE, series: [{ name: 'Net debt', values: nd.slice(1), fmt: 'num' }], labels: 'all', source: 'Screener.in (FY24-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since May-2025: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM reported EPS' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...ST.map(s => s.broker), `Street median (${ST.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes to 30-Sep-2026; GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.aiq, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

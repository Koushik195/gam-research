// LATENTVIEW report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and AI, latest quarter
// and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared
// inputs in LATENTVIEW.ctx.js / LATENTVIEW.mult.js. Forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { F, A, MX, SG, C, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, Q1, Y26, BM26, BUILD, fwdNow, peSepNow, Q, EPSX, flagTps, DP, mv } = X;
const P2 = require('./LATENTVIEW.part2'), P2b = require('./LATENTVIEW.part2b'), P3 = require('./LATENTVIEW.part3'), P3b = require('./LATENTVIEW.part3b'), P4 = require('./LATENTVIEW.part4');
const SQ = SG.quarterly;
const fMin = Math.min(...flagTps), fMax = Math.max(...flagTps);

const cover = {
  headline: `A cash-rich analytics specialist after a ${n0(Math.abs(X.M.price.returns['1y']))}% fall in a year: our rule gives {{dcf.tp|inr}}, the cautious readings about ₹${n0(fMin)}; ${rating} on both`,
  lead: `Latent View sells data engineering, analytics and AI work to large US companies from Chennai (FY26 revenue ₹${n0(Y26.revenueCr)} cr, US$${Y26.usdRevenueM} m; ~${n0(C.profile.employees.jun26)} people; EBITDA margin ~22%). Three clients are each more than 10% of revenue, and in 2026 one of them took US$7-9 m of work in-house; Q1FY27 revenue fell ${Math.abs(Q1.usdQoQPct)}% QoQ and the stock, which traded at 40-70x trailing earnings from mid-2022 to 2025, is at ₹${n0(price)}: ${n1(fwdNow)}x our FY28E EPS, with ₹${n0(X.cashPs)} a share of treasury. All three brokers use P/E on FY28E (25-26x; median target ₹${n0(medTp)}). Our rule (own forward P/E since listing × the IT sector's de-rating) gives ${peMult}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}). We flag that this history predates a break in the stock's own multiple; windows after the break give ₹${n0(fMin)}-${n0(fMax)} and our DCF ₹${n0(mv('dcf').value)}. Every reading is above the BUY line (₹${n0(price * 1.15)}).`,
  arguments: [
    { h: 'The business: deep with a few clients, and that is the risk', p: `${C.profile.tenure.split(',')[0]}; the top five are ${C.profile.concentration.top5PctFy26}% and technology companies ${C.profile.verticalQ1Fy27.technology}%. A change of one executive at the largest technology client removed 6-7% of revenue. Financial services (now ${C.profile.verticalQ1Fy27.financialServices}%) grew ${Y26.verticalCr.financialServicesGrowthPct}% in FY26 and is the offset.` },
    { h: 'AI: more work at better margins, or the same work for less?', p: `Management says ${Q1.kpis.aiLedRevenuePct}% of Q1FY27 revenue was AI solutions delivered to clients, at 55-58% gross margin against ~51% overall. It also says AI lifts productivity 30-80% on finished projects and that under managed-services contracts (65-70% of revenue) most of that gain goes to the client. Both are true; which wins decides the growth rate.` },
    { h: `Earnings: +${n0(X.epsCagrFwd)}% a year to FY29E, a quarter of it from the cash pile`, p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E, below both brokers for FY27-28E: we take US$ growth of ${n1(BUILD[0].usdGrowth)}% in FY27E against the company's 12% target. Treasury income is ₹${n2(EPSX[1].oi)} of FY28E EPS (${n0(EPSX[1].share)}%); EPS from the business alone is ₹${n2(EPSX[1].ex)}.` },
    { h: 'Valuation: cheap against its past, fair against the sector', p: `Net of ₹${n0(X.netCashPs)} a share of net cash, the business trades at ${n1(X.exCashPe)}x its FY28E earnings before treasury income. Its own forward P/E since May-2022 has a median of ${n1(MX.HB.med)}x; the nine IT peers de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% over the same window, giving ${peMult}x. The stock itself has de-rated ${n0(Math.abs(MX.OWN_TRAIL.move))}%, so we show post-break windows (22.5-29x) as flagged rows and think ~22.5x (₹${n0(fMin)}) is the more believable level today.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management promised a "fairly strong bounce back" and 25%+ QoQ growth in the consumer-goods practice.',
    'The 12% FY27 US$ growth target: it needs ~7% growth in each remaining quarter; we assume 8.7% for the year.',
    `Decision Point: the price of the last 20% (₹${n1(DP.dispute.recognisedCr)} cr provided, ₹${n1(DP.dispute.claimCr)} cr claimed by the sellers).`,
    'A second acquisition (data engineering or life sciences); a letter of intent had been signed by August 2026.',
    'The new CEO (from 15-Jul-2026) setting out her plan; any dividend or buyback policy for ₹1,393 cr of treasury.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsU = ['FY23', 'FY24', 'FY25', 'FY26', ...BUILD.map(r => r.y)], usd = [...SG.annual.usdRevenueM, ...BUILD.map(r => +r.usd.toFixed(1))];
const yrsE = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], epsE = [...A.eps.slice(A.labels.indexOf('FY21')), ...F.eps];
const VQ = C.profile.verticalQ1Fy27;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly US$ revenue: ${SQ.usdRevenueM[0]} m to ${SQ.usdRevenueM.at(-2)} m in two years, then the first fall`, unit: 'Revenue (US$ m)', x: SQ.q, series: [{ name: 'US$ revenue', values: SQ.usdRevenueM, fmt: 'n1' }], labels: 'all', source: 'Latent View presentations; Prabhudas Lilladher (3-Aug-2026). Decision Point from Q2FY25.' },
      { type: 'line', title: `Adjusted EBITDA margin: ${SQ.adjEbitdaPct.at(-2)}% in Q4FY26, ${SQ.adjEbitdaPct.at(-1)}% in Q1FY27 after wage hikes`, unit: 'Adjusted EBITDA margin (%), company basis', x: SQ.q, series: [{ name: 'Adjusted EBITDA margin', values: SQ.adjEbitdaPct, fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Latent View presentations; Prabhudas Lilladher. Before Decision Point transaction costs (0.7 pt in Q1FY27).' },
    ] },
    { pair: [
      { type: 'column', title: `Dollar revenue: US$${n0(usd[0])} m (FY23) to US$${n0(usd.at(-1))} m (FY29E); the company wants US$200 m`, unit: 'US$ m', x: yrsU, series: [{ name: 'US$ revenue', values: usd, fmt: 'num' }], labels: 'all', source: 'Latent View (FY23-26); GAM estimates (FY27-29E, no further acquisitions)' },
      { type: 'hbar', title: `Where revenue comes from: technology clients ${VQ.technology}%`, unit: '% of Q1FY27 revenue', x: ['Technology', 'Financial services', 'Retail & CPG', 'Industrials & others'], series: [{ name: 'Share of revenue', values: [VQ.technology, VQ.financialServices, VQ.retailCpg, VQ.industrialsOthers], fmt: 'pct' }], labels: 'all', source: 'Latent View Q1FY27 presentation. North America is 90% of revenue.' },
    ] },
    { pair: [
      { type: 'column', title: `Treasury income is about a quarter of EPS`, unit: '₹ per share', x: ['FY26', ...EPSX.map(e => e.y)], series: [{ name: 'EPS from the business', values: [+(A.eps[X.b] - X.oi26).toFixed(2), ...EPSX.map(e => +e.ex.toFixed(2))], fmt: 'n2' }, { name: 'EPS from other income (after tax)', values: [+X.oi26.toFixed(2), ...EPSX.map(e => +e.oi.toFixed(2))], fmt: 'n2' }], labels: 'all', source: 'AR FY26; GAM. FY26 other income includes ₹10 cr of forex gains; forecasts are treasury income only (5% on average treasury).' },
      { type: 'column', title: `EPS: ₹${n2(epsE[0])} (FY21) to ₹${n2(F.eps[2])} (FY29E)`, unit: '₹ per share (owners)', x: yrsE, series: [{ name: 'EPS', values: epsE, fmt: 'n2' }], labels: 'all', source: 'Screener.in (FY21-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since May-2022: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS attributable to owners (actuals, then GAM FY27E and FY28E)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), `Street median (${ST.length})`, 'GAM flagged rows (low end)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, fMin, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes to 30-Sep-2026; GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.aiq, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

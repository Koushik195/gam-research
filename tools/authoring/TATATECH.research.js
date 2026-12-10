// TATATECH report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and ER&D peers,
// segments, clients and deals, AI and SDV, people, moat, guidance record, earnings quality, ownership, governance, forecasts,
// street, valuation, risks, glossary, statement notes). Shared inputs in TATATECH.ctx.js. Forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./TATATECH.ctx');
const { V, n0, n1, pc1, SQ, SG, Q1, FY26, FY25, price, eps, mv, epsSep28, peMult, HB, FW, rating, medTp, usd, usdGrowth, ebitM, EPS26ADJ, D, chart, chartList, RP, PL, nBuy, nSell, ST } = X;
const P2 = require('./TATATECH.part2'), P3 = require('./TATATECH.part3'), P4 = require('./TATATECH.part4');
const gapFy28 = (eps[1] / PL.eps.FY28E - 1) * 100;

const cover = {
  headline: `Growth is back after two flat years, but the price already pays for it; at a sector-adjusted ${peMult}x Sep-28E earnings we initiate with ${rating}`,
  lead: `Tata Technologies is the engineering-services arm of Tata Motors (55% owner): ~12,600 engineers who design and test vehicles, aircraft parts and heavy machinery for Tata Motors, JLR and a growing list of other OEMs (Services, 77% of revenue), plus a smaller business reselling design software and running education programs (Technology Solutions, 23%). FY26 was weak: revenue ₹${n0(FY26.revenueCr)} cr, +1.5% in dollars, EBITDA margin ${FY26.ebitdaPct}% (${FY25.ebitdaPct}% in FY25), profit ₹${n0(FY26.patPreExcCr)} cr before one-offs. Q1FY27 turned: revenue +${Q1.ccYoyPct}% YoY in constant currency (ES-Tec, bought in Germany in Nov-2025, plus new deals), margin ${Q1.ebitdaPct}%. We model USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E, EBITDA margin {{F.ebitdaMargin.0|pct}} rising to {{F.ebitdaMargin.2|pct}}, and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gapFy28))}% ${gapFy28 < 0 ? 'below' : 'above'} PL for FY28E. The street values the stock on **P/E** (PL 26x FY28E; most brokers rate it Sell). Its own median one-year-forward P/E since 1-Jun-2024 (six months after listing) is ${n1(HB.med)}x; cut by the IT sector's ${Math.abs(FW.pe).toFixed(1)}% de-rating over the same window, that gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): SELL**. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is back, from a few programs and one acquisition', p: `Q1FY27 revenue was US$${Q1.usdRevM} m, +${Q1.ccYoyPct}% YoY in constant currency: ES-Tec (~US$40 m a year pro forma) adds ~6 pts, and non-anchor auto clients grew ${Q1.autoNonAnchorYoyPct}% YoY to US$${Q1.autoNonAnchorUsdM} m a quarter (Tenneco US$100 m over five years, a Japanese OEM's full-vehicle program, a range extender). Management guides "strong double-digit" organic growth in FY27. FY28 is the harder year: we model +${n1(usdGrowth[1])}% in dollars once the acquisition and the ramps are in the base.` },
    { h: 'One client group still sets the weather', p: `Tata Motors and JLR bought ₹${n0(RP.fy26.totalCr)} cr of services from it in FY26 (~${RP.fy26.sharePct}% of revenue; JLR alone ₹${n0(RP.fy26.jlrCr)} cr) and are ${Q1.anchorShareOfServicesPct}% of Services. When JLR was shut by a cyber attack in Sep-2025, Tata Technologies could not bill most of the engagement for nearly a month; when VinFast's program ended in FY25, growth stopped. Diversification is real (non-anchor auto, aerospace, BMW JV) but slow.` },
    { h: 'Margins are recovering, not yet restored', p: `EBITDA margin went 18.1% (FY25) → 14.1% (Q3FY26) → ${Q1.ebitdaPct}% (Q1FY27). Services gross margin is ~30.5% against 32-34% in FY25. In May management set an exit-FY27 run-rate above 18%; in July the CFO would not repeat it. We model ${ebitM.map(m => n1(m)).join('% / ')}% EBIT (Screener basis), below FY25's 16.1% even in FY29E.` },
    { h: `Valuation: the rule gives ${peMult}x; the stock trades at ~${Math.round(price / epsSep28)}x`, p: `At ₹${n0(price)} the stock is ${n1(price / epsSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E, for ~${n1(X.epsCagrFwd)}% a year EPS growth from FY26's ₹${n1(EPS26ADJ)} before one-offs. Its trailing P/E has barely moved since mid-2024 (${pc1(X.OWN.move)} vs its own median) while the IT peers de-rated ${Math.abs(FW.pe).toFixed(1)}%: the stock kept a premium that the rule does not grant. ${nSell} of the ${ST.length} brokers we found rate it Sell; the median target is ₹${n0(medTp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the wage-hike quarter; does margin still rise QoQ as guided, and does Tenneco start to bill?',
    'JLR and Tata Motors engineering budgets for FY27-28: US tariffs, the EV slowdown and JLR\'s recovery from the 2025 cyber attack.',
    'Any restatement of the 18% EBITDA exit target, or a medium-term plan from management.',
    'BMW TechWorks India (JV) scaling past 2,000 engineers: the JV share of profit is already ~₹10 cr a quarter.',
    'Related-party lending: ICDs with the parent (approval for up to ₹600 cr outstanding in FY27 sought at the Jun-2026 AGM).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const usdLabels = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], usdVals = [SG.usdHistory.FY24, SG.usdHistory.FY25, SG.usdHistory.FY26, ...usd.map(u => Math.round(u.tot))];
const cl = chartList.filter(x => x[0] >= '2024-01-01'), fx = cl.map(x => x[0]), fv = cl.map(x => x[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: `USD revenue: flat for six quarters, then +${n1((Q1.usdRevM / SQ[4].usdRevM - 1) * 100)}% YoY in Q1FY27`, unit: 'Revenue per quarter (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'Services', values: SQ.map(q => q.servicesUsdM), fmt: 'num' }, { name: 'Technology Solutions', values: SQ.map(q => q.tsUsdM), fmt: 'num' }], labels: 'all', minLabel: 20, source: 'Company presentations and fact sheets; Q1FY27 transcript' },
      { type: 'line', title: `EBITDA margin: 18% in FY25, 14.1% at the Q3FY26 low, ${Q1.ebitdaPct}% now`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaPct), fmt: 'pct' }], labels: 'all', min: 12, max: 20, source: 'Company presentations; Q1FY27 transcript' },
    ] },
    { pair: [
      { type: 'line', title: 'Services gross margin: 32-34% in FY25, ~29-30% since', unit: 'Services gross margin (%)', x: SQ.map(q => q.q), series: [{ name: 'Services gross margin', values: SQ.map(q => q.servicesGmPct), fmt: 'pct' }], labels: 'all', min: 24, max: 36, source: 'Company presentations; Q1FY27 from the call (+120bp QoQ)' },
      { type: 'hbar', title: 'Who pays: Tata Motors and JLR ~45% of FY26 revenue', unit: 'FY26 revenue (₹ crore)', x: ['JLR', 'Tata Motors (PV, parent)', 'Tata Motors (CV)', 'Other Tata companies', 'Everyone else'], series: [{ name: 'FY26', values: [RP.fy26.jlrCr, RP.fy26.parentCr, RP.fy26.tmlCvCr, RP.fy26.otherGroupCr + RP.fy26.otherFellowCr, FY26.revenueCr - RP.fy26.totalCr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 related-party note (services rendered); GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where revenue is billed, FY26: India 41%, UK 27%', unit: 'Share of FY26 revenue (%)', x: ['India', 'UK', 'North America', 'Rest of Europe', 'Rest of world'], series: [{ name: 'FY26', values: ['india', 'uk', 'northAmerica', 'restOfEurope', 'row'].map(k => FY26.geoPct[k]), fmt: 'pct' }], labels: 'all', source: 'AR FY26 geography note' },
      { type: 'column', title: 'US dollar revenue: three flat years, then +17% in FY27E', unit: 'Revenue (US$ m; FY24 derived)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'all', source: 'Company; FY24 at ~Rs83/US$ (GAM); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Jan-2024: ${n1(HB.med)}x median since Jun-2024, ${n1(fv.at(-1))}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fx, series: [{ name: 'Forward P/E', values: fv, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since 1-Jun-2024: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EPS before the FY26 one-offs; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${X.tps.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (Jun-Sep 2026); * aggregator row, not verified; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.ai, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

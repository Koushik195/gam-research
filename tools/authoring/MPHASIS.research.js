// Mphasis report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry, the central
// question, tailwind test, verticals, deals, people, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation incl. the Blackstone windows, risks, glossary, statement notes). Shared inputs in MPHASIS.ctx.js /
// ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MPHASIS.ctx2');
const { V, n0, n1, pc1, SQ, SG, Q1, FY26, price, eps, mv, epsSep28, peMult, F5A, F5, fwdAdj, rating, medTp, usd, usdGrowth, EPS26ADJ, avgEps, ebitM, SENS, VERT, VN, CONS, qq } = X;
const P2 = require('./MPHASIS.part2'), P3 = require('./MPHASIS.part3'), P4 = require('./MPHASIS.part4');
const gapFy28 = (eps[1] / avgEps('FY28E') - 1) * 100, own = SENS[4], q1 = qq('Q1FY27'), q0 = qq('Q1FY26');

const cover = {
  headline: 'A steady 15%-margin bank-tech franchise at a fair price: growth is back, but so are concentration and an exiting owner',
  lead: `Mphasis is a Bengaluru-based IT-services firm (FY26 revenue ₹${n0(FY26.revenueRsM / 10)} cr / US$${n0(FY26.usdRevM)} m; EBIT ${FY26.ebitPct}%) that earns two-thirds of its revenue from US banks, mortgage firms and insurers. Blackstone has controlled it since 2016 and still owns ${X.D.ownership.jun26.promoters}% after selling 25% in two blocks (Jun-2024, Nov-2025). FY26 was its best year in three: USD revenue +${FY26.usdGrowthPct}% (Direct +${FY26.directCcPct}% CC) and record orders of US$${n0(FY26.tcvUsdM)} m. But the top client is ${Q1.topClientPct}% of revenue and the top ten ${q1.top10Pct}%, Logistics halved in a year when one client moved work, and Q1FY27 showed insurance pausing and EBIT at ${Q1.ebitPct}%, the bottom of its band. Our numbers are close to the street: USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E, EBIT ${ebitM.map(m => n1(m)).join('% / ')}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}. Where we differ is the multiple. The street values Mphasis on **P/E** at 20-25x FY28E. Its own median one-year-forward P/E since Apr-2021 is ${n1(F5A.med)}x; cut by the IT sector's ${Math.abs(F5.pe).toFixed(2)}% de-rating over five years, that gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is back, built on banks and bought contracts', p: `BFS grew 18.6% CC in FY26 and is now over half of revenue; insurance grew 36%. Orders were a record US$2.12 bn and have been above US$400 m for five quarters, with a pipeline +${Q1.pipelineYoY}% YoY. Part of the growth is bought: customer contracts taken over from clients' smaller vendors (EDZ, tsQs, Locate, OKIN, Red Oak). We model ${usdGrowth.map(g => n1(g)).join(' / ')}% USD growth; our FY28E EPS is ${n1(Math.abs(gapFy28))}% ${gapFy28 < 0 ? 'below' : 'above'} the three-broker average and in line with Bloomberg consensus (₹${n1(CONS.FY28E)}).` },
    { h: 'Margins: a 15% machine with little upside', p: `Company EBIT was 15.1-15.3% in each of FY24-26 and ${Q1.ebitPct}% in Q1FY27 (TAP earn-out, lower utilisation, ramp-up costs). Hedge losses inside revenue (₹130.5 cr in FY26, ₹83 cr in Q1) delay the gain from the weak rupee, and management keeps the 14.75-15.75% band while it invests. We model ${ebitM.map(m => n1(m)).join(' / ')}% (Screener basis). Cash conversion fell to ~67% of profit as large deals need upfront savings for clients.` },
    { h: 'Concentration and the owner: the risks the street underweights', p: `Top client ${Q1.topClientPct}%, top ten ${q1.top10Pct}%, BFS and insurance 67%. Logistics fell from US$209 m (FY25) to US$98 m (FY26) as one client consolidated elsewhere; insurance's segment margin fell from 27% to 13% in one quarter on milestone completions. Blackstone (in control since 2016; its current fund since Apr-2021) holds ${X.D.ownership.jun26.promoters}% with its lock-up expired: a standing supply overhang, though not a reason to change the per-share base.` },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} Mphasis trades at ${n1(price / epsSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E. Its trailing P/E is ${Math.abs(F5.own.move).toFixed(1)}% below its five-year median, the peers' a median ${Math.abs(F5.pe).toFixed(1)}%. The rule gives ${peMult}x; the Blackstone windows give 16.5-17x; only Mphasis's own move (${own.m}x, ₹${n0(own.v)}) or the street's 22x give 15%+ upside. P/E, EV/EBITDA and DCF all land within 5% of the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): management has guided the best sequential CC growth in three years, helped by the Red Oak contract; whether EBIT recovers from 14.8%.',
    'Insurance after the Q1 pause, and BFS after a flat Q1: the two verticals are two-thirds of revenue.',
    'Quarterly TCV: whether it holds above US$400 m and gets back towards FY26\'s US$500 m+ average.',
    'Blackstone\'s remaining 30.5%: any block or a sale of the whole stake.',
    'Hedge losses tapering in H2 FY27, and cash conversion back to ~80% of profit as guided.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const UQ = SQ.filter(q => q.usdRevM), TQ = SQ.filter(q => q.tcvM);
const usdLabels = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], usdVals = [...usdLabels.slice(0, 3).map(l => SG.usdHistory[l]), ...usd.map(u => Math.round(u.tot))];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'USD revenue: US$430 m to US$471 m a quarter in five quarters', unit: 'Revenue per quarter (US$ m, gross)', x: UQ.map(q => q.q), series: [{ name: 'USD revenue', values: UQ.map(q => q.usdRevM), fmt: 'num' }], labels: 'all', source: 'Mphasis decks and press releases (Q2FY26 derived)' },
      { type: 'column', title: 'US dollar revenue: US$1.6 bn (FY24) to US$1.8 bn; ~9% a year in our forecasts', unit: 'Revenue (US$ m, gross)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'all', source: 'Mphasis decks; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: 15.2-15.4% for seven quarters, then 14.8%', unit: 'EBIT margin (%), company basis', x: SQ.map(q => q.q), series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitPct), fmt: 'pct' }], labels: 'all', min: 13, max: 17, source: 'PL Q1FY27 note; Mphasis press releases' },
      { type: 'column', title: 'Net new TCV: a US$760 m peak, US$400 m+ since', unit: 'Net new TCV (US$ m)', x: TQ.map(q => q.q), series: [{ name: 'TCV', values: TQ.map(q => q.tcvM), fmt: 'num' }], labels: 'all', source: 'Mphasis decks' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 by vertical: BFS and TMT up, Logistics down 20% YoY', unit: 'USD revenue growth, Q1FY27 YoY (%)', x: VERT.map(k => VN[k]), series: [{ name: 'YoY', values: VERT.map(k => Math.round((q1[k + 'Usd'] / q0[k + 'Usd'] - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY26 and Q1FY27 decks (vertical revenue, US$ m)' },
      { type: 'column', title: `EPS: ₹${n1(EPS26ADJ)} in FY26 before one-offs; ~12% a year to FY29E`, unit: 'EPS (₹; FY22-26 reported)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~15x before 2021, ${n1(F5A.med)}x median since Apr-2021, ~${Math.round(price / eps[1])}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before the FY26 one-off; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker), `Street median (${X.tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (24-26 Jul 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.aiq, P2.tailwind, P2.verticals, P2.deals, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

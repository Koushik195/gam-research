// ZENSARTECH report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and mid-cap
// peers, verticals and clients, deals, AI, people, margins, moat, guidance record, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in ZENSARTECH.ctx.js. Forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ZENSARTECH.ctx');
const { V, n0, n1, pc1, SQ, Q1, FY26, MD, HIST, price, eps, epsSep28, peMult, HB, F5, OWN, rating, medTp, usd, usdGrowth, chartLong, withTp, stEps, SENSV, streetMult, PG, shortName, mcap, buyBelow, sellAbove, OI_BUILD } = X;
const P2 = require('./ZENSARTECH.part2'), P3 = require('./ZENSARTECH.part3'), P4 = require('./ZENSARTECH.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28, cashPs = FY26.treasuryCr / X.C.profile.sharesIssuedCr;
const vs = FY26.verticalSharePct;

const cover = {
  headline: `Zensar is cash-rich, slow-growing and priced for decline; the house rule gives a marginal ${rating} at ${peMult}x Sep-28E earnings, and growth has to return for it to work`,
  lead: `Zensar Technologies, part of the RPG group (49%), builds and runs software for ${FY26.activeClients} mostly mid-sized clients: banks and insurers (BFS, ${vs.bfs}% of FY26 revenue), manufacturers and retailers (${vs.mcs}%), technology, media and telecom firms (${vs.tmt}%) and healthcare companies (${vs.hls}%). It billed $${FY26.usdRevM}m in FY26 (₹${n0(FY26.revenueCr)} cr), ${FY26.geoSharePct.us}% in the US, ${FY26.geoSharePct.europe}% in Europe and ${FY26.geoSharePct.africa}% in South Africa, with ~${n0(Q1.headcount)} staff. A new CEO (Jan-2023) fixed the margin (EBITDA 11.4% in FY23, ~16% since) but not growth: USD revenue rose 2.1% a year in FY23-26, among the slowest of the mid-cap peers (only Birlasoft and Mphasis grew less in rupees). A $${MD.tcvUsdM}m deal signed in Feb-2026 lifts FY27 but costs margin. The stock fell 40% in 2026 to ₹${price}, ${n1(pxSep28)}x our Sep-28E EPS, with ₹${n0(FY26.treasuryCr)} cr of cash and investments (~${Math.round(FY26.treasuryCr / mcap * 100)}% of its market value). Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a BUY by less than two points.`,
  arguments: [
    { h: 'Three years without growth', p: `USD revenue went $${HIST.usdRevM.FY23}m (FY23) → $${HIST.usdRevM.FY24}m → $${HIST.usdRevM.FY25}m → $${HIST.usdRevM.FY26}m; Q1FY27 was ${Q1.usdYoyPct}% YoY. The TMT vertical shrank ${Math.abs(FY26.verticalUsdGrowthPct.tmt)}% in FY26 and 28% YoY CC in Q1FY27 as the largest client brought work in-house; HLS and MCS lost work to vendor consolidation. Tier-1 firms now bid for Zensar-size deals ("competitive intensity has gone up tremendously", Q4FY26 call), and Q1FY27 bookings ($${Q1.orderBookUsdM}m) were the lowest in three years. We model USD growth of +${usdGrowth.map(n1).join('% / +')}% for FY27-29E.` },
    { h: 'One big deal, paid for with margin', p: `The $${MD.tcvUsdM}m, ${MD.years}-year AI-led deal with a large financial company (~$${MD.avgUsdMPerYear}m a year, ~6% of FY26 revenue) took BFS to +${Q1.verticalCcYoy.bfs}% YoY CC in Q1FY27. Its start-up cost ~200 bp of EBITDA margin in Q1 and travel and visas another ~150 bp; Q1's ${Q1.ebitdaPct}% held up only because of a bonus reversal. Management guides to a 14-16% band; we model ${X.AS.ebitdaMargin.join('% / ')}% for FY27-29E. Utilisation is already ${Q1.utilisationPct}%, so there is little left to squeeze.` },
    { h: 'The cash is real; its use is the question', p: `Cash and investments were ₹${n0(FY26.treasuryCr)} cr ($${FY26.treasuryUsdM}m) at Mar-26, ~₹${n0(cashPs)} a share, with no borrowings; they earn ~6% and supply ~${Math.round(OI_BUILD[1].tre * (1 - X.AS.taxRate[1] / 100) / X.F.pat[1] * 100)}% of our FY28E profit. Dividends rose from ₹${HIST.dps.FY23} (FY23) to ₹${HIST.dps.FY26} a share (FY26) but the payout is ~44% and there has been no buyback. Management wants a scaled acquisition ($150-200m of revenue; 2-3 under evaluation): it could buy growth, or spend the cushion that supports the valuation.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${n1(pxSep28)}x`, p: `Zensar's own forward P/E has a ${n1(HB.med)}x median since Apr-2021; the nine IT peers trade ${Math.abs(F5.pe).toFixed(1)}% below their own five-year medians, so the rule gives ${n1(HB.med)}x × ${(1 + F5.pe / 100).toFixed(3)} = ${peMult}x on Sep-28E EPS of ₹${n1(epsSep28)}: {{dcf.tp|inr}}. Zensar's own multiple is down ${Math.abs(OWN.move).toFixed(1)}%; the rule credits back the part that is the stock's, not the sector's. The call is close: a BUY below ~₹${n0(buyBelow)}, a SELL above ~₹${n0(sellAbove)}. Our EPS is ${n1(Math.abs(gap28))}% below the median of the notes we read for FY28E; the brokers' ${streetMult}x on our EPS gives ₹${n0(X.streetAtOurs)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): how far the mega deal has ramped, and whether the EBITDA margin holds near 14.5% without Q1\'s bonus reversal.',
    'Bookings: Q1FY27\'s $149m was the lowest in three years; a recovery above $180m a quarter without a one-off deal would support FY28E growth.',
    'Use of the cash: a scaled acquisition ($150-200m of revenue) is being evaluated; price and fit will decide whether it adds or destroys value.',
    'TMT: the largest client\'s in-sourcing; the vertical has shrunk for two years.',
    'AI: renewal pricing on application services and testing, against new AI work (ZenseAI agents, the Anthropic partnership).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const vl = ['BFS', 'MCS', 'TMT', 'HLS'], vk = ['bfs', 'mcs', 'tmt', 'hls'];
const ob = SQ.filter(q => q.orderBookUsdM != null), long = chartLong.filter(x => x[0] >= '2016-04-01');
const peerSet = ['COFORGE', 'PERSISTENT', 'LTTS', 'CYIENT', 'ZENSARTECH', 'MPHASIS', 'BSOFT'].filter(s => PG[s] && PG[s].cagr3 != null);
const usdYears = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly USD revenue: $157-163m for seven quarters; $${Q1.usdRevM}m in Q1FY27`, unit: 'Revenue per quarter (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'USD revenue', values: SQ.map(q => q.usdRevM), fmt: 'n1' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: `EBITDA margin: 15-17.5% since Q3FY25; ${Q1.ebitdaPct}% in Q1FY27 as the mega deal started`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaPct), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'FY26 USD growth by vertical: BFS up, TMT down ~10%', unit: 'Growth (%): FY26 in US dollars; Q1FY27 YoY in constant currency', x: vl, series: [{ name: 'FY26', values: vk.map(k => FY26.verticalUsdGrowthPct[k]), fmt: 'pct' }, { name: 'Q1FY27 YoY (CC)', values: vk.map(k => Q1.verticalCcYoy[k]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: `Order book: $402m in Q4FY26 with the mega deal; $${Q1.orderBookUsdM}m in Q1FY27, the lowest in three years`, unit: 'New bookings per quarter (US$ m)', x: ob.map(q => q.q), series: [{ name: 'Order book', values: ob.map(q => q.orderBookUsdM), fmt: 'n1' }], labels: 'all', source: 'Company presentations (Q3-Q4FY25 not compiled)' },
    ] },
    { pair: [
      { type: 'column', title: `US dollar revenue: $${HIST.usdRevM.FY22}m (FY22) to $${HIST.usdRevM.FY26}m (FY26); $${n0(usd[2].tot)}m in FY29E on our numbers`, unit: 'Revenue (US$ m)', x: [...usdYears, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'USD revenue', values: [...usdYears.map(y => HIST.usdRevM[y]), ...usd.map(u => Math.round(u.tot))], fmt: 'num' }], labels: 'all', source: 'Company (RPG investor conference, May-2026); GAM estimates FY27-29E' },
      { type: 'hbar', title: `Rupee revenue growth a year, FY23-26: Zensar ${pc1(PG.ZENSARTECH.cagr3)} vs ${pc1(PG.COFORGE.cagr3)} for Coforge`, unit: 'Revenue CAGR FY23-26, ₹ (%; incl. acquisitions)', x: peerSet.map(shortName), series: [{ name: 'FY23-26', values: peerSet.map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: shortName('ZENSARTECH'), source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since FY17: ${n1(HB.med)}x median since Apr-2021; ${n1(long.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; company EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Apr-Jul 2026); * summary only, not verified against the note' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.ai, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

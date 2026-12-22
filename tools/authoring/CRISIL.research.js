// CRISIL report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CRISIL.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CRISIL.ctx');
const { C, V, n0, n1, pc, price, mv, pem, HPE, peNow, peSep, rating, ST, sectorPe, drPe, BASE, fwdPeChart, shortDate, SQ, SA, H, multForBuy, epsCagr, VAR, VAR2, buyBelow, epsSep28, shortName, sens } = X;
const P2 = require('./CRISIL.part2'), P3 = require('./CRISIL.part3'), P4 = require('./CRISIL.part4'), P4b = require('./CRISIL.part4b'), P5 = require('./CRISIL.part5'), P6 = require('./CRISIL.part6');
const raV = VAR[0], it = VAR[3], l12 = VAR[5], self = VAR[7], noMove = VAR[8], mkt = VAR2[0], kot = VAR2[1];
const h25 = H.H1CY25, h26 = H.H1CY26, g = (a, z) => (z / a - 1) * 100;
const SET = ['CRISIL', ...BASE];

const cover = {
  headline: 'India\'s top rating agency plus a global research arm, near the bottom of its five-year multiple range; the rule says BUY, the rating agencies\' de-rating says HOLD',
  lead: `Crisil (66.6% owned by S&P Global) rates Indian bonds and loans, does analytical work for S&P, and sells benchmarking data and outsourced research to global banks; 69% of revenue is billed abroad. H1 CY26 was strong: revenue ${pc(g(h25.rev, h26.rev))}, profit +36%, Ratings ${pc(g(h25.ratRev, h26.ratRev))} even as bond issuance fell 18%. The stock de-rated anyway: on ${X.ASOF_TXT} it traded at ${n1(peNow)}x CY27E EPS against a five-year forward median of ${n1(HPE.med)}x, as the market marked down rating agencies (ICRA ${pc(drPe.ICRA)}, CARE ${pc(drPe.CARERATING)}) and research and IT services on GenAI fears. The street (Kotak, ADD, ₹${n0(ST[0].tp)}) values it on **~30x forward EPS**. The house rule takes the own median times the five-year move of a seven-name set (the two rating agencies plus the CAMS capital-market set, ${X.pc1(sectorPe)}) and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${n0(price)}), ${rating}**. **Flag:** on the rating agencies' own move it is ₹${n0(raV.tp)}, on the last 12 months ₹${n0(l12.tp)}, at Kotak's 30x ₹${n0(kot.tp)}: all HOLD. DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A ratings franchise that grows through a weak bond market', p: `Ratings revenue ${pc(g(SA[2].ratRev, SA[3].ratRev))} in CY25 and ${pc(g(h25.ratRev, h26.ratRev))} in H1 CY26 at a ~45% margin: surveillance fees on past wins, bank-loan ratings and S&P work (+21% in CY25). We model +15% / +15% / +14%, slower than H1 because 2026 issuance was weak.` },
    { h: 'RAS growth is flattered in 2026', p: `RAS ${pc(g(h25.rasRev, h26.rasRev))} in H1 CY26 includes PriceMetrix (Nov-2025), US$4.5 mn of early renewals and a weaker rupee, on an easy base. We take +16% in H2 and +10% a year after; GenAI and banks' own India centres are the risk.` },
    { h: 'No royalty; S&P is the biggest customer', p: `S&P group companies paid ₹${n0(C.relatedParty.spServicesCy25)} cr for services in CY25 (13% of revenue); Crisil pays no royalty and paid S&P ₹${n0(C.relatedParty.dividendsToSpCy25)} cr in dividends. The risk is that S&P sets the price of its own work.` },
    { h: 'The debate is the multiple, not the earnings', p: `EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}} (CY26-28E); our June-2028 EPS is within a few per cent of Kotak's implied. A BUY needs ${n1(multForBuy)}x Sep-28E or more in a year (price below ~₹${n0(buyBelow)} on our target), against ${n1(peSep)}x today.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q3CY26 results (due in October 2026): whether Ratings growth holds above 15% after the Q2 fall in issuance, and RAS growth as the early renewals unwind.',
    'Bond issuance and bank credit data (Prime Database, RBI): the lead indicator for 2027 surveillance fees.',
    'PriceMetrix laps its first year in November 2026: RAS growth then shows the organic rate.',
    'SEBI\'s framework for rating instruments under other regulators (Jan-Feb 2026): first mandates and fees.',
    'CY26 results and final dividend (February 2027); any acquisition in Coalition Greenwich.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Segment revenue: Ratings growing faster', unit: '₹ crore; CY26-28E GAM', x: [...SA.map(a => a.fy), ...X.YRS], series: [{ name: 'Ratings', values: [...SA.map(a => a.ratRev), ...X.rat.map(Math.round)], fmt: 'num' }, { name: 'RAS', values: [...SA.map(a => a.rasRev), ...X.ras.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company decks; AR 2025; GAM estimates' },
      { type: 'line', title: 'Segment margins: Ratings ~45%, RAS ~22%', unit: 'Segment profit ÷ revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Ratings', values: SA.map(a => Math.round(a.ratProfit / a.ratRev * 1000) / 10), fmt: 'pct' }, { name: 'RAS', values: SA.map(a => Math.round(a.rasProfit / a.rasRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 50, source: 'Company decks; AR 2025 (CY23 RAS includes a ₹29 cr one-off gain)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue by segment', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Ratings', values: SQ.map(q => q.ratRev), fmt: 'n1' }, { name: 'RAS', values: SQ.map(q => q.rasRev), fmt: 'n1' }], labels: 'all', source: 'Company decks; Q4CY25 derived' },
      { type: 'column', title: `EPS: +${Math.round(epsCagr)}% a year CY25-28E`, unit: 'EPS (₹)', x: ['CY23', 'CY24', 'CY25', ...X.YRS], series: [{ name: 'EPS', values: [...X.A.eps.slice(X.b - 2), ...X.F.eps].map(e => Math.round(e * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: pem.base === HPE.med ? [{ v: HPE.med, text: `Median = target: ${n1(HPE.med)}x` }] : [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates CY26-27E' },
      { type: 'hbar', title: 'Rating agencies de-rated; fund houses re-rated', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Crisil', source: 'Screener.in; GAM Research (base = seven peers; median +0.4%)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Kotak (27-Aug-2026, via DSIJ); GAM Research' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['IT services move', 'Bear case', 'Rating agencies\' move', 'Crisil\'s own move', 'Market multiple', 'Last 12 months', 'Kotak 30x', 'GAM base'], series: [{ name: 'Target', values: [it.tp, X.SC.bear.tp, raV.tp, self.tp, mkt.tp, l12.tp, kot.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.ratings, P3.ras, P3.parent, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

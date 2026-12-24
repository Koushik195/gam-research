// ICICI Lombard report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ICICIGI.ctx.js (ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ICICIGI.ctx');
const { V, n0, n1, n2, pc, Q1, price, pem, HPE, peNow, peSep, rating, ST, medAll, sectorPe, drPe, BASE, fwdPeChart, shortDate, shortName, epsSep28, VAR, VAR2, multForBuy, F, K } = X;
const P2 = require('./ICICIGI.part2'), P3 = require('./ICICIGI.part3'), P4 = require('./ICICIGI.part4'), P4b = require('./ICICIGI.part4b'), P5 = require('./ICICIGI.part5'), P6 = require('./ICICIGI.part6');
const strict = VAR[0], mkt = VAR2[0], mosl = VAR2[1];
const RC = [['Bear case', X.SC.bear.tp], [`Market multiple (${mkt.mult}x)`, mkt.tp], ['MOSL\'s 25x', mosl.tp], ['Strict peer test (GIC Re only)', strict.tp], ['Street median', medAll], ['GAM base', V.tp], ['Bull case', X.SC.bull.tp]].sort((p, q) => p[1] - q[1]);

const cover = {
  headline: 'The best-run general insurer had its worst quarter since COVID; the market now pays ~25x forward earnings, near the bottom of its five-year range. BUY, with a peer-set flag',
  lead: `ICICI Lombard is India's largest private general insurer: ₹30,618 cr of premium in FY26 across motor, health and commercial lines, an investment book of ₹60,579 cr and ROE of 17-19% in FY24-FY26 without ever making an underwriting profit. Q1FY27 broke the run: combined ratio ${Q1.combinedRatio}%, profit −46% to ₹${Q1.pat} cr (₹${Q1.patExOneOffs} cr before a ₹165 cr court-driven motor reserve and two fire losses), and the stock fell to ₹${price}. We forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E), close to Emkay. The street values it on **P/E on FY28E EPS** (MOSL 25x, Emkay ~29x). The house rule gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}**, a little above the street median (₹${n0(medAll)}). **Flag: the peer set.** Only GIC Re passes the usable test strictly over our window; on GIC Re alone the target is ₹${n0(strict.tp)} (${strict.rating}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A franchise, not a cyclical', p: `Largest private general insurer (8.5% of industry premium in FY26), 10.5% of motor, 10.3% of group health; retail health share up from 3.5% to 4.5% in a year. ROE 17.2% / 19.1% / 17.8% (FY24-26) on a 2.7x solvency ratio.` },
    { h: 'Q1 was bad, partly one-off', p: `Combined ratio ${Q1.combinedRatio}% vs ${Q1.combinedRatioPrev}%: 3.8 points from a motor TP reserve after the Supreme Court's 11-Jun-2026 ruling and two fire losses; the rest from health claims and fire pricing. We carry it in full: FY27E combined ratio {{F.combinedRatio.0|pct}}, EPS −6%.` },
    { h: 'Profit rests on the float', p: 'Underwriting lost money every year since at least FY20; investment income (₹4,825 cr in FY26) is the profit. Each point of combined ratio is ~7% of FY28E profit, each half-point of yield ~8%. A motor TP tariff hike, which the regulator has not granted for years, is the swing factor nobody can date.' },
    { h: 'The multiple', p: `${pem.base}x = own median ${n1(HPE.med)}x since Apr-2021 × the insurer set's ${pc(sectorPe)} (Star Health, GIC Re, SBI Life). The market pays ${n1(peSep)}x Sep-28E; the BUY needs ${n1(multForBuy)}x in a year. MOSL (25x) and Nuvama (25x FY27E) give HOLD-to-SELL answers; Emkay's ~29x is ours.` },
  ],
  keyRows: [['GWP (₹ cr)', 'kpi.gwp', 'num'], ['Combined ratio', 'kpi.combinedRatio', 'pct'], ['Net profit (₹ cr)', 'kpi.pat', 'num'], ['EPS (₹)', 'kpi.eps', 'n2'], ['ROE', 'kpi.roe', 'pct'], ['Book value / share (₹)', 'kpi.bvps', 'n1']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026; Q2FY26 was reported in mid-October 2025): whether the claims ratio returns towards 71-72% without one-offs.',
    'A motor third-party tariff revision (none granted for several years) and IRDAI\'s revised expenses-of-management (EoM) rules.',
    'Fire pricing in the commercial renewal cycle; the status of the ₹1,901 cr GST order stayed by the Bombay High Court.',
    'Ind AS adoption (deferred to FY28 per the Q1 call summary), which Emkay lists as a possible re-rating trigger.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Premium growth: steady, slower than the industry lately', unit: 'GWP (₹ crore); FY27-29E GAM', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GWP', values: [13313, 14003, 18562, 21772, 25594, 28258, 30618, ...F.gwp], fmt: 'num' }], labels: 'all', source: 'MOSL 15-Jul-2026 (history); company decks; GAM estimates' },
      { type: 'line', title: 'Combined ratio: Q1FY27 the worst since FY22', unit: 'Combined ratio, 1/n (%); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Combined ratio', values: [108.8, 104.5, 103.3, 102.8, 103.4, Q1.combinedRatioPrev, Q1.combinedRatio, ...F.combinedRatio], fmt: 'pct' }], labels: 'all', min: 95, max: 110, lines: [{ v: 100, text: 'Break-even' }], source: 'Company decks; MOSL; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit: a dip in FY27E, then growth again', unit: 'Net profit (₹ crore); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'PAT', values: [1271, 1729, 1919, 2508, 2772, ...F.pat], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
      { type: 'column', title: 'Investments carry the profit', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Underwriting result', values: [-980, -866, -1108, Q1.uwPrev, Q1.uw], fmt: 'num' }, { name: 'Investment income', values: [3736, 4197, 4825, Q1.invIncPrev, Q1.invInc], fmt: 'num' }], labels: 'all', source: 'MOSL 15-Jul-2026 p.3, 8; Q1FY27 press release' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(HPE.med)}x median since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), house points', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates' },
      { type: 'hbar', title: 'Insurers de-rated over the same window', unit: 'Trailing P/E on 30-Sep-26 vs median since 1-Apr-2021 (%)', x: ['ICICIGI', ...BASE].map(shortName), series: [{ name: 'Move', values: ['ICICIGI', ...BASE].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'ICICI Lombard', source: 'Screener.in; GAM Research (Star Health from Feb-2023)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries as cited in the valuation chapter' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: RC.map(r => r[0]), series: [{ name: 'Target', values: RC.map(r => r[1]), fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.underwriting, P3.growth, P3.invest, P4.moat, p.financials, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

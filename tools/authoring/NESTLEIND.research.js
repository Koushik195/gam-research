// Nestlé India report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in NESTLEIND.ctx.js /
// ctx2.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the model, so they follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./NESTLEIND.ctx2');
const { F, V, SC, n0, n1, pc1, SQ, QL, SA, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, derate, SET, shortName, shortDate, build, YRS, BL, LINES, LBL, ownDr, medTp, medStreetPe, Q1 } = X;
const P2 = require('./NESTLEIND.part2'), P3 = require('./NESTLEIND.part3'), P3b = require('./NESTLEIND.part3b'), P4 = require('./NESTLEIND.part4'), P4b = require('./NESTLEIND.part4b');
const P5 = require('./NESTLEIND.part5'), P5b = require('./NESTLEIND.part5b'), P5c = require('./NESTLEIND.part5c'), P6 = require('./NESTLEIND.part6');
const G4 = ['milk', 'prepared', 'confectionery', 'beverages'];

const cover = {
  headline: `A superb franchise in a genuine growth spurt, still priced at its own history while FMCG has de-rated 28%; on the street's P/E method, marked down with its sector, our target implies {{dcf.upside|chg}}`,
  lead: `Nestlé India (62.76% owned by Nestlé S.A.) sells MAGGI noodles, NESCAFÉ coffee, KitKat and Munch, and Everyday, Milkmaid, Lactogen and Cerelac: ₹23,155 cr of FY26 revenue, nine factories, 6.2 million outlets, a 4.5% royalty to its parent and ₹1,296 cr of net cash. After two flat years, volumes grew 10.7% in FY26 and revenue 25% in Q1FY27, helped by a new chairman's 40% higher advertising, rural expansion, quick commerce and the Sep-2025 GST cut. Profit followed only in Q1FY27 (+49%): FY26 EPS before one-offs rose just 6%, to ₹16.84, as depreciation and advertising absorbed the growth. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, in line with consensus. The street values Nestlé on **P/E** (60-69x FY28E), roughly its own history. Screener's P/E history for Nestlé is broken by the split, bonus and change of year-end, so we rebuilt it: a **${n1(HB.med)}x** median one-year-forward P/E since Apr-2021. Applying the FMCG sector factor (${SET_FACTOR}%: the eleven-company set trades that far below its five-year medians) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The growth is real, and volume-led', p: 'Domestic real internal growth went from −2% to +2% a quarter in FY25 to 9%, 16.5%, 22% and 19% in Q2FY26-Q1FY27; FY26 tonnes rose 10.7% (confectionery +25%, coffee +18%, MAGGI and pet food +12%). Nestlé grew faster than every FMCG peer with a Jun-2026 quarter on file (+25% vs a ~11% median). Distribution points ~3.4x since 2021, village reach doubled in two years, and KitKat and MAGGI gained share.' },
    { h: 'But two of its drivers are one-offs', p: 'The Sep-2025 GST cut (12-18% to 5% on noodles, chocolates, coffee) and a flat FY25 base flatter FY26-27; both are in the base from Q3FY27 (+18% and +23% comparisons). Management refused to guide and flagged a slowing market, food inflation and rising costs. Milk Products & Nutrition, a third of sales, shrank in tonnes in FY26. We assume growth halves to ~10% from FY28E.' },
    { h: 'Margins are capped by choice and by commodities', p: 'The CFO promises margins "in line with our past track record" (22-24%), not expansion: savings go into advertising. Coffee deflation (−22% YoY) lifted Q1FY27; milk powder (+32%), palm oil (+32%), cocoa and sugar are going the other way, with El Niño a risk. Depreciation rose 29% in FY26 with new plants. We model 23.6-24.0%.' },
    { h: 'Valuation: the stock has not de-rated with its sector', p: `Nestlé trades at ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E, against a ${n1(HB.med)}x rebuilt forward median: only ${Math.abs(Math.round(X.fwdNowVsMed))}% below its history, while FMCG peers are ${Math.abs(SET_FACTOR)}% below theirs. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}. The street's ${medStreetPe}x median on our FY28E would give ₹${n0(X.streetPeOurs)}; the DCF only ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS, reported (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']], // growth rows dropped: FY25 growth vs the 15-month FY24 would read −17%
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the last quarter before the GST cut enters the base; margins after Q1\'s coffee tailwind.',
    'Q3-Q4FY27: growth against +18% and +23% comparisons; does real internal growth hold near 10%?',
    'Commodities: El Niño and the monsoon (milk, sugar), cocoa, palm oil and coffee prices.',
    'Capacity: KitKat lines, the proposed Odisha factory and FY27-28 capex.',
    'FY27 interim dividend (typically February) and payout policy with ~₹1,300 cr+ of cash.',
    'Any new royalty or related-party proposal from Nestlé S.A.; an FMCG sector re-rating.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: +${Q1.revenueGrowthPct}% in Q1FY27 after a flat FY25`, unit: 'Revenue from operations (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in quarterly results' },
      { type: 'column', title: 'EPS before one-offs: flat FY24-26, then +23% in FY27E', unit: 'EPS before exceptional items (₹, 192.83 cr shares); FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'EPS', values: [...SA.map(a => a.epsBefore), ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR26; GAM' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 21.9-24.5% over FY21-26; we model 23.6-24.0%', unit: 'EBITDA margin, Screener basis (%)', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'EBITDA margin', values: [...SA.map(a => a.ebitdaMarginPct), ...F.ebitdaMargin.map(m => Math.round(m * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in; GAM' },
      { type: 'stacked', title: 'Confectionery and coffee rise from 35% to 38% of sales on our build', unit: 'Sale of products by group (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: G4.map(k => ({ name: LBL[k], values: [Math.round(X.PG.find(g => g.key === k).fy25.value), Math.round(BL.base[k]), ...build[k].map(Math.round)], fmt: 'num' })), minLabel: 4000, source: 'AR26 note 24; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Rebuilt forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ next April-March year\'s EPS before one-offs (x), weekly', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (adjusted, checked vs NSE); rebuilt EPS; GAM FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated (${SET_FACTOR}% median); Nestlé only ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%); Nestlé on rebuilt EPS before one-offs', x: [...sortedPeers.map(shortName), 'Nestlé India'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Nestlé India', source: 'Screener.in P/E series; sector-factor.js; GAM' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}; street median ₹${n0(medTp)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Jul-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'GAM target', 'EV/EBITDA', 'CMP', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, V.tp, Math.round(mv('ev').value), price, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.blocks] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.foods, P3.confectionery, P3.coffee, P3.milk, P3b.parent, P3b.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, valuation, P5c.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

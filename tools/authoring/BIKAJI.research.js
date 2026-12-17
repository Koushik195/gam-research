// Bikaji Foods report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, categories and markets, costs, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in BIKAJI.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BIKAJI.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, OWN, OWN12, sector, MULT, ALT, epsSep, rating, medTp, Q1, sa, C, PLI, D } = X;
const P2 = require('./BIKAJI.part2'), P3 = require('./BIKAJI.part3'), P4 = require('./BIKAJI.part4'), P5 = require('./BIKAJI.part5'), P6 = require('./BIKAJI.part6');
const volCagr = (Math.pow(sa('FY26').volumeKt / sa('FY23').volumeKt, 1 / 3) - 1) * 100;
const em = D.street.brokers.find(s => s.broker === 'Emkay Global' && !s.stale), hs = D.street.brokers.find(s => /HSIE/.test(s.broker));

const cover = {
  headline: `A mid-teens grower in Indian snacks, 46% off its peak: the house rule gives BUY at ₹${n0(V.tp)}, the lowest target on the street`,
  lead: `Bikaji Foods makes Bikaneri bhujia, namkeen, packaged sweets, papad and western snacks in Bikaner and four other own plants, sold through ~14.5 lakh outlets (3.7 lakh served directly), two-thirds of it in Rajasthan, Assam and Bihar. Revenue has grown ${n1(X.CAGR.BIKAJI)}% a year since FY23 to ₹${n0(sa('FY26').revenue)} cr, volume ${n1(volCagr)}% a year. Q1FY27 revenue rose ${Q1.revenueGrowthPct}% (volume +${Q1.volumeGrowthPct}%) but the EBITDA margin fell to ${Q1.ebitdaMarginPct}% (${Q1.ebitdaMarginLyPct}%): the founder's death in April shut the plants for days, workers left Bikaner for the Bengal elections, and raw materials rose. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E; FY28 has to absorb the end of the ₹50 cr-a-year PLI incentive. The street values Bikaji on one-year-forward P/E (Emkay ${em.multiple} ${em.on}, HSIE ${hs.multiple}; MOSL's DCF implies 55x FY28E). The house rule (Bikaji's own forward P/E median since listing, ${n1(OWN.med)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of FMCG stocks over the same window) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The street median target is ₹${n0(medTp)}; the DCF (₹${n0(mv('dcf').value)}) says the market is paying for growth well beyond FY29. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume-led growth, with plants half empty', p: `Volume rose from ${n0(sa('FY23').volumeKt)}k to ${n0(sa('FY26').volumeKt)}k tonnes in three years (+${n1(volCagr)}% a year) and +${Q1.volumeGrowthPct}% in Q1FY27 despite a disrupted first six weeks. Capacity of 3.25 lakh tonnes is ~48% used (target ~70% by FY29), so growth needs little capex. The focus states grew ${Q1.geography.focus[2]}% in Q1 (Uttar Pradesh +${Q1.upGrowthPct}%), against ${Q1.geography.core[2]}% in the core three.` },
    { h: 'The mix is moving to faster, richer lines', p: `Western snacks grew ${Q1.categories.western[2]}% in Q1FY27, The Hazelnut Factory sweet shops ${Q1.retail.growthPct}% (${Q1.retail.stores} stores), quick commerce ~100%. Exports are 3-4% of sales with a target of 5-6%. These lines carry higher prices per kg; we model western +20/18/16% and retail +50/45/40% for FY27-29E against ethnic snacks at +13/13/12%.` },
    { h: 'The PLI cliff and commodities cap the margin in FY28', p: `The food PLI paid ₹${n0(PLI.byYear.FY24)} cr in FY24, ₹${n0(PLI.byYear.FY25)} cr in FY25, ₹${n0(PLI.byYear.FY26)} cr in FY26 and ends after ~₹50 cr in FY27 (~150 bp of margin). Ex-PLI, the FY27E margin is ${n1(X.exPli.FY27)}%. We model EBITDA margins of ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E: price, mix and fuller plants replace most of the PLI by FY29, not FY28. Management's 15% is a three-year aim.` },
    { h: 'Valuation: cheap against its past, not against its cash flows', p: `At ₹${n0(price)} (the 52-week low, ${Math.abs(X.M.price.currentDrawdown)}% below the Sep-2024 peak) the stock trades at ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS vs a ${n1(OWN.med)}x forward median since listing. The rule gives ${MULT.base}x; the last 12 months (${n1(OWN12.med)}x × the peers' 12-month move) give ${ALT.last12}x (₹${n0(X.tpAt(ALT.last12))}). Our ${MULT.base}x is below every broker's 50-55x, because the sector de-rated too.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the festive sweets and gifting season, and whether two price rises in ~90 days hold volume growth near 8-10%.',
    'FY28 margin guidance as the PLI incentive ends after FY27 (~₹50 cr; ~150 bp of margin).',
    'Capacity moves: bhujia at a second plant (cuts the dependence on Bikaner), the Bikaner sweets plant (~₹100 cr FY27 capex) and the Nepal joint venture plant (8-9 months).',
    'The Hazelnut Factory: ~10 new stores in FY27 and its path to profit; Bikaji owns 49% and plans to reach 53%.',
    'Settlement of the founder\'s estate: 33.7% of the company is under transmission to his legal heirs.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], A = X.A, ixA = y => A.labels.indexOf(y);
const exPliEps = [2024, 2025, 2026, 2027].map(y => Math.round(X.epsXP[y] * 100) / 100);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~15% a year since FY21; we see 13-15% for FY27-29E', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => A.sales[ixA(y)]), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Category sales: ethnic snacks are two-thirds; western and papad growing faster', unit: '₹ crore', x: SA.map(r => r.fy), series: [{ name: 'Ethnic snacks', values: SA.map(r => Math.round(r.ethnic)), fmt: 'num' }, { name: 'Packaged sweets', values: SA.map(r => Math.round(r.sweets)), fmt: 'num' }, { name: 'Western snacks', values: SA.map(r => Math.round(r.western)), fmt: 'num' }, { name: 'Papad', values: SA.map(r => Math.round(r.papad)), fmt: 'num' }], labels: 'none', source: 'Company presentations (FY25 restated in the Q4FY26 deck); excludes retail, PLI and other operating income' },
    ] },
    { pair: [
      { type: 'line', title: 'Revenue growth by quarter vs volume growth', unit: 'y/y growth (%)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revYoYPct), fmt: 'pct' }, { name: 'Volume', values: SQ.map(q => q.volYoYPct ?? null), fmt: 'pct' }], labels: 'last', source: 'Screener.in (revenue growth); company presentations (volume, from Q1FY26)' },
      { type: 'line', title: 'EBITDA margin by quarter: 8-16%, swung by festivals, costs and PLI', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in (consolidated quarterly results; includes PLI)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS with and without the PLI incentive', unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Reported', values: [...['FY24', 'FY25', 'FY26'].map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }, { name: 'Excluding PLI (after tax)', values: [...exPliEps, ...F.eps.slice(1).map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY25-26 and Q1FY27 call (PLI); GAM estimates; PLI taxed at 26%' },
      { type: 'column', title: 'PLI incentive: ₹93 cr in FY24, ends after FY27', unit: 'PLI booked in revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E'], series: [{ name: 'PLI', values: [PLI.byYear.FY24, PLI.byYear.FY25, PLI.byYear.FY26, PLI.byYear.FY27E, 0], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 (note on government grants); Q1FY27 call (₹12.5 cr a quarter in FY27)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now (${n1(X.sepNow)}x Sep-28E) vs ${n1(OWN.med)}x median since Dec-2022`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY24-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.current.map(s => `${s.broker.replace(' (HSIE)', '').replace(' Global', '')}`), 'Street median', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [...X.current.map(s => s.tp), medTp, Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Aug-2026; JM Financial Mar-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.categories, P3.costs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

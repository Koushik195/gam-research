// BEML report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, the three
// business groups, order book, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in BEML.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./BEML.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, b, price, OWN, OWNB, OWNADJ, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwdAll, mv, BL, YRS, LBL } = X;
const P2 = require('./BEML.part2'), P3 = require('./BEML.part3'), P4 = require('./BEML.part4'), P5 = require('./BEML.part5'), P6 = require('./BEML.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1];

const cover = {
  headline: 'Three businesses, one record order book and a margin that has never earned its multiple: fairly priced on the rule, rich on our earnings',
  lead: `BEML makes mining trucks and dozers for Coal India, high-mobility and recovery vehicles for the Army, and metro cars, Vande Bharat sleeper trains and India's first 280 km/h trainsets. The order book reached a record ₹${n0(obEnd)} cr on 1-Jul-2026 (3.7x FY26 revenue), two-thirds of it rail and metro. But FY26 EPS halved to ₹${n1(A.eps[b])} on ₹257 cr+ of one-time losses on two fixed-price metro contracts, and the margin before them (~12.8%) is still the best BEML has ever done. We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E), ~25-30% below the street's FY28E, because we do not assume a margin BEML has never reached and growth needs working capital that is funded with debt. The street values BEML on **P/E on FY28E (27-40x)**, median target ₹${n0(medTp)}. Applying **${peMult}x** (BEML's ${n1(OWN.med)}x forward-P/E median since 2021, with the FY26 trough left out, raised ${pc(sector)} for the defence sector) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated from ~20-35x forward earnings (2021-23) to ~30-55x (since 2024); the post-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)} (working capital absorbs the cash). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in rail and defence mobility', p: 'India\'s metro-car incumbent (2,130+ cars), designer of the Vande Bharat sleeper and the 280 km/h trainset (Indian IP), sole supplier of high-mobility vehicles for several missile programmes, and Coal India\'s main domestic dump-truck maker. Rail & Metro is ~65% of a ₹16,285 cr book; the FY27 pipeline is ~₹35,000-40,000 cr.' },
    { h: 'But margins have never matched the story', p: `EBITDA margin (before other income) peaked at ${n1(A.ebitdaMargin[b - 1])}% in FY25 and was ${n1(A.ebitdaMargin[b])}% in FY26; Q1FY27 was 0.2%. Fixed-price tenders priced years earlier created ₹232.6 cr of onerous-contract provisions in FY26. Management guides "at least 13%" for FY27 and talks of 16-18%; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth costs cash', p: `Receivables (₹${n0(A.receivables[b])} cr) and inventory (₹${n0(A.inventories[b])} cr) together exceed a year's revenue, and 40-45% of sales land in Q4. Holding working capital at FY26's ratio, net debt rises from ~₹270 cr to ~₹${n0(-F.treasury[2])} cr by Mar-2029, before the debt-funded BRAHMA plant is fully paid for.` },
    { h: 'Valuation: HOLD on the rule; BUY needs the street\'s margin', p: `At ₹${n0(price)} BEML trades at ${n1(fwdNow)}x our FY28E EPS. The rule gives ${peMult}x and {{dcf.tp|inr}}; the post-2024 window ₹${n0(altTp.postBreak)}; EPS before the FY26 one-offs (no trough) ${ALT.adjEps}x and ₹${n0(altTp.adjEps)}. The street's targets (median ₹${n0(medTp)}) rest on FY28E EPS of ₹69-75, i.e. margins of 14-15%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first-half revenue against "high 20s" growth guidance and the margin against "at least 13%".',
    'Order awards: six live metro tenders (~₹8,000 cr), 16 high-speed trainsets, metro export bids (~₹15,000 cr); FY27 inflow target ₹20,000 cr.',
    'Defence orders: ARV overhaul (230 vehicles cleared by the DAC), QRSAM vehicles (₹600-700 cr), mine burier, tank transporters; AMCA prototype bid (with Bharat Forge and Data Patterns).',
    'Mining: finalisation of ~₹900 cr of L1 contracts and Coal India\'s H2 ordering.',
    'First 280 km/h trainset out of the factory (expected around early 2027) and the 26% strategic sale (approved 2016-17, no visible progress).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a record ₹4,351 cr in FY26; we expect +22% in FY27E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS: ₹35 in FY25, ₹17 in FY26, back above ₹40 in FY27E', unit: 'EPS (₹, split-adjusted); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (restated for the Nov-2025 split); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: ₹8,570 cr (Mar-23) to ₹16,285 cr (Jul-26)', unit: 'Order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Investor presentation (10-Jun-2026); AR FY26 (1-Jul-2026)' },
      { type: 'stacked', title: 'Our revenue build: rail & metro carries the growth', unit: "Revenue by business group (₹ '000 crore)", x: ['FY26', ...YRS], series: BL._lines.map(k => ({ name: LBL[k], values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'GAM Research estimates; FY26 from the investor presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: Q4 makes the year; Q1FY27 0.2%', unit: 'EBITDA margin, excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: -10, max: 30, source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Receivables and inventory exceed a year of revenue', unit: '₹ crore (year end)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Receivables + inventory', values: [-4, -3, -2, -1, 0].map(k => A.receivables[b + k] + A.inventories[b + k]), fmt: 'num' }, { name: 'Revenue', values: [-4, -3, -2, -1, 0].map(k => A.sales[b + k]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~20-35x in 2021-23, ${n1(OWNB.med)}x since Apr-2024, ${n1(OWN.med)}x median (FY26 trough out)`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwdAll.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwdAll.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median (trough out): ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E. Apr-2024 to Mar-2025 points use the FY26 trough EPS (₹17.0) and are left out of the median.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};
if (OWNADJ.med == null) throw new Error('adj median missing');

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.groups, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

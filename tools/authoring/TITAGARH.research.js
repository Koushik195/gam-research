// TITAGARH report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, order book, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary,
// statement notes). Shared inputs in TITAGARH.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./TITAGARH.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, b, price, OWN, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwd27, mv, BL, YRS, LBL, exEps, seriesOn, POST, grid, ASOF, DCFALT } = X;
const P2 = require('./TITAGARH.part2'), P3 = require('./TITAGARH.part3'), P4 = require('./TITAGARH.part4'), P5 = require('./TITAGARH.part5'), P6 = require('./TITAGARH.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1], FY = C.fy26;
const exNow = exEps[2026];

const cover = {
  headline: `From wagons to metro cars: EPS can rise ~${n1(F.eps[2] / exNow)}x by FY29 if the passenger book is delivered on time`,
  lead: `Titagarh is India's largest private freight-wagon maker and is turning itself into a passenger-train builder: metro cars for Pune, Bengaluru, Gujarat and Mumbai, and (with BHEL) 80 Vande Bharat sleeper trains with 35 years of maintenance. Passenger work is now ~81% of a ₹${n0(obEnd)} cr standalone order book (Jun-2026, 4.0x FY26 revenue). FY25-26 were poor: the exit from Firema, its Italian associate, cost ~₹297 cr over the two years, and wagon output fell 26% in FY26 on wheel shortages. FY26 EPS was ₹${n1(A.eps[b])} (₹${n1(exNow)} before the ₹64.8 cr exceptional item). We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E) as coaches ramp from 63 to several hundred a year. The street values Titagarh on **P/E two to three years out (25-35x)**, median target ₹${n0(medTp)}. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x forward-P/E median since its FY23 turnaround, on EPS before one-offs, cut ${pc(-sector).replace('+', '')} for the de-rating of the railway stocks over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF only ₹${n0(Math.round(mv('dcf').value / 10) * 10)}, because growth absorbs working capital and free cash flow is negative through FY29E. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The book has turned to passenger', p: `Passenger Rail Systems (PRS) is ₹10,395 cr of the ₹${n0(obEnd)} cr standalone book: 491 metro cars (two-year supply) and 1,280 Vande Bharat sleeper coaches (Titagarh gets ~51% of the car value, over ~5 years). PRS revenue was ₹${n0(FY.prs)} cr in FY26 and ₹${n0(C.q1fy27.prs)} cr in Q1FY27 alone (+197%); coaches rose from 12 (FY25) to 63 (FY26) and 30 in Q1FY27, against a FY27 target of ~200.` },
    { h: 'Freight is waiting for one tender', p: `Freight Rail Systems (FRS) earned ₹${n0(FY.frs)} cr in FY26 (−25%) on 7,019 wagons; output is held at 600-650 a month and the ~5,300 wagons left in the book are all due in FY27. FY28-29E freight growth assumes the large Railways wagon tender lands in FY27; without it freight revenue falls.` },
    { h: 'Firema is gone, and with it the losses', p: 'Titagarh exited its loss-making Italian associate in FY26 (business sold to FS Group in Mar-2026) after ~₹297 cr of provisions and restated losses over FY25-26. FY25 was restated from ₹275 cr to ₹87 cr of profit in the FY26 accounts. We value the business on EPS before these one-offs and forecast none.' },
    { h: `Valuation: ${rating} on the rule, but the near years are expensive`, p: `At ₹${n0(price)} Titagarh trades at ${n1(fwd27)}x our FY27E and ${n1(fwdNow)}x our FY28E EPS. The rule gives ${peMult}x on Sep-28E and {{dcf.tp|inr}}; reported EPS (troughs out) gives ₹${n0(altTp.reported)}; starting the history in 2021 instead of 2023 gives ₹${n0(altTp.since21)}, a HOLD. On the street's own 25-35x the target would be ₹${n0(X.tpAt(25))}-${n0(X.tpAt(35))}. The upside depends on delivering a ~${Math.round((Math.pow(F.eps[2] / exNow, 1 / 3) - 1) * 100)}% EPS CAGR from FY26 (before one-offs) to FY29E: passenger volumes have missed targets before.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): coach deliveries against the 45-50-a-quarter guide and the FRS margin at 600-650 wagons a month.',
    'Award of the large Indian Railways wagon tender, which the FY28-29E freight recovery needs.',
    'First Vande Bharat sleeper train and the Mumbai metro prototype (Q3-Q4 FY27), then series production.',
    'Forged-wheel JV with Ramkrishna Forgings: trial production in Q2FY27, first invoicing within FY27 (its losses sit in EBITDA until then).',
    'Promoter warrants (21.12 lakh at ₹947, ~1.6% dilution) due for conversion by May-2027; outside investors for the Falta shipyard.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const EY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], EYN = [2022, 2023, 2024, 2025, 2026];
const fwd = seriesOn(exEps, POST, grid, true);
const segQ = SQ.filter(q => q.frs != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a dip in FY26, then the passenger ramp', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'EPS: reported vs before the Firema one-offs', unit: 'EPS (₹); FY27-29E = GAM', x: [...EY, ...YRS], series: [{ name: 'Reported', values: [...EYN.map(y => X.repEps[y]), ...F.eps], fmt: 'n1' }, { name: 'Before one-offs', values: [...EYN.map(y => exEps[y]), ...F.eps], fmt: 'n1' }], labels: 'none', source: 'Screener.in (FY25 restated); AR FY26 and Q4FY25 results (FY25 as first reported, FY26 before the exceptional item); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: `Standalone order book ₹${n0(obEnd)} cr, 4x FY26 revenue`, unit: 'Standalone FRS + PRS order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Investor presentations (Q3FY26, Q4FY26, Q1FY27)' },
      { type: 'stacked', title: 'Our revenue build: passenger overtakes freight in FY29E', unit: "Revenue by business (₹ '000 crore)", x: ['FY26', ...YRS], series: BL._lines.map(k => ({ name: LBL[k], values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'GAM Research estimates; FY26 from the Q4FY26 presentation and AR FY26' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue by segment: passenger rising, freight falling', unit: 'Standalone segment revenue (₹ crore)', x: segQ.map(q => q.q), series: [{ name: 'Freight', values: segQ.map(q => Math.round(q.frs)), fmt: 'num' }, { name: 'Passenger', values: segQ.map(q => Math.round(q.prs)), fmt: 'num' }], labels: 'none', source: 'Quarterly investor presentations (segment results)' },
      { type: 'line', title: 'Segment EBIT margins: freight steady at ~12%, passenger 11-19%', unit: 'Segment EBIT margin (%)', x: segQ.map(q => q.q), series: [{ name: 'Freight', values: segQ.map(q => Math.round(q.frsEbit / q.frs * 1000) / 10), fmt: 'pct' }, { name: 'Passenger', values: segQ.map(q => Math.round(q.prsEbit / q.prs * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 25, source: 'Quarterly investor presentations (segment results)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since the FY23 turnaround: median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: [...fwd.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2023: ${n1(OWN.med)}x (our multiple: ${peMult}x)` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); EPS before one-offs (FY25 as first reported, FY26 before the exceptional item), GAM estimates for FY27-28E. Apr-2024 to Mar-2025 points are on FY26 EPS of ₹13.9.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};
if (!(DCFALT.engine > 0)) throw new Error('DCF replica missing');

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

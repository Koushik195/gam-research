// Bharat Electronics report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, order book, exports & non-defence, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in BEL.ctx.js / ctx2.js. Forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./BEL.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector, rating, ST, latest, medTp, fwdNow, fwd, mv, DCFALT } = X;
const P2 = require('./BEL.part2'), P3 = require('./BEL.part3'), P4 = require('./BEL.part4'), P5 = require('./BEL.part5'), P6 = require('./BEL.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1];

const cover = {
  headline: 'India\'s defence-electronics champion: a fine business, but the price needs the post-2024 multiple to last',
  lead: `BEL makes the radars, missile-system electronics, EW suites, sonars and radios of India's armed forces, with an order book of ₹${n0(obEnd)} cr (1-Jul-2026, 2.6x revenue), no debt and a ${Math.round(A.roe[b])}% ROE. FY26 revenue rose 16% and EBITDA margin held at ${n1(A.ebitdaMargin[b])}%; Q1FY27 revenue rose 25% but the margin fell to 25% and orders were thin, with QRSAM (~₹30,000 cr) still unsigned on 30-Sep-2026. The street values BEL on **P/E (40-45x FY28E)**, median target ~₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, 5-12% below the street because we hold the margin near guidance through the 2027 wage revision. Applying **${peMult}x** (BEL's ${n1(OWN.med)}x forward-P/E median since 2021, raised ${pc(sector)} for the defence sector's premium to its five-year medians) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: BEL re-rated in 2023-24; on the post-2024 window alone the same method gives ₹${n0(altTp.postBreak)} (HOLD). Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A franchise with real advantages', p: `The armed forces' electronics house for 70 years: ~88% of turnover from Indian defence, roughly a third each from Army, Navy and Air Force; the default integrator for air-defence systems (Akash, LRSAM, QRSAM next) and DRDO's largest partner on Kusha. Margins rose from ~22% (FY20-23) to 29% on indigenisation, R&D is 7.7% of turnover, and the balance sheet holds ~₹9,400 cr of cash.` },
    { h: 'But orders have stalled and cash lags profit', p: `The order book has been ₹72,000-76,000 cr since Apr-2024: orders (₹${n0(C.fy26.ordersWon)} cr in FY26) only match revenue. FY27's ₹55,000 cr target needs QRSAM; Apr-Sep announcements total ₹${n0(C.ordersFy27.sum)} cr. Operating cash was ${Math.round(A.cfoToPat[b - 1])}% and ${Math.round(A.cfoToPat[b])}% of profit in FY25-26 as customer advances fell and receivables rose to 176 days.` },
    { h: 'Margins are at a peak, not a floor', p: `Q1FY27's 25% margin was "product mix", and management still guides 28% for FY27 (company basis). We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} (Screener basis) as the ten-yearly wage revision starts in Jan-2027, R&D rises toward 8% and private competition grows (Adani won Netra Mk2). EPS grows ~${Math.round(X.epsCagr)}% a year to FY29E.` },
    { h: 'Valuation: the 2023-24 re-rating does the work', p: `At ₹${n0(price)} BEL trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 16-19x in FY22-24 and ~40x since 2024; the median since 2021 is ${n1(OWN.med)}x. On the house rule we get ${peMult}x and {{dcf.tp|inr}}; on the post-2024 window, ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}. Either way the stock is not cheap: our DCF is ₹${n0(Math.round(mv('dcf').value / 10) * 10)} (₹${n0(DCFALT.owc25)} with leaner working capital).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'QRSAM (~₹30,000 cr): CCS approval and contract signing (management: "maximum by September"; not signed by 30-Sep-2026).',
    'Q2FY27 results (due by mid-November 2026): margin recovery toward 28%, H1 balance sheet (receivables, advances), H1 order inflow.',
    'Other FY27 orders: Shatrughat/Samaghat (~₹9,000 cr), HAMMER (~₹2,500 cr), Shakti Phase 4 (~₹2,000 cr), NGC or P-75I electronics.',
    'Wage revision from Jan-2027 (three months\' provision in FY27) and the employee-cost guide of ~12% of revenue.',
    'Export order wins against the ~US$300 mn FY27 target; AMCA bid with L&T.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fy = SA.filter(a => a.orderBookEnd);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue up ~15% a year; FY27-29E at the same pace', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'The order book stopped growing in 2024', unit: "Order book at year end (₹ '000 crore)", x: [...fy.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...fy.map(a => Math.round(a.orderBookEnd / 100) / 10), Math.round(obEnd / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'AR FY26 (1 April positions); Q1FY27 call' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: a step-up to 29%, which we expect to ease', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 32, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly margin swings with mix: 25% in Q1FY27', unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash from operations fell far below profit in FY25-26', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit', values: A.pat.slice(-6), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-6), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Customer advances shrank as receivables grew', unit: '₹ crore (year end)', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Advances from customers', values: [-3, -2, -1, 0].map(k => A.customerAdvances[b + k]), fmt: 'num' }, { name: 'Trade receivables', values: [-3, -2, -1, 0].map(k => A.receivables[b + k]), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedules)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since 2021, ~40x since 2024`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: OWN.med, text: `Median since 2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.beyond, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

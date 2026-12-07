// BHEL report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in BHEL.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./BHEL.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWN21, MULT, ALT, altTp, epsSep, sectorB, rating, ST, medTp, fwdNow, fwd, mv, Q1, nBuy, nSell, pc1 } = X;
const P2 = require('./BHEL.part2'), P3 = require('./BHEL.part3'), P4 = require('./BHEL.part4'), P5 = require('./BHEL.part5'), P6 = require('./BHEL.part6');
const peMult = MULT.base, OB = C.orderBook.history;
const latest = ST.filter(s => s.tp).sort((a, c) => c.tp - a.tp);

const cover = {
  headline: 'The coal-power turnaround is real; at ₹416 the market already pays for it',
  lead: `BHEL builds most of India's coal power equipment and is executing a second thermal cycle: orders of ₹77,907 / 92,535 / 75,916 cr in FY24-26 lifted the order book to ₹${n0(Q1.orderBook)} cr (30-Jun-2026, ~7.7x revenue). FY26 revenue rose 19% and EPS tripled to ₹${n1(A.eps[b])}; Q1FY27 revenue rose 40% and BHEL made a June-quarter profit for the first time in eight years. Brokers split ${nBuy} positive to ${nSell} negative, most valuing it on **P/E (25-40x FY28E/Sep-28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below the street on margin and working capital. Applying **${peMult}x** (BHEL's ${n1(OWN.med)}x forward-P/E median since the Apr-2024 earnings break, turnaround rule, adjusted ${pc1(sectorB)} for the peers' move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The house since-2021 window gives ₹${n0(altTp.since21)}, also HOLD. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Demand is not the problem', p: `India targets ~97 GW of new coal capacity by 2034-35 and brokers count a 110 GW+ pipeline; BHEL took ~57% of FY26 thermal orders. With ₹${n0(Q1.orderBook)} cr in hand, our revenue (+22% / +20% / +16%) needs no new orders, and nuclear, HVDC, rail and coal gasification add ~₹65,000 cr of non-thermal work.` },
    { h: 'Margins are recovering from a very low base', p: `EBITDA margin went from −18% (FY21) and 3-5% (FY22-25) to 7.6% in FY26; employee cost fell from 31% to 19% of revenue. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, but fixed-price EPC, ₹3,673 cr of liquidated-damages claims and a history of write-back-driven profits keep us below the street.` },
    { h: 'Cash and governance are the weak spots', p: `Operating cash over FY15-26 was ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of profit; FY25-26 improved only because new orders brought advances. The board has no independent director, and the government sold 5% in Feb-2026 and can sell ~7% more without losing control.` },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} BHEL trades at ${n1(fwdNow)}x our FY28E EPS, close to its ${n1(OWN.med)}x post-break median. On near-zero EPS its P/E was 46-156x, so the since-2021 median (${n1(OWN21.med)}x) overstates the norm. Our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) shows how much growth and cash the price already assumes.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'RED' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): margin outside Q4, H1 balance sheet (advances, contract assets, borrowings), H1 orders.',
    'Further thermal awards from the 110 GW+ pipeline (NTPC, state utilities, private developers) and BHEL\'s share of them.',
    'Any further government OFS (holding 58.17%).',
    'Nuclear (NPCIL, SMR policy) and HVDC orders; Vande Bharat sleeper deliveries with Titagarh.',
    'Liquidated-damages settlements and any write-offs on overseas receivables (Sudan ₹196 cr).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fy = SA.filter(a => a.orderBookEnd);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: back above FY15 only in FY26; ~19% a year to FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order book: ₹90,000 cr to ₹2.6 lakh cr in three years', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q1FY27 supplementary information' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: from losses to 7.6%; we model 10.5-12.5%', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -20, max: 15, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly margin swings: −10% to +14% within FY26', unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash from operations: negative in FY23-24, strong in FY25-26', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit', values: A.pat.slice(-6), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-6), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Customer advances tripled as the new orders came in', unit: '₹ crore (year end, standalone)', x: fy.map(a => a.fy), series: [{ name: 'Customer advances', values: fy.map(a => a.contractLiab), fmt: 'num' }, { name: 'Contract assets', values: fy.map(a => a.contractAssets), fmt: 'num' }], labels: 'all', source: 'AR FY26 (Financial Performance Trend)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since the break; 46-156x on near-zero EPS before`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2024: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jul-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

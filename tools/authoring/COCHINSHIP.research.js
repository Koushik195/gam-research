// Cochin Shipyard report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, shipbuilding book, ship repair & the ISRF JV, expansion, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in COCHINSHIP.ctx.js / ctx2.js. Forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./COCHINSHIP.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, SA, b, price, OWN, OWNB, OWNALL, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwdAll, mv, DCFALT, BL, YRS } = X;
const P2 = require('./COCHINSHIP.part2'), P3 = require('./COCHINSHIP.part3'), P4 = require('./COCHINSHIP.part4'), P5 = require('./COCHINSHIP.part5'), P6 = require('./COCHINSHIP.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1];

const cover = {
  headline: 'The carrier yard after the carrier: a good franchise whose earnings are resetting lower, at a price that already assumes the old multiple',
  lead: `Cochin Shipyard built India's first aircraft carrier and runs its largest ship-repair business. FY24-25 were record years (EPS ₹${n1(A.eps[b - 2])} and ₹${n1(A.eps[b - 1])}) because of nominated carrier work and two carrier refits; FY26 EPS fell to ₹${n1(A.eps[b])} and on 10-Sep-2026 management guided the margin to ~14% on tendered work. The order book is ₹${n0(obEnd)} cr (4.4x revenue) and revenue should keep growing 12-15% a year, but other income falls (the cash went into new docks), and a ₹6,500 cr, mostly debt-funded expansion raises depreciation and interest. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E), flat, and 30-45% below the street's FY28E. The street values CSL on **P/E on FY28E (35-45x)**, median target ₹${n0(medTp)}. Applying **${peMult}x** (CSL's ${n1(OWN.med)}x forward-P/E median since 2021, with the FY23 trough left out, raised ${pc(sector)} for the defence sector) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated from 5-17x forward earnings (2022-23) to 45-100x (since 2024); the post-2024 window gives the same ${ALT.postBreak}x because the peers have since de-rated. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)} (the expansion capex and export working capital consume the cash). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise: carriers, big ships and repair', p: 'The only Indian yard that has built an aircraft carrier (INS Vikrant), a new 310 m dry dock that can take a 70,000-tonne ship, ~45% of Indian ship repair across five units, and a European export book (₹7,200 cr) in green and specialised vessels. L1 on five survey vessels (~₹5,000 cr) and best placed for the Navy\'s Landing Platform Docks.' },
    { h: 'But the earnings base is resetting', p: `Ship repair earned 36-39% segment margins in FY24-25 on carrier refits and 26% in FY26; Q1FY27 repair revenue fell 37%. Management now guides ~14% blended EBITDA margin (shipbuilding 10-12%, repair 20-24%) and says all defence work is tendered. Other income (${Math.round(A.otherIncomeShare[b])}% of FY26 pre-tax profit, half of it provision write-backs) falls as the cash is gone.` },
    { h: 'Cash and capex: from net cash to net debt', p: `Cash fell from ₹${n0(A.cash[b - 3])} cr (Mar-23) to ₹${n0(A.cash[b])} cr and the yard borrowed ₹1,076 cr short-term in FY26 as export ships (paid ~70% on delivery) filled inventory. A further ~₹6,500 cr of expansion (block fabrication, Vadinar, Tuticorin) is planned, ~80% debt. We model net debt from FY28E; the ISRF JV (₹900 cr cash) and a 25% capex subsidy would help but are not yet approved.` },
    { h: 'Valuation: fair on the rule, rich on our earnings', p: `At ₹${n0(price)} CSL trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 5-17x in 2022-23 and ${n1(OWNB.med)}x median since Apr-2024; the rule gives ${peMult}x and {{dcf.tp|inr}}, a HOLD. Including the FY23 trough the median would be ${n1(OWNALL.med)}x (₹${n0(altTp.withTrough)}); on the shipyard peers' de-rating ${ALT.shipyards}x (₹${n0(altTp.shipyards)}). DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Next Generation Survey Vessels (~₹5,000 cr, CSL L1): contract signing, expected around Nov-2026 (CMD).',
    'Q2FY27 results (due by mid-November 2026): ship-repair recovery, margin against the ~14% guide, H1 cash flow as export ships deliver.',
    'ISRF-Drydocks World JV: MoPSW, DIPAM and shareholder approvals; ₹900 cr cash on completion (targeted before Mar-2027).',
    'Navy RFPs: Landing Platform Docks (~₹32,000 cr), mine countermeasure vessels (~₹36,000 cr), P-17B bids.',
    'Shipbuilding Development Scheme approval of the 25% capex subsidy; DCI repeat dredger (~₹1,300 cr).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue doubled since the FY23 gap; we expect 12-14% a year', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS: record FY25, flat at ~₹25 to FY29E on our numbers', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (split-adjusted); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Segment margins: repair 36-39% in FY24-25, then 26%', unit: 'Segment result (PBIT) ÷ segment revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Shipbuilding', values: SA.map(a => a.sbMargin), fmt: 'pct' }, { name: 'Ship repair', values: SA.map(a => a.srMargin), fmt: 'pct' }], labels: 'last', min: 0, max: 45, source: 'Consolidated segment reporting (results filings, AR FY26 note 58)' },
      { type: 'column', title: 'Ship repair by quarter: the carrier refits have gone', unit: 'Ship-repair revenue (₹ crore)', x: QL, series: [{ name: 'Ship repair', values: SQ.map(q => q.srRev), fmt: 'num' }], labels: 'all', source: 'Consolidated segment reporting (results filings)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Our revenue build: shipbuilding carries the growth', unit: "Revenue by segment (₹ '000 crore)", x: ['FY26', ...YRS], series: [['shipbuilding', 'Shipbuilding'], ['shipRepair', 'Ship repair']].map(([k, nm]) => ({ name: nm, values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'GAM Research estimates; FY26 from AR FY26 note 58' },
      { type: 'column', title: 'Cash halved since FY23 as docks and export ships absorbed it', unit: '₹ crore (year end)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash and bank', values: [-4, -3, -2, -1, 0].map(k => A.cash[b + k]), fmt: 'num' }, { name: 'Borrowings incl. leases', values: [-4, -3, -2, -1, 0].map(k => A.borrowings[b + k]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 5-17x in 2022-23, ${n1(OWNB.med)}x since 2024, ${n1(OWN.med)}x median (FY23 trough out)`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwdAll.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwdAll.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median (trough out): ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E. Apr-2021 to Mar-2022 points use the FY23 trough EPS and are left out of the median.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};
if (DCFALT.engine == null) throw new Error('dcf replica missing');

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.repair, P3.expansion, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

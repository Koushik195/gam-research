// Prime Focus report, part B: cover, story in charts, merger of part2-6. Shared inputs in PFOCUS.ctx.js / ctx2.js. Forecast and
// valuation figures are live tokens that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PFOCUS.ctx');
const { C, F, V, A, n0, n1, n2, pc, pc1, Q1, BAL, price, sh, mv, hm, HEV, evNow, rating, sectorDrEv, drEv, SET, shortName, impliedX, fwdEvChart, S, SQ, base, E28, nd28, MINPCT, BRAHMA, ASOF_TXT } = X;
const P2 = require('./PFOCUS.part2'), P3 = require('./PFOCUS.part3'), P4 = require('./PFOCUS.part4'), P5 = require('./PFOCUS.part5'), P6 = require('./PFOCUS.part6');
const w12 = S('w12'), w26 = S('w26'), br = S('brahma'), R = BAL.ramayana, b = X.b;

const cover = {
  headline: 'A fine visual-effects business under ₹4,800 cr of debt, priced at more than twice what its own history supports',
  lead: `Prime Focus owns ${C.structure.dnegStakePct}% of DNEG, which makes visual effects and animation for Hollywood. FY26 was a record: revenue ₹${n0(A.sales[b])} cr (+30%) and EBITDA ₹${n0(A.ebitda[b])} cr. But depreciation and interest took four-fifths of that EBITDA, and shareholders earned ₹${n2(A.eps[b])} a share on the ${n1(sh)} cr shares now in issue; Q1FY27 was a loss after a ₹71 cr insolvency settlement. No broker covers the stock, so the method is our own: **EV/EBITDA**, because debt and outside holders of DNEG sit between the business and the shareholder. The company has traded at a median ${n1(HEV.med)}x next-year EBITDA since April 2021 (the strike year left out); a widened set of media and IT-services peers sits ${Math.abs(Math.round(sectorDrEv))}% below its own medians, which gives **${hm.base}x Sep-28E EBITDA**. Less net debt, the settlement and outside holders, the value is **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock re-rated after the September 2025 share swap and trades at ${n1(evNow.x)}x. If that re-rating is taken as the new normal, the value is ₹${n0(w12.tp)}-${n0(w26.tp)}; with Brahma AI at the price of its signed funding round, ₹${n0(br.tp)}. **Each is still a SELL; what changes is the distance.** We forecast EPS of ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The operating business is good', p: `DNEG has won eight visual-effects Academy Awards, has contracted work of more than $${C.kpis.orderBookUsdMn} million and keeps three-quarters of its staff in India. EBITDA margin was ${n1(C.kpis.ebitdaMarginCo.FY26)}% in FY26 on the company's figures (30.5% on Screener's rounded ones, used in the table below) against 21-24% in earlier normal years; we forecast ${X.AS.segments[0].marginPct[1]}%.` },
    { h: 'Little of it reaches the shareholder', p: `Net debt including leases is ₹${n0(A.netDebt[b])} cr, ${n1(A.netDebt[b] / A.ebitda[b])} times a record EBITDA. Finance costs were ₹${n0(A.interest[b])} cr and depreciation ₹${n0(A.dep[b])} cr in FY26. Working capital has absorbed about ₹3,600 cr in six years. On our forecast net debt is still about ₹${n0(nd28)} cr in September 2028.` },
    { h: 'Much of the profit has not been collected', p: `Unbilled revenue was ₹${n0(BAL.FY26.unbilledCurrent + BAL.FY26.unbilledNonCurrent)} cr at March 2026. One customer "related to project Ramayana", a film the group itself is producing, owed ₹${n0(R.total)} cr, ${Math.round(R.total / BAL.FY26.equityOwners * 100)}% of shareholders' equity. The film's release falls after the date of this report.` },
    { h: 'The price needs everything to go right', p: `At ₹${n0(price)} the market pays ${n1(impliedX)}x Sep-28E EBITDA and ${Math.round(price / F.eps[1])} times FY28E EPS. A year ago DNEG's own minority holders swapped into the stock at ₹120. The Brahma AI round at $2 billion, if taken at face value, is worth about ₹${n0(BRAHMA * (1 - MINPCT) / sh)} a share; the deal also hands control of Brahma to its founder.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): margin against 27.9% a year earlier, and whether unbilled revenue and net debt have started to fall.',
    'Ramayana Part 1 (Diwali 2026): box office, and what the group collects against the ₹1,705 cr of balances.',
    'Shareholder vote on the Brahma AI deal and its completion; any further investors at the same price.',
    'Use of the approval to raise up to ₹3,000 cr of equity: price, size and whether debt is repaid.',
    'FY27 annual report: terms of the new three-year loan; contingent liabilities.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA: a collapse in the strike year, a record in FY26', unit: 'Operating EBITDA (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Profit for shareholders is a fraction of it', unit: 'Profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY20', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (after minorities); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'The margin peaked in Q4FY26', unit: 'Quarterly operating EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.grpEbitda / q.grpRev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company results; Screener.in' },
      { type: 'column', title: 'Net debt keeps rising', unit: 'Borrowings and leases less cash and investments (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue booked but not yet billed', unit: 'Unbilled revenue (₹ crore)', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Ramayana-related customer', values: [Math.round(R.unbilledPy), Math.round(R.unbilled)], fmt: 'num' }, { name: 'Other customers', values: [Math.round(BAL.FY25.unbilledCurrent + BAL.FY25.unbilledNonCurrent - R.unbilledPy), Math.round(BAL.FY26.unbilledCurrent + BAL.FY26.unbilledNonCurrent - R.unbilled)], fmt: 'num' }], labels: 'all', source: 'AR FY26 (PDF p334-337, p359)' },
      { type: 'column', title: 'The share count rose two and a half times in FY26', unit: 'Shares in issue (crore)', x: ['Mar-25', 'Mar-26', '30-Sep-26'], series: [{ name: 'Shares', values: [C.shares.fy25, C.shares.mar26, C.shares.asOf].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 (PDF p150-151); allotment filings of 25-Jun and 6-Aug-2026' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(HEV.med)}x, ${n1(evNow.x)}x now`, unit: 'EV (incl. outside holders of DNEG) ÷ next full-year EBITDA (x)', x: fwdEvChart.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ex strike year: ${n1(HEV.med)}x` }, { v: hm.base, text: `Our target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against other yardsticks', unit: `₹ per share; price ₹${n0(price)}`, x: ['GAM bull', 'GAM (base)', 'GAM bear', 'Share swap, Sep-2025', 'Re-rating window (since Oct-2025)', 'Brahma at round price'], series: [{ name: 'Value', values: [X.SC.bull.tp, V.tp, X.SC.bear.tp, 120, w12.tp, br.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; AR FY26' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.vfx, P3.brahma, P3.content, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// 3M India report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in 3MINDIA.ctx.js / ctx2.js. Forecast and
// valuation figures are live tokens ({{...}}).
const X = require('./3MINDIA.ctx');
const { C, F, V, A, n0, n1, pc, pc1, SA, SQ, QL, Q1, b, price, OWN, MULT, altTp, epsSep, sector5, rating, ratingFor, ST, medTp, fwdNow, trailCleanPe, fwd, mv, yr, cleanPat, cleanEps, epsCagr } = X;
const P2 = require('./3MINDIA.part2'), P3 = require('./3MINDIA.part3'), P4 = require('./3MINDIA.part4'), P5 = require('./3MINDIA.part5'), P6 = require('./3MINDIA.part6');
const peMult = MULT.base, rt = t => ratingFor((t / price - 1) * 100), dcfR = Math.round(mv('dcf').value / 10) * 10, Y = yr('FY26');

const cover = {
  headline: '3M India: excellent products, rented technology, and a margin at the mercy of the rupee',
  lead: `3M India (75% owned by 3M Company) sells abrasives, tapes, films, dressings and household brands such as Scotch-Brite. Sales have grown at double digits for five quarters and reached ₹${n0(A.sales[b])} cr in FY26. Before one-offs FY26 EPS was ₹${n0(cleanEps.FY26)}, not the reported ₹${n0(A.eps[b])}. But in Q1FY27 profit before one-offs **fell 4% on 19% more sales** as the rupee weakened. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x median forward P/E since Apr-2021, cut ${Math.abs(sector5).toFixed(0)}% because similar companies' P/Es have fallen that much) to Sep-28E EPS of ₹${n0(epsSep.base)} gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** this is a close call that depends on the peer group; against capital-goods companies the same method gives ₹${n0(altTp.six)} (${rt(altTp.six)}). The only broker target is ₹${n0(medTp)}, from March 2026. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A high-quality business', p: `Products cost little but matter a lot to the customer, so they are rarely replaced. Four businesses grew 10-18% in FY26. Return on capital was 50% with capex of about 1% of revenue, and there is no debt beyond leases.` },
    { h: 'The rupee is taking the profit', p: `${Math.round(C.relatedParty.purchases.FY26 / C.fy26.revenue * 100)}% of revenue is bought from 3M group companies, and the company says it does not hedge. EBITDA margin fell from ${n1(Q1.opmPrior)}% to ${n1(Q1.opm)}% in a year. Transportation & Electronics, the largest segment, saw its margin drop from ${n1(SQ.find(q => q.q === 'Q1FY26').teMargin)}% to ${n1(SQ.at(-1).teMargin)}%.` },
    { h: 'It owns neither the technology nor the health-care business', p: `3M Company licenses the technology for a low 3.25% royalty. Health Care (${Math.round(Y.hcPbit / Y.segPbit * 100)}% of segment profit) has belonged to Solventum since April 2024; 3M India sells it under an exclusive contract whose first term ends about March 2029.` },
    { h: 'The price leaves little room', p: `At ₹${n0(price)} the shares trade at ${n1(trailCleanPe)}x trailing earnings before one-offs and ${n1(fwdNow)}x FY28E, for ~${Math.round(epsCagr)}% EPS growth a year. Grindwell Norton, Pidilite, Honeywell Automation and Schaeffler have all de-rated; 3M India has done so much less.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹, as reported)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether price increases have caught up with the rupee.',
    'Transportation & Electronics margin: 13.5% in Q1FY27 against 18.8% in FY26.',
    'The rupee, crude oil and freight costs.',
    'Any BSE filing on the Solventum agreements, including Solventum\'s option to propose buying the business.',
    'The new Managing Director\'s plans for local manufacturing and capex.',
  ],
};

const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], cp = l => cleanPat[l] || A.pat[A.labels.indexOf(l)], f5 = fwd.filter(x => x[0] >= '2021-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: +11% a year FY22-26; we expect +${Math.round(F.salesGrowth[0])}%, then +11%`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Old tax bills hid the profit growth in FY25 and FY26', unit: 'Net profit (₹ crore)', x: L5, series: [{ name: 'Reported', values: L5.map(l => A.pat[A.labels.indexOf(l)]), fmt: 'num' }, { name: 'Before one-offs', values: L5.map(cp), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; GAM calculations' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin peaked at 20% and has fallen three quarters running', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 12, max: 22, source: 'Screener.in; results filings' },
      { type: 'line', title: 'The damage is in Transportation & Electronics', unit: 'Segment result (% of revenue)', x: QL, series: [['Transportation & Electronics', 'te'], ['Safety & Industrial', 'si'], ['Health Care', 'hc'], ['Consumer', 'co']].map(([name, k]) => ({ name, values: SQ.map(q => q[k + 'Margin']), fmt: 'pct' })), labels: 'last', min: 5, max: 25, source: 'Results filings (segment note)' },
    ] },
    { pair: [
      { type: 'column', title: 'Health Care profit nearly tripled under the Solventum contract', unit: 'Health Care segment result (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Segment result', values: SA.map(a => a.hcPbit), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26' },
      { type: 'column', title: 'Cash has been handed back: dividends paid since FY23', unit: '₹ crore', x: L5, series: [{ name: 'Dividends paid', values: L5.map(l => A.dividendsPaid[A.labels.indexOf(l)]), fmt: 'num' }, { name: 'Cash from operations', values: L5.map(l => A.cfo[A.labels.indexOf(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E on clean earnings: ${n1(OWN.med)}x median, ${n1(fwdNow)}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: f5.map(x => x[0]), series: [{ name: 'Forward P/E', values: f5.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our target against the only broker and other peer groups', unit: `₹ per share; price ₹${n0(price)}`, x: ['ICICI Securities (Mar-2026)', 'GAM (base)', 'With Carborundum', 'Capital-goods peers', 'Consumer-goods peers'], series: [{ name: 'Target', values: [medTp, V.tp, altTp.withCumi, altTp.six, altTp.fmcg], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'ICICI Securities (23-Mar-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.industrial, P3.transport, P3.health, P3.consumer, P2.parent, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

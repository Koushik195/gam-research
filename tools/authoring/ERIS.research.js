// Eris Lifesciences report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// DBF, international, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in ERIS.ctx.js / ERIS.val.js. Forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ERIS.val');
const { F, V, n0, n1, pc, SQ, QL, Q1, FY26, C, price, MULT, ownersEps, ownersSep, HB, k, SECTOR, rating, ST, YRS, derate, PEER_SET, shortName, shortDate, peFy28, peTtm, peTtmBase, byBase, sBase, CONS, ndCo, lev, ND_HIST, medTp, atOurs } = X;
const P2 = require('./ERIS.part2'), P3 = require('./ERIS.part3'), P4 = require('./ERIS.part4'), P5 = require('./ERIS.part5'), P5b = require('./ERIS.part5b'), P6 = require('./ERIS.part6');
const r10 = v => n0(Math.round(v / 10) * 10);

const cover = {
  headline: `Deleveraging, not deal-making, now drives the earnings: we expect EPS to shareholders to rise ${Math.round(X.epsCagr)}% a year to FY29E, and at ${n1(peFy28)}x FY28E the stock trades well below its own history`,
  lead: `Eris sells prescription brands to Indian specialists (89% of revenue; diabetes including insulin and generic semaglutide, cardiac, dermatology, vitamins, women's health) and injectables abroad through Swiss Parenterals (11%). It spent ~₹4,300 cr on acquisitions in FY23-26 (₹3,830 cr of it in FY23-25, mostly with debt), which kept EPS flat for four years while revenue doubled. That phase is over: no deals are planned for FY27, net debt fell from ~₹3,000 cr (3.9x EBITDA) to ₹2,255 cr (2.0x) and on our numbers falls below ₹400 cr by Mar-29. Q1FY27 revenue rose 13% to ₹${n0(Q1.revenue)} cr. The stock fell from ~₹1,425 after the results to ₹${n0(price)} on 30-Sep (we found no announcement explaining the fall). On the house rule (its own forward P/E median × the pharma re-rating) we value it at ${MULT.base}x Sep-28E EPS to shareholders (the model shows the same value as ${X.ENGINE.base}x its EPS before minorities): **{{dcf.tp|inr}}, ${rating}**. The street agrees on the EPS; it is the multiple that differs.`,
  arguments: [
    { h: 'A good franchise, bought at a price', p: `DBF (₹${n0(FY26.dbfRevenue)} cr in FY26) earns a 37% EBITDA margin. Insulin, bought from Biocon in Apr-2024, grew 26% in the year to Jun-2026 while its market segment shrank 1% (share 9% at acquisition → 16%), and Eris has ~21% of prescriptions for generic semaglutide since the Mar-2026 patent expiry. But the acquisitions cut ROCE from 25% (FY22) to 14% (Screener; company 15%), and oral anti-diabetics and cardiac (35% of sales) are growing below their markets.` },
    { h: 'Interest and amortisation now work the other way', p: `Finance cost was ₹${n0(FY26.financeCost)} cr in FY26 (17% of EBITDA). ₹1,250 cr of 8.73% NCDs fall due in Dec-2026 and Dec-2027, and we have interest falling to ₹{{F.interest.2|num}} cr by FY29E. Brand amortisation stays flat at ~₹228 cr (Q1FY27 run-rate). EPS before one-offs was ₹${n1(byBase[2026])} in FY26; we forecast ₹${n1(ownersEps[0])} / ${n1(ownersEps[1])} / ${n1(ownersEps[2])} to shareholders in FY27-29E (street FY28E ₹57-58).` },
    { h: 'Swiss Parenterals and working capital are the flags', p: 'Eris has paid ₹1,299 cr for 100% of Swiss Parenterals. 49% of it came from related parties: from Eris\'s promoters (₹237.5 cr cash) and from its founder (₹423 cr in Eris shares). It earned ₹110 cr EBITDA in FY26, its EU-GMP inspection failed in Apr-2026 and FY27 guidance was cut from +18-20% to flat. Receivables rose 48% in FY26 and cash from operations was 48% of EBITDA.' },
    { h: 'Valuation: in our view, priced as if the debt were still rising', p: `At ₹${n0(price)} Eris trades at ${n1(peTtmBase)}x trailing EPS before one-offs (${n1(peTtm)}x reported) and ${n1(peFy28)}x our FY28E, against a ${n1(HB.med)}x median one-year-forward P/E since Apr-2021. Its own trailing P/E is ${Math.abs(Math.round(derate.ERIS))}% below its five-year median while pharma peers trade ${SECTOR}% above theirs. The street (median target ₹${n0(medTp)}) uses 25-28x one year forward; on our EPS its methods give ₹${r10(atOurs.mosl)}-${r10(atOurs.bob)}, all still a BUY at the 30-Sep price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹; FY26 incl. one-offs, FY27-29E before minorities)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gross-margin recovery as the Bhopal insulin plant ramps up (commercial production from Aug-2026), semaglutide sales, and working capital (management targets ~60 receivable days).',
    'Dec-2026: first ₹625 cr NCD repayment; the target of net debt below 1.5x TTM EBITDA.',
    'Swiss Parenterals: EU re-inspection after remediation (sites audit-ready by Dec-2026); restart of EU shipments and the EU CDMO contract (₹120-140 cr deferred from FY27).',
    'Insulin analogs: Aspart launch in CY26; degludec and recombinant semaglutide filings.',
    'Capital allocation: whether the "no acquisitions in FY27 and early FY28" stance holds once leverage falls below 1x; further investment in the Levim joint venture (up to ₹100 cr).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const sortedPeers = [...PEER_SET].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue ₹${n0(Q1.revenue)} cr in Q1FY27, +13%; DBF +14%`, unit: 'Revenue (₹ crore), quarterly', x: QL, series: [{ name: 'DBF', values: SQ.map(q => q.dbf), fmt: 'num' }, { name: 'International', values: SQ.map(q => q.intl), fmt: 'num' }], labels: 'none', source: 'Company decks (Q2FY26-Q1FY27)' },
      { type: 'line', title: 'DBF margin 35-38%; International is lower and falling', unit: 'EBITDA margin by business (%), quarterly', x: QL.slice(2), series: [{ name: 'DBF', values: SQ.slice(2).map(q => Math.round(q.dbfEbitda / q.dbf * 1000) / 10), fmt: 'pct' }, { name: 'International', values: SQ.slice(2).map(q => Math.round(q.intlEbitda / q.intl * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 45, source: 'Company decks; Q2FY26 International EBITDA derived' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: ₹3,000 cr → ₹2,255 cr, and falling', unit: 'Net debt (₹ crore); FY27-29E = GAM', x: [...Object.keys(ND_HIST), ...YRS], series: [{ name: 'Net debt', values: [...Object.values(ND_HIST), ...ndCo.slice(1).map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'Mar-26', source: 'Company decks; GAM' },
      { type: 'column', title: 'EPS: flat for four years, now rising', unit: 'EPS to shareholders before one-offs (₹); FY27-29E = GAM', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(byBase[y] * 10) / 10), fmt: 'n1' }], labels: 'all', highlight: 'FY26', source: `Screener.in; AR FY26 note 35; GAM (consensus FY28E ₹${CONS.FY28E})` },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFy28)}x FY28E today vs a ${n1(HB.med)}x median`, unit: 'Price ÷ next full-year EPS before one-offs (x), every fifth week', x: sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; actual EPS to FY26, GAM FY27-28E' },
      { type: 'hbar', title: `Pharma re-rated (+${SECTOR}%); Eris de-rated (${pc(derate.ERIS)})`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Eris Lifesciences'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(derate.ERIS * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Eris Lifesciences', source: 'Screener.in P/E series, scaled to NSE closes (asof-peers.js)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', text: 'CMP' }], source: 'PL, BOBCAPS (30-Jul-2026); Motilal Oswal (29-Jul-2026, via secondary summary); GAM' },
      { type: 'hbar', title: 'FY28E EPS: GAM in line with the street', unit: 'FY28E EPS (₹)', x: ['GAM (to shareholders)', 'Consensus', 'PL', 'BOBCAPS'], series: [{ name: 'FY28E EPS', values: [Math.round(ownersEps[1] * 10) / 10, CONS.FY28E, X.plb.eps.FY28E, X.bob.eps.FY28E], fmt: 'n1' }], labels: 'all', highlight: 'GAM (to shareholders)', source: 'GAM; PL and BOBCAPS (30-Jul-2026); Bloomberg consensus as printed by BOBCAPS' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.dbf, P3.intl, P3.moat, p.financials, p.capital, P4.guidance, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5b.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

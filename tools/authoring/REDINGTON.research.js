// Redington report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// markets and business groups, Arena, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in REDINGTON.ctx.js; forecast and valuation figures are live tokens.
const X = require('./REDINGTON.ctx');
const { F, V, A, n0, n1, n2, pc1, price, mv, HB, HBRK, MULT, epsSep, rating, medTp, Q1, sa, sq, SA, MN, IC, SENSV, sepNow, REF, tpAt } = X;
const P2 = require('./REDINGTON.part2'), P3 = require('./REDINGTON.part3'), P4 = require('./REDINGTON.part4'), P5 = require('./REDINGTON.part5'), P6 = require('./REDINGTON.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);
const noMove = SENSV.find(s => /No sector move/.test(s.k)), ems = SENSV.find(s => /Electronics/.test(s.k)), ownMv = SENSV.find(s => /own five-year move/.test(s.k));
const tpExact = mv('pe').value;

const cover = {
  headline: `Redington: a well-run distributor in a boom, priced as if the boom were permanent. ${rating} on the house rule; even with no sector move its own history supports only ~₹${n0(noMove.v)}`,
  lead: `Redington moved ~₹1.2 lakh cr (FY26) of phones, PCs, servers, software and cloud subscriptions from ~450 brands to 73,000 resellers across India, the Middle East, Turkey and Africa, at a ~2% EBITDA margin and an ~18-22% return on capital. Q1FY27 was its best quarter ever: revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}%, attributable profit +${g(Q1.pat, Q1.patQ1FY26)}%, India +63%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E (below MNCL and ICICI Direct from FY28E, because much of FY27's growth is price rises for memory-starved PCs and phones). The street values Redington on one-year-forward P/E. The house rule (its own forward P/E median since Apr-2021, ${n1(HB.med)}x, times the ${Math.abs(REF.f5.pe)}% de-rating of the IT set brokers file it under) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep)} = {{dcf.tp|inr}} (unrounded ₹${n1(tpExact)}; {{dcf.upside|chg}}): we initiate with ${rating}**. We flag the sector move as a poor fit (it reflects fears for IT services); without it the stock is worth ~₹${n0(noMove.v)}, still a SELL; with the electronics set's move ~₹${n0(ems.v)}. The stock rose ~47% from mid-July to ₹${n0(price)} and trades at ${n1(sepNow)}x Sep-28E EPS. Street median ₹${n0(medTp)} (two Buys). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A good business at a cyclical high', p: `Revenue grew ${n1(X.CAGR5)}% a year over FY21-26 with ROCE of 16-28%. Q1FY27 had everything: premium iPhones (Apple ~31% of revenue), AI PCs at higher prices, ~₹1,000 cr of data-centre deals and cloud +52%. Management itself says PC units are flat, 2-3 months of stock sit in the channel and premium-phone demand may slow after one more quarter.` },
    { h: 'Thin margins, hungry for cash', p: `Gross margin ~5%, EBITDA ~2%. Every extra rupee of sales needs ~9 paise of working capital, so free cash flow after interest was −₹${n0(-X.CF.FY26.fcf)} cr in FY26 and −₹${n0(-X.CF.Q1FY27.fcf)} cr in Q1FY27. Credit losses (₹${n0(X.FY26.receivableProvisions)} cr provided in FY26) and supplier rebates (the auditor's key audit matter) decide the profit line.` },
    { h: 'Arena is still a drag', p: `The Turkish subsidiary (49.4% owned, consolidated) lost ₹${n0(-X.AR.lossFY26)} cr in FY26 on its own accounts (including the impairment) and ₹${-X.AR.q1Loss} cr in Q1FY27; management expects losses to continue this year and says 'options are limited'. Outside holders absorb 50.6% of it, which flatters attributable profit (Q1: ₹${Q1.pat} cr attributable vs ₹${Q1.patReported} cr reported).` },
    { h: 'Valuation: the market has already paid for the boom', p: `At ₹${n0(price)} the stock trades at ${n1(sepNow)}x Sep-28E EPS vs a ${n1(HB.med)}x median since Apr-2021 (${n1(HBRK.med)}x since Apr-2024). Our base ${MULT.base}x includes the IT set's −31% move; every settled sector set gives SELL. Only Redington's own re-rating (${pc1(X.OWN.move)} vs its five-year median, ~₹${n0(ownMv.v)}) or the brokers' 12-16x (MNCL ₹${n0(MN.tp)}, ICICI Direct ₹${n0(IC.tp)}) support today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'n2'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether PC and phone prices keep lifting revenue, and how much stock the channel holds.',
    'Memory and component prices: a turn would cut ESG revenue and could leave inventory losses.',
    'Data-centre deal flow in India (management: a funnel "many multiples" of Q1\'s ~₹1,000 cr) and SSG growth towards ~US$5 bn in about three years.',
    'Arena: a restructuring, sale or further impairment; Middle East demand after the West Asia crisis.',
    'Working capital and receivable provisions in H1FY27; any rise in factoring.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QS = X.SQ.filter(q => q.sisaRev);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~16% a year since FY21; we see +22% in FY27E, then ~13%', unit: 'Revenue (₹ crore)', x: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ...F.years], series: [{ name: 'Revenue', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.sales[A.labels.indexOf(y)])), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'India (SISA) is the engine: +63% in Q1FY27', unit: 'SISA revenue (₹ crore, company basis)', x: QS.map(q => q.q), series: [{ name: 'SISA revenue', values: QS.map(q => q.sisaRev), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q2FY26 derived from FY26)' },
    ] },
    { pair: [
      { type: 'column', title: 'Business groups: SSG (software, cloud) grew fastest in FY26', unit: 'Revenue (₹ crore)', x: ['ESG', 'TSG', 'SSG', 'MSG'], series: [{ name: 'FY25', values: ['esg', 'tsg', 'ssg', 'msg'].map(k => sa('FY25')[k]), fmt: 'num' }, { name: 'FY26', values: ['esg', 'tsg', 'ssg', 'msg'].map(k => sa('FY26')[k]), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation, slide 27' },
      { type: 'line', title: 'EBITDA margin ~2%: no room for error', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'n2' }], labels: 'all', min: 1, max: 3.5, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before exceptional items: we see ₹{{F.eps.2|n1}} by FY29E', unit: 'EPS (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [A.eps[7], A.eps[8], A.eps[9], X.ADJ[2025], X.ADJ[2026], ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26 note 35; GAM estimates' },
      { type: 'column', title: 'Free cash flow after interest: negative while revenue grows', unit: '₹ crore (company definition)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Free cash flow', values: [X.CF.FY25.fcf, X.CF.FY26.fcf, X.CF.Q1FY27.fcf], fmt: 'num' }], labels: 'all', source: 'Company presentations (FCF = operating cash flow − capex − finance cost)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now vs ${n1(HB.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: HB.med, text: `Median ${n1(HB.med)}x`, color: '#6b7280' }], source: 'Screener.in prices; EPS before exceptional items FY22-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['ICICI Direct', 'MNCL', 'No sector move', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [IC.tp, MN.tp, noMove.v, Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MNCL (31-Jul-2026); ICICI Direct (Sep-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.markets, P3.arena, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

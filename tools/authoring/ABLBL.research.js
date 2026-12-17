// Aditya Birla Lifestyle Brands report, part B: cover, the story in charts, and the merger of part2-6 (business, demerger
// history, industry, tailwind test, segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in ABLBL.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ABLBL.ctx');
const { F, V, SQ, n0, n1, pc1, price, mv, EVS, PES, secEv, evMULT, MULT, ALT, tpEv, rating, medTp, Q1, sa, C, D, mo, hs, em, ebSep, ndSep } = X;
const P2 = require('./ABLBL.part2'), P3 = require('./ABLBL.part3'), P4 = require('./ABLBL.part4'), P5 = require('./ABLBL.part5'), P6 = require('./ABLBL.part6');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10;
const S1 = Q1.segments;

const cover = {
  headline: `One of India's largest menswear brand houses, demerged from ABFRL in 2025 and down ~44% in a year as its multiple fell twice as far as its peers': the house rule says BUY at {{dcf.tp|inr}}`,
  lead: `Aditya Birla Lifestyle Brands (ABLBL) owns Louis Philippe, Van Heusen, Allen Solly and Peter England, and runs Reebok, Van Heusen Innerwear and American Eagle in India, through ${n0(C.business.stores.Jun26)} brand stores, department stores, multi-brand shops and online. It was demerged from Aditya Birla Fashion and Retail (effective 1-May-2025) and listed on 23-Jun-2025. FY26 revenue was ₹${n0(sa('FY26').revenue)} cr (+7%), standalone EBITDA ₹${n0(sa('FY26').ebitda)} cr after Ind AS 116, but net profit only ₹${n0(sa('FY26').pat)} cr: leases, depreciation and interest absorb most of the EBITDA. Q1FY27 revenue grew ${g(Q1.consolidated.revenue, Q1.consolidated.revenueLY)}% (third double-digit quarter) and Emerging Business margins widened. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E (standalone). The street values ABLBL on EV/EBITDA; the house rule (own one-year-forward EV/EBITDA median since 1-Oct-2025, ${n1(EVS.med)}x with leases as debt, cut by the retail peers' ${pc1(secEv)} same-window move) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(ndSep)} cr of net debt incl. leases = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** P/E agrees (₹${n0(mv('pe').value)}); the DCF does not (₹${n0(mv('dcf').value)}), because cash after leases is thin. Street median ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Four big brands, slow but steady', p: `Lifestyle Brands (the four power brands) earned a ${C.fy26.segments.lifestyle.marginPct}% EBITDA margin on ₹${n0(C.fy26.segments.lifestyle.revenue)} cr in FY26 (company basis), with retail like-for-like growth of 8%; Q1FY27 +${g(S1.lifestyle.revenue, S1.lifestyle.revenueLY)}% at ${S1.lifestyle.marginPct}%. But this is formal and smart-casual menswear: on the company's own chart revenue grew ~${n1((Math.pow(D.industry.revenueHistory.FY24 / D.industry.revenueHistory.FY20, 1 / 4) - 1) * 100)}% a year over FY20-24.` },
    { h: 'Emerging Business is the margin lever', p: `Reebok, innerwear and American Eagle: ₹${n0(C.fy26.segments.emerging.revenue)} cr of revenue at a ${C.fy26.segments.emerging.marginPct}% margin in FY26 (0.2% in FY25, before Forever 21 closed), ${S1.emerging.marginPct}% in Q1FY27 on +${g(S1.emerging.revenue, S1.emerging.revenueLY)}% growth. Every point of margin here is ~₹13 cr of EBITDA; brokers expect high single digits by FY28-29.` },
    { h: 'Leases make the profit and cash thin', p: `Store leases (₹${n0(C.balanceMar26.leaseTotal)} cr of liabilities, ~₹${n0(C.leasesFY26.leasePayments)} cr of payments a year) sit below EBITDA. After capex, lease payments and interest, free cash was ~₹${n0(X.fcfAfterLeases('FY26'))} cr in FY26. We count leases as debt and new leases as capex, so our EV/EBITDA, net debt and DCF all carry them.` },
    { h: 'Valuation: the stock de-rated far more than its peers', p: `At ₹${n0(price)} ABLBL trades at ${n1(X.evSepNow)}x Sep-28E EV/EBITDA and ${n1(X.peSepNow)}x Sep-28E EPS, against ${n1(EVS.med)}x and ${n1(PES.med)}x medians over the last 12 months; its own multiple fell ${pc1(X.ownEv)} vs its median while peers fell ${pc1(secEv)}. The rule reads that gap as upside (the BATAINDIA / HAVELLS pattern, flagged). Using ABLBL's own de-rating instead gives ${ALT.evOwn}x (₹${n0(tpEv(ALT.evOwn))}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the festive shift of 10-15 days of wholesale billing from Q1 into Q2, and whether 3-4% cost inflation dents gross margin.',
    'Net store additions of 150-200 in FY27 (14 net in Q1): openings were guided to pick up in H2.',
    'Emerging Business margin: 4.3% in Q1FY27; innerwear breakeven and Reebok scale-up are the levers.',
    'Working-capital release (inventory built in FY26) and bank-debt reduction toward management\'s debt-free ambition.',
    'The ₹272 cr GST demand inherited from ABFRL (writ petition in the Karnataka High Court): management sees the outflow as remote.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QS = SQ.filter(q => q.revenue), QSeg = SQ.filter(q => q.lbRevenue);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹7,830 cr (FY25), ₹8,373 cr (FY26); we see ~10% growth a year', unit: 'Revenue (₹ crore, standalone)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Revenue', values: [sa('FY25').revenue, sa('FY26').revenue, ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'Segments FY26: Lifestyle Brands 85% of revenue, almost all of the EBITDA', unit: '₹ crore (consolidated, company EBITDA)', x: ['Lifestyle Brands', 'Emerging Business'], series: [{ name: 'Revenue', values: [C.fy26.segments.lifestyle.revenue, C.fy26.segments.emerging.revenue], fmt: 'num' }, { name: 'EBITDA', values: [C.fy26.segments.lifestyle.ebitda, C.fy26.segments.emerging.ebitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation, slide 13' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: growth back to double digits since Q3FY26', unit: 'Revenue (₹ crore, standalone)', x: QS.map(q => q.q), series: [{ name: 'Revenue', values: QS.map(q => q.revenue), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone quarterly results)' },
      { type: 'line', title: 'Segment margins: Lifestyle ~18-20%, Emerging from 0% to 4%', unit: 'EBITDA margin (%, company basis)', x: QSeg.map(q => q.q), series: [{ name: 'Lifestyle Brands', values: QSeg.map(q => Math.round(q.lbEbitda / q.lbRevenue * 1000) / 10), fmt: 'pct' }, { name: 'Emerging Business', values: QSeg.map(q => Math.round(q.ebEbitda / q.ebRevenue * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (Q2-Q3FY26 not shown)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹0.57 (FY25), ₹1.10 (FY26) after one-offs; ₹2.3-2.7 forecast', unit: 'EPS (₹, standalone)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [sa('FY25').eps, sa('FY26').eps, ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; Screener.in; GAM estimates' },
      { type: 'column', title: 'Cash after leases: thin in both audited years', unit: '₹ crore (FY26)', x: ['Operating cash', 'Capex', 'Lease payments', 'Interest', 'Free cash'], series: [{ name: 'FY26', values: [X.CF.FY26.cfo, -X.CF.FY26.capex, -X.leaseCash('FY26'), -X.CF.FY26.interestPaid, X.fcfAfterLeases('FY26')].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 standalone cash-flow statement' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (leases as debt): ${n1(X.evNow)}x now vs ${n1(EVS.med)}x median since Oct-2025`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEvAll.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEvAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; net debt incl. leases at the last year-end; GAM EBITDA FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['MOSL (3-Aug-26)', 'Emkay (10-May-26)', 'HSIE (4-Aug-26)', 'Own de-rating row', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [mo.tp, em.tp, hs.tp, tpEv(ALT.evOwn), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as dated; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

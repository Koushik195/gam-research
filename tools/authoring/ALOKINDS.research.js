// Alok Industries report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, divisions, the Reliance relationship, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in ALOKINDS.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./ALOKINDS.ctx');
const { F, V, A, QS, Q1, n0, n1, n2, rs, price, mcap, mv, OWN, MULT, PEERMULT, sectorMv, rating, salesSep, ebSep, SP, evRows, evNow, claims, THIRD, PROMO, need, D0, SG, pc1, PRE, FLOOR, RULE } = X;
const P2 = require('./ALOKINDS.part2'), P3 = require('./ALOKINDS.part3'), P4 = require('./ALOKINDS.part4'), P5 = require('./ALOKINDS.part5'), P6 = require('./ALOKINDS.part6');
const ps = name => SP.find(p => p.name.startsWith(name))?.perShare || 0;
const A25 = SG.annual.find(r => r.fy === 'FY25'), A26 = SG.annual.find(r => r.fy === 'FY26');
const DIV = [['apparel', 'Apparel fabric'], ['polyester', 'Polyester (job work)'], ['home', 'Home textiles'], ['spinning', 'Cotton spinning'], ['mileta', 'Mileta'], ['packaging', 'Packaging']];

const cover = {
  headline: `₹${n0(mcap)} cr of market value behind ₹${n0(D0.totalNonCurrent + D0.totalCurrent + D0.prefDividendUnpaid + D0.interestAccruedDue)} cr of claims. On the peers' multiple nothing is left for the shares; ${rating}, with a token ₹${FLOOR} target`,
  lead: `Alok Industries is an integrated textile maker (cotton yarn, fabric, home textiles, and polyester yarn made as job work for Reliance) that Reliance Industries (40.01%) and JM Financial ARC (34.99% at Jun-2026) took out of insolvency in 2020. FY26 revenue was ₹${n0(A.sales[A.sales.length - 1])} cr, EBITDA ₹${n0(A.ebitda[A.ebitda.length - 1])} cr and the net loss ₹744 cr; net worth is −₹21,528 cr. Ahead of the shares stand ₹${n0(D0.totalNonCurrent + D0.totalCurrent + D0.prefDividendUnpaid + D0.interestAccruedDue)} cr of claims, ₹${n0(PROMO)} cr of them owed to the two controlling shareholders. Q1FY27 was better (margin 5.8%), but in late August JM Financial ARC began selling shares in the market and the price fell 39% in six weeks to ₹${n2(price)}. No broker covers the stock, and P/E and P/B cannot be used. We value the business at the ${PEERMULT}x EBITDA the market pays for profitable textile companies: Sep-28E EBITDA of ₹${n0(ebSep)} cr gives ~₹${n0(need.fundEv)} cr, less than the ₹${n0(THIRD)} cr owed to banks and outside lenders alone, before ₹${n0(PROMO)} cr owed to Reliance and JM Financial ARC. After all ₹${n0(claims)} cr of claims at Sep-27E (with two more years of losses funded by borrowing) the equity is worth ${rs(PRE.base)} a share. A share cannot be worth less than zero to its holder, so our target is a **token floor of ₹${FLOOR} a share (face value) for the option value of the shares, not a fundamental value: {{dcf.tp|inr1}} ({{dcf.upside|chg}}), ${rating}.** Even if Reliance and JM Financial ARC waived everything owed to them, revenue grew faster and the margin reached its best since the rescue (7.7%), the value would still be ${rs(PRE.bull)}. Our house rule on the stock's own EV/Sales history would give ₹${n1(RULE.tp)} (${RULE.rating}); we show it as a flagged sensitivity because ${Math.round(evNow.debtShare * 100)}% of that enterprise value is debt held at book by the controlling shareholders. Bull {{scen.bull.tp|inr1}}; bear {{scen.bear.tp|inr1}}.`,
  arguments: [
    { h: 'The shares sit behind ₹27,000 cr of claims', p: `Assigned debt ₹${n0(D0.assignedTotal)} cr (interest-free only until 14-Sep-2028; terms after that "shall be mutually agreed"), Reliance's preference shares ₹${n0(D0.ncrps + D0.ocps)} cr with ₹${n0(D0.prefDividendUnpaid)} cr of unpaid 9% dividend, bank loans ₹${n0(D0.bankTermLoans)} cr guaranteed by Reliance, and ₹${n0(D0.triumphantLoan + D0.triumphantDebentures + D0.triumphantCurrent)} cr of other loans. EBITDA was ₹28 cr in FY26.` },
    { h: 'Reliance is owner, lender, guarantor, supplier and biggest customer', p: `Sales to Reliance and its group were ₹${n0(A26.relianceSales)} cr in FY26 (30.6% of revenue), mostly a polyester conversion fee at a price the two sides negotiate. Reliance's guarantee keeps the bank loans at CARE AA+. That support protects lenders. Nothing in the filings says it will be used to repair the equity.` },
    { h: 'Operations: one better quarter after a very poor year', p: `Q1FY27 revenue ₹${n0(Q1.sales)} cr (+6.5%) and EBITDA ₹${Q1.ebitda} cr (5.8% margin) against ₹0-4 cr in each of the three quarters before. The US tariff on Indian textiles fell from 50% to 18% in Feb-2026. We forecast margins of ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} in FY27-29E, and still a loss of ₹610-650 cr a year.` },
    { h: 'Valuation: below zero on peers\' multiples; the ₹1 target is a floor', p: `At the peers\' ${PEERMULT}x EV/EBITDA the equity is ${rs(PRE.base)} a share; the DCF gives ${rs(mv('dcf').value)}. To justify ₹${n2(price)} the business would need EBITDA of ₹${n0(need.ebitdaAllClaims)} cr against our ₹${n0(ebSep)} cr. The ₹${FLOOR} target is a token option value on a restructuring by Reliance, not a fundamental value. The house rule (own EV/Sales ${RULE.mult}x) would give ₹${n1(RULE.tp)}: it only records that the market value of the shares used to be higher, and is shown as a flagged sensitivity.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['Capex (₹ cr)', 'capex', 'num']],
  flags: [
    { k: 'Accounting (assigned debt at cost; auditor\'s emphasis of matter)', v: 'AMBER' },
    { k: 'Governance (promoter is lender and customer; no CEO; no calls)', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Balance sheet (negative net worth)', v: 'RED' },
    { k: 'Valuation (below zero on peer multiples; target is a ₹1 floor)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the 5.8% margin of Q1 holds.',
    'Further sales by JM Financial ARC, which held 31.92% after selling about 15.25 cr shares between 27-Aug and 3-Sep-2026.',
    'Completion of the Mileta sale (agreed 16-Dec-2025 for EUR 558,825; pending at 30-Sep-2026).',
    'Any statement on the terms of the ₹17,384 cr assigned debt after 14-Sep-2028, or on converting, redeeming or waiving Reliance\'s claims.',
    'CARE\'s next rating review (last 9-Jan-2026): a fall in Reliance\'s holding or support is its stated negative trigger.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹860-1,000 cr a quarter for two years; ₹${n0(Q1.sales)} cr in Q1FY27`, unit: 'Revenue (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Revenue', values: QS.map(q => q.sales), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: `EBITDA: ₹${Q1.ebitda} cr in Q1FY27 after a year near zero`, unit: 'EBITDA (₹ crore, before other income)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Division sales: fabric up 19%, home textiles down 12% in FY26', unit: 'Sales (₹ crore; standalone divisions + Mileta)', x: DIV.map(d => d[1]), series: [{ name: 'FY25', values: DIV.map(d => Math.round(A25[d[0]])), fmt: 'num' }, { name: 'FY26', values: DIV.map(d => Math.round(A26[d[0]])), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A Tables 5 and 11' },
      { type: 'hbar', title: `Claims ahead of the shares: ₹${n0(D0.totalNonCurrent + D0.totalCurrent + D0.prefDividendUnpaid + D0.interestAccruedDue)} cr; market value ₹${n0(mcap)} cr`, unit: '₹ crore (claims at 31-Mar-2026; market value at 30-Sep-2026)', x: ['Assigned debt (JM ARC, Reliance)', 'Reliance preference shares + unpaid dividend', 'Bank loans', 'Other loans and JM demand loan', 'Market value of the shares'], series: [{ name: '₹ cr', values: [D0.assignedTotal, D0.ncrps + D0.ocps + D0.prefDividendUnpaid, D0.bankTermLoans + D0.workingCapital, D0.triumphantLoan + D0.triumphantDebentures + D0.triumphantCurrent + D0.jmDemandLoan + D0.interestAccruedDue, mcap].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'Market value of the shares', source: 'AR FY26 notes 16, 18, 43; NSE close 30-Sep-2026' },
    ] },
    { pair: [
      { type: 'line', title: 'Share price: ₹20-30 in 2021-24, ₹7 now', unit: 'Share price (₹, weekly)', x: evRows.map(r => r.d), series: [{ name: 'Price', values: evRows.map(r => r.p), fmt: 'n2', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in; NSE close 30-Sep-2026' },
      { type: 'line', title: `Forward EV/Sales: median ${n2(OWN.med)}x since Apr-2021; ${n2(evNow.m)}x now`, unit: 'EV (incl. all claims at book) ÷ next year\'s revenue (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/Sales', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n2(OWN.med)}x` }, { v: MULT.base, text: `House rule (sensitivity): ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; AR FY26; GAM estimates for FY27-28E revenue. Revenue is on a job-work basis from FY25.' },
    ] },
    { pair: [
      { type: 'hbar', title: `From the business to the ₹${n1(V.tp)} floor (₹ per share)`, unit: '₹ per share (496.5 cr shares)', x: [`EBITDA × ${PEERMULT}x`, 'Net debt (Sep-27E)', 'Unpaid preference dividend', `Floor top-up to ₹${FLOOR}`], series: [{ name: '₹/share', values: ['Textiles', 'Less: net debt', 'Less: preference', 'Floor'].map(nm => Math.round(ps(nm) * 100) / 100), fmt: 'n2', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: 'Every method but the house rule leaves the shares below zero', unit: '₹ per share (base case)', x: [`Peers' ${PEERMULT}x EV/EBITDA, before the floor`, 'DCF', `Target (floor ₹${FLOOR})`, `House rule EV/Sales ${RULE.mult}x (sensitivity)`, 'Share price'], series: [{ name: 'Value', values: [PRE.base, mv('dcf').value, V.tp, RULE.value, price].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', highlight: `Target (floor ₹${FLOOR})`, source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.divisions, P3.reliance, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

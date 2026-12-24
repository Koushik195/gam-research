// Paytm report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in PAYTM.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
const X = require('./PAYTM.ctx');
const { F, V, SA, SQ, n0, n1, price, mvM, PEW, secPe, peMULT, PALT, tpPe, epsSep, rating, medTp, Q1, FY26, BS, sa, sq, ISSUE, latest } = X;
const P2 = require('./PAYTM.part2'), P3 = require('./PAYTM.part3'), P4 = require('./PAYTM.part4'), P5 = require('./PAYTM.part5'), P6 = require('./PAYTM.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);
const fromIpo = (price / ISSUE - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

const cover = {
  headline: 'Paytm: the turnaround is real and UPI may finally pay, but at ₹1,678 the market already prices the good news. SELL on the house rule',
  lead: `Paytm runs India's largest merchant-payments network (1.57 crore paying Soundbox and card-machine merchants) and uses it to distribute loans for banks and NBFCs. Two years after the RBI shut its associate Payments Bank, FY26 was its first full year of profit: revenue ₹${n0(FY26.revenue)} cr (+${g(FY26.revenue, FY26.revenueFY25)}%), EBITDA ₹${n0(FY26.ebitda)} cr, net profit ₹${n0(FY26.pat)} cr; Q1FY27 revenue grew ${g(Q1.revenue, Q1.revenueQ1FY26)}% and EBITDA reached ₹${Q1.ebitda} cr. On 15-Sep-2026 NPCI announced a 0.4% fee on merchant UPI payments above ₹2,000, and the stock rose to ₹1,850. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, including ₹550-700 cr a year of UPI MDR revenue from FY28E. The brokers who disclose a method mostly use P/E. Paytm's own forward P/E since 1-Apr-2026 (the turnaround rule: FY26 was its first profit year; ${PEW.n} weekly closes) has a median of ${n1(PEW.med)}x, and the platform peers trade ${Math.abs(secPe).toFixed(1)}% below their medians: **${peMULT.base}x Sep-28E EPS of ₹${n1(epsSep)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, against a street median of ₹${n0(medTp)} (${latest.length} brokers, ₹1,300-2,400, all above us). We flag a regime break: since the MDR news the stock has traded at ~${n1(X.PEM.med)}x, which would give ~₹${n0(tpPe(PALT.mdr))}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real turnaround, built on loans and devices', p: `Distribution of financial services grew 52% in FY26 to ₹${n0(FY26.finserv)} cr and 45% in Q1FY27; payment services +33% in Q1 on merchant GMV +31%. Indirect costs fell from 56% to 47% of revenue in a year, so EBITDA rose from ₹72 cr to ₹${Q1.ebitda} cr (Q1FY26 to Q1FY27).` },
    { h: 'UPI MDR: real upside, unsettled economics', p: 'NPCI\'s 0.4% fee on merchant UPI payments above ₹2,000 starts on 15-Oct-2026; the split between banks, apps and acquirers was still to be set. Brokers put Paytm\'s FY28E gain at ₹470-1,120 cr of revenue; we take ₹550 cr (FY28E) at ~85% EBITDA conversion.' },
    { h: 'Our numbers sit below the street\'s', p: `EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, reaching the 15-20% management target in FY28E. Our FY28E net profit (₹{{F.pat.1|num}} cr) is below the ~₹2,380 cr consensus implied by Macquarie's note, mainly because we take less MDR.` },
    { h: 'Valuation: the rule says the price has run ahead', p: `At ₹${n0(price)} the stock trades at ${n1(X.peSepNow)}x our Sep-28E EPS (${n1(X.peFy28Now)}x FY28E). Its median since Apr-2026 is ${n1(PEW.med)}x; the peers de-rated ~${Math.abs(Math.round(secPe))}%. Our EV/EBITDA cross-check gives ₹${n0(mvM('ev').value)} and the DCF ₹${n0(mvM('dcf').value)}; Macquarie's 45x on our EPS would give ~₹${n0(tpPe(45))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): FY27 revenue growth above 22% as guided, EBITDA margin above Q1\'s 8.3%.',
    'UPI MDR from 15-Oct-2026: the sharing formula between banks, apps and acquirers, and how much reaches Paytm\'s P&L.',
    'Loan distribution: partner lenders\' appetite for merchant and Postpaid loans; any RBI change on default-loss guarantees or digital lending.',
    'Wallet licence for Paytm Payments Services (applied), and the liquidation of the former Payments Bank (ordered 8-Jul-2026).',
    'Use of the ₹13,529 cr cash balance: acquisitions, MTF, or a buyback/dividend.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY24', 'FY25', 'FY26'];
const QS = SQ.filter(q => q.payments != null);
const shortD = d => `${+d.slice(8, 10)}-${MON[+d.slice(5, 7) - 1]}`;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: back above FY24 in FY27E after the Payments Bank shock; ~23% a year FY26-29E`, unit: 'Revenue (₹ crore)', x: ['FY22', 'FY23', ...FYS, ...F.years], series: [{ name: 'Revenue', values: [...['FY22', 'FY23', ...FYS].map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: from −₹${n0(-sa('FY23').pat)} cr (FY23) to ₹${n0(sa('FY26').pat)} cr (FY26) and ₹{{F.pat.2|num}} cr (FY29E)`, unit: 'Net profit (₹ crore)', x: ['FY22', 'FY23', ...FYS, ...F.years], series: [{ name: 'Net profit', values: [...['FY22', 'FY23', ...FYS].map(y => sa(y).pat), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue mix: financial services ${Math.round(FY26.finserv / FY26.revenue * 100)}% of FY26 revenue, up from ${Math.round(sa('FY24').finserv / sa('FY24').revenue * 100)}% in FY24`, unit: '₹ crore', x: FYS, series: [{ name: 'Payment services', values: FYS.map(y => sa(y).payments), fmt: 'num' }, { name: 'Financial services', values: FYS.map(y => sa(y).finserv), fmt: 'num' }, { name: 'Marketing', values: FYS.map(y => sa(y).marketing), fmt: 'num' }], labels: 'all', source: 'AR FY26; Q4FY26 earnings release p.13' },
      { type: 'line', title: `EBITDA margin by quarter: ${sq('Q1FY26').marginPct}% (Q1FY26) to ${sq('Q1FY27').marginPct}% (Q1FY27)`, unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', source: 'Screener.in consolidated quarterly results (match the company releases)' },
    ] },
    { pair: [
      { type: 'column', title: `Quarterly revenue lines: financial services +${g(Q1.finserv, Q1.finservQ1FY26)}% y/y in Q1FY27, payments +${g(Q1.payments, Q1.paymentsQ1FY26)}%`, unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Payment services', values: QS.map(q => q.payments), fmt: 'num' }, { name: 'Financial services', values: QS.map(q => q.finserv), fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings release p.12; Q4FY26 release p.13' },
      { type: 'column', title: 'EPS: our forecasts', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(v => Math.round(v * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 on 64.00 cr shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since 1-Apr-2026; ${n1(X.PEM.med)}x after the MDR news`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdPe.filter(x => x[0] >= X.WIN).map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.filter(x => x[0] >= X.WIN).map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: peMULT.base, text: `Our multiple: ${peMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; FY28E EPS GAM' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => `${s.broker} (${shortD(s.date)})`), 'EV/EBITDA', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [...latest.map(s => s.tp), Math.round(mvM('ev').value), Math.round(mvM('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker targets as reported (latest view per broker on 30-Sep-2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

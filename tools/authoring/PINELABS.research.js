// Pine Labs report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in PINELABS.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
const X = require('./PINELABS.ctx');
const { F, V, SA, SQ, n0, n1, price, mvM, EVW, secEv, evMULT, ALT, tpEv, ebitdaSep, adjSep, rating, medTp, Q1, FY26, BS, sa, sq, ISSUE, latest } = X;
const P2 = require('./PINELABS.part2'), P3 = require('./PINELABS.part3'), P4 = require('./PINELABS.part4'), P5 = require('./PINELABS.part5'), P6 = require('./PINELABS.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);
const fromIpo = (price / ISSUE - 1) * 100;

const cover = {
  headline: 'Pine Labs: a real payments franchise that has just turned profitable, priced by the house rule a little below today\'s price. SELL, by a narrow margin',
  lead: `Pine Labs rents card machines and smart terminals to India's larger merchants, earns a cut of every payment and EMI sale that runs through them, and issues gift and prepaid cards for brands through Qwikcilver. It listed on 14-Nov-2025 at ₹${ISSUE} and trades at ₹${n0(price)} (${n0(fromIpo)}%). FY26 was its first full year of profit: revenue ₹${n0(FY26.revenue)} cr (+${g(FY26.revenue, FY26.revenueFY25)}%), adjusted EBITDA ₹${n0(FY26.adjEbitda)} cr, net profit ₹${n0(FY26.pat)} cr. Q1FY27 grew revenue ${g(Q1.revenue, Q1.revenueQ1FY26)}% but adjusted EBITDA only ${g(Q1.adjEbitda, sq('Q1FY26').adjEbitda)}%, as low-margin card distribution grew fastest. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. The street values the stock on forward EV/EBITDA. Our own forward EV/EBITDA since 14-May-2026 (six months after listing; ${EVW.n} daily closes) has a median of ${n1(EVW.med)}x, and the platform peers trade ${Math.abs(secEv).toFixed(1)}% below their medians over the same window: **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr plus net cash = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, against a street median of ₹${n0(medTp)} (${latest.length} brokers, ₹145-250). The call is close: the target is ${n1(-V.upside)}% below the price, and the stock would be a HOLD below ~₹${n0(X.sellAbove)}. Most sensitivity rows give HOLD (₹${n0(tpEv(ALT.withPaytm))}-${n0(tpEv(ALT.listed))}), as does the company's own working-capital guide (₹${n0(P5.tpOwc)}); none gives a BUY. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Two strong niches', p: `Pine Labs runs about 90-95% of in-store credit-card EMI and 70-75% of closed-loop gift-card issuance in India (Jefferies, Dec-2025). Its terminals sit in large retailers, brands' showrooms and, from FY27, oil-marketing companies' fuel stations (90,000-1 lakh terminals). Platform GTV was ₹${(sa('FY26').gtv / 100).toFixed(2)} lakh cr in FY26.` },
    { h: 'Growth is real, margins are the question', p: `Revenue guidance is 21-23.5% for FY27 (Q1 +${g(Q1.revenue, Q1.revenueQ1FY26)}%). But contribution margin fell from ${Q1.cmPctQ1FY26}% to ${Q1.cmPct}% in a year and adjusted EBITDA margin from ${Q1.adjMarginQ1FY26}% to ${Q1.adjMargin}%. We assume adjusted EBITDA margins of 21% / 24% / 26% for FY27-29E (reported, after the ESOP charge: {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}), below the street's 27-30% for FY28E.` },
    { h: 'UPI: a cost of doing business, and now a small new fee', p: 'UPI is 70%+ of Pine Labs\' offline POS transactions and mostly carries no merchant fee. NPCI\'s 0.4% fee on merchant UPI payments above ₹2,000, announced on 15-Sep-2026, could add ₹155-160 cr of revenue by FY28E on brokers\' numbers; we take ~₹100 cr because the split with banks and apps is not settled.' },
    { h: 'Valuation: the rule says a little less than today', p: `At ₹${n0(price)} the stock trades at ${n1(X.evSepNow)}x our Sep-28E reported EBITDA (${n1(X.adjEvSepNow)}x adjusted). Its own median since May-2026 is ${n1(EVW.med)}x; the peers have de-rated ~${Math.abs(Math.round(secEv))}%. That window was also the stock's weakest stretch (block sales after the lock-in ended), so we flag it: with the IPO months included the rule gives ~₹${n0(tpEv(ALT.listed))}. Our DCF gives ₹${n0(mvM('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether contribution margin recovers towards 73-74% as management expects, and the oil-marketing-company terminal revenue.',
    'UPI MDR from 15-Oct-2026: how much of the 0.4% fee reaches merchant acquirers once NPCI and RBI settle the split.',
    'Delivery of the 21-23.5% FY27 revenue guidance and of an adjusted EBITDA margin at or above FY26\'s 20.6%.',
    'Further block sales by pre-IPO investors (Peak XV held 16.8% at Mar-26) and the end of later lock-ins.',
    'Regulation: RBI rules on prepaid instruments and gift cards, the ₹214 cr GST demand on gift-card costs (stayed by the Karnataka High Court).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY23', 'FY24', 'FY25', 'FY26'];
const r1 = v => Math.round(v * 10) / 10;
const QS = SQ.filter(q => q.adjEbitda != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ${n1(Math.pow(sa('FY26').revenue / sa('FY23').revenue, 1 / 3) * 100 - 100)}% a year FY23-26; ~20% a year in our forecasts`, unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: `Net profit: from −₹${n0(-sa('FY24').pat)} cr (FY24) to ₹${n0(sa('FY26').pat)} cr (FY26)`, unit: 'Net profit (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Net profit', values: [...FYS.map(y => sa(y).pat), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Segments by quarter: IAP +${Q1.iapGrowth}% y/y in Q1FY27, DITP +${Q1.ditpGrowth}%`, unit: 'Segment revenue (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'DITP', values: QS.map(q => q.ditp), fmt: 'num' }, { name: 'IAP', values: QS.map(q => q.iap), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.20' },
      { type: 'line', title: `Contribution margin down from ${QS[0].cm && n1(QS[0].cm / QS[0].revenue * 100)}% to ${n1(Q1.cmPct)}%; adjusted EBITDA margin ${Q1.adjMargin}%`, unit: '% of revenue', x: QS.map(q => q.q), series: [{ name: 'Contribution margin', values: QS.map(q => r1(q.cm / q.revenue * 100)), fmt: 'pct' }, { name: 'Adjusted EBITDA margin', values: QS.map(q => r1(q.adjEbitda / q.revenue * 100)), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor presentation pp.10-11, 20' },
    ] },
    { pair: [
      { type: 'column', title: `Adjusted vs reported EBITDA: the ESOP charge is the gap`, unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Adjusted EBITDA (company)', values: QS.map(q => q.adjEbitda), fmt: 'num' }, { name: 'Reported EBITDA (Screener)', values: QS.map(q => q.ebitda), fmt: 'num' }, { name: 'ESOP charge', values: QS.map(q => q.esop), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation pp.20-23; Screener.in' },
      { type: 'column', title: 'EPS: our forecasts', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(v => Math.round(v * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 on 115.39 cr shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(EVW.med)}x median since 14-May-2026; ${n1(X.evFy28Now)}x FY28E today`, unit: 'EV ÷ next full-year reported EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily closes; EBITDA FY27E-28E GAM (after ESOP charge); EV net of own treasury' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => `${s.broker} (${s.date.slice(8, 10)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7) - 1]})`), 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [...latest.map(s => s.tp), Math.round(mvM('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker targets as reported (latest view per broker on 30-Sep-2026; JPMorgan ₹190 single-source, ₹145 otherwise); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

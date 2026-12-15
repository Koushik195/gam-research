// NSDL (544467) report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in 544467.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./544467.ctx');
const { AS, C, F, V, n0, n1, pc, Q1, FY26, price, mv, pem, HPE, peNow, peSep, rating, ST, sectorPe, drPe, CM, medAll, fwdPeChart, shortDate, YRS, SQ, SA, multForBuy, epsCagr, VAR, VAR2, VAR3, buyBelow, epsSep28, segRev, segEb } = X;
const P2 = require('./544467.part2'), P3 = require('./544467.part3'), P4 = require('./544467.part4'), P4b = require('./544467.part4b'), P5 = require('./544467.part5'), P6 = require('./544467.part6');
const noMove = VAR.at(-1), icici = VAR2.find(v => /ICICI/.test(v.name)), mosl = VAR2.find(v => /MOSL/.test(v.name)), lock = VAR[2], noBank = VAR3[1], fee = VAR3[2];
const P = C.profile;

const cover = {
  headline: 'India\'s biggest securities vault, priced about right',
  lead: `NSDL holds ${P.custodyShare}% of the value of India's dematerialised securities (₹${P.custodyValueLakhCr} lakh crore) and earns a toll on it. The depository is an excellent business (segment EBITDA margin ~54%, no debt) but it is growing slower than its rival CDSL in new investors, its costs jumped in FY26-27, and half of group revenue is a payments bank that earns almost nothing. The street values it on **consolidated P/E on FY28E (35-40x)** and nobody says Buy. NSDL listed in August 2025, so we have **12 months of its own multiple** (median ${n1(HPE.med)}x forward EPS since Oct-2025), and market-infrastructure stocks are ${Math.abs(Math.round(sectorPe))}% below their medians of the same period. The house rule gives **${pem.base}x Sep-28E EPS of ₹${epsSep28.toFixed(2)} and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}} from the BSE close of ₹${price}): we initiate with ${rating}.** The EV/EBITDA cross-check gives ₹${n0(mv('ev').value)}; the DCF only ₹${n0(mv('dcf').value)}. With no sector cut, or at ICICI Securities' 35x, the answer is BUY (₹${noMove.tp}, ₹${icici.tp}); without the bank's profit or after a 10% custody-fee cut it is ₹${noBank.tp}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A near-monopoly on value', p: `${P.custodyShare}% of custody value, ${P.unlistedShareEquity}% of unlisted equity issuers, ${P.listedDebtShare}% of listed debt; custody fees (+${Q1.standalone.custodyGrowth}% in Q1FY27) are ${Q1.standalone.recurringShare}% of depository revenue and grow with issuers and market value, not trading.` },
    { h: 'Second in accounts, gaining a little', p: `${P.dematAccountsMn} mn accounts, ~20% of the industry; share of net new accounts ${P.netAddShareQ1}% in Q1FY27 (${P.netAddShareQ1FY26}% a year earlier) as fintech brokers move in (${P.fintechShareOfAdds}% of additions, from ~2%).` },
    { h: 'Costs first, operating leverage later', p: `Standalone operating margin ${Q1.standalone.opMarginQ1FY26}% → ${Q1.standalone.opMargin}% (Q1FY26 to Q1FY27) on 98 net hires and a technology refresh; management calls FY26-27 the peak. On the segment basis (EBITDA before other income), we model the depository at ${AS.segments.find(x => x.key === 'dp').marginPct[0]}% in FY27E rising to ${AS.segments.find(x => x.key === 'dp').marginPct[2]}% (FY26: ${SA[2].dpMargin}%). EPS +{{F.epsGrowth.0|pct}} in FY27E, then ~15% a year.` },
    { h: 'The bank: revenue, not value', p: `NSDL Payments Bank was ${Math.round(segRev('bs')[0] / F.sales[0] * 100)}% of FY27E revenue and ~${Math.round(X.bankEps / F.eps[1] * 100)}% of EPS on our numbers; at our multiple it is worth ~₹${n0(X.bankValue)} a share. A BUY needs ~${n1(multForBuy)}x Sep-28E or a price below ~₹${n0(buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the seasonally strong e-voting/e-AGM quarter, and the first test of whether bank revenue falls back to the Q4FY26 level and cost growth slows.',
    'IPO and new-account activity in H2CY26: management expects a busier issuance calendar.',
    'SEBI decisions on market-infrastructure fees (depository charges, KYC fees).',
    'Any further stake sale by NSE or IDBI Bank (15% each).',
    'Payments bank: transaction income replacing one-off joining fees; insurance repository moved into a new NDML subsidiary.',
  ],
};

const DQ = SQ.filter(q => q.custody);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue: half is the payments bank', unit: 'Segment revenue (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Depository', values: [...SA.map(a => a.dpRev), ...segRev('dp')].map(Math.round), fmt: 'num' }, { name: 'NDML', values: [...SA.map(a => a.dmRev), ...segRev('dm')].map(Math.round), fmt: 'num' }, { name: 'Payments bank', values: [...SA.map(a => a.bsRev), ...segRev('bs')].map(Math.round), fmt: 'num' }], minLabel: 80, source: 'AR FY25, AR FY26 segment notes; GAM estimates' },
      { type: 'stacked', title: '…but profit is almost all depository', unit: 'Segment EBITDA (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Depository', values: [...SA.map(a => a.dpEbitda), ...segEb('dp')].map(Math.round), fmt: 'num' }, { name: 'NDML', values: [...SA.map(a => a.dmEbitda), ...segEb('dm')].map(Math.round), fmt: 'num' }, { name: 'Payments bank', values: [...SA.map(a => a.bsEbitda), ...segEb('bs')].map(Math.round), fmt: 'num' }], minLabel: 20, source: 'AR FY25, AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Custody fees: the annuity, +30% a year', unit: 'Annual custody fee, standalone (₹ crore a quarter)', x: DQ.map(q => q.q), series: [{ name: 'Custody', values: DQ.map(q => q.custody), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
      { type: 'line', title: 'Depository margin squeezed by the cost build-up', unit: 'Standalone revenue less operating costs, % of revenue', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Margin', values: SQ.filter(q => q.dpEbitda).map(q => Math.round(q.dpEbitda / q.dpRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 40, max: 60, source: 'Quarterly decks (operating profit + depreciation)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Oct-2025, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), since listing', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, BSE close 30-Sep-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Market-infrastructure peers de-rated over the same 12 months', unit: `Trailing P/E on ${X.ASOF_TXT} vs median since 1-Oct-2025 (%)`, x: ['544467', ...CM].map(X.shortName), series: [{ name: 'Move', values: ['544467', ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'NSDL', source: 'Screener.in; GAM Research (NSDL itself not used)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Apr-Aug 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Bank earns nothing', 'Custody fee −10%', 'Post-lock-in window', 'GAM base', 'ICICI Sec. 35x', 'No sector cut', 'MOSL 40x'], series: [{ name: 'Target', values: [X.SC.bear.tp, noBank.tp, fee.tp, lock.tp, V.tp, icici.tp, noMove.tp, mosl.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.depository, P3.subsidiaries, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// BSOFT report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and mid-cap peers,
// verticals, clients and deals, AI, people, margins, moat, guidance record, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in BSOFT.ctx.js. Forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BSOFT.ctx');
const { V, n0, n1, SQ, Q1, FY26, FY24, price, eps, mv, epsSep28, peMult, HB, HBRK, HPRE, F5, OWN, rating, medTp, usd, usdGrowth, EPS26ADJ, chartLong, nSell, nHold, nBuy, ST, withTp, stAvg, SENSV, streetMult, cashPerSh, cashPct, exCashPe, PG } = X;
const P2 = require('./BSOFT.part2'), P3 = require('./BSOFT.part3'), P4 = require('./BSOFT.part4');
const gap28 = (eps[1] / stAvg('FY28E') - 1) * 100, pxSep28 = price / epsSep28, brk = SENSV[3];

const cover = {
  headline: `A shrinking IT firm with a third of its value in cash, priced below the sector's de-rating: ${rating} at ${peMult}x Sep-28E earnings, but only just, and with a regime-break flag`,
  lead: `Birlasoft is a CKA Birla group IT-services firm (US$${FY26.usdRevM} m revenue in FY26, ~11,000 people) selling application, data, ERP and infrastructure work to manufacturers (${X.qq('Q1FY27').mfgPct}% of Q1FY27 revenue), banks, payments firms and insurers (${X.qq('Q1FY27').bfsiPct}%), life-sciences companies (${X.qq('Q1FY27').lssPct}%) and energy and utility companies (${X.qq('Q1FY27').euPct}%), 83% of it in the Americas. Revenue peaked at US$${FY24.usdRevM} m in FY24 and fell 6.5% in constant currency in FY26; Q1FY27 was US$${Q1.usdRevM} m (+${Q1.ccQoqPct}% QoQ and −${n1(Math.abs(Q1.ccYoyPct))}% YoY in constant currency). Margins, however, recovered from 13.0% (FY25) to ${Q1.ebitdaPct}% as low-margin work was dropped. We model US$ revenue ${usdGrowth.map(g => (g >= 0 ? '+' : '−') + n1(Math.abs(g))).join('% / ')}% in FY27-29E, EBITDA margin {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}} and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the street's average for FY28E. The street values it on **P/E** (10.6-14x FY28E-FY29E; ${nBuy} Add, ${nHold} Hold, ${nSell} Sell). The house rule takes its own median one-year-forward P/E since Apr-2021, **${n1(HB.med)}x** (EPS before the Invacare provision and the FY26 one-offs), and cuts it by the IT sector's ${Math.abs(F5.pe).toFixed(1)}% de-rating: **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}**. **Flag:** forward P/E fell from ${n1(HPRE.med)}x to ${n1(HBRK.med)}x after revenue started shrinking; that post-break window gives ${brk.m}x (₹${n0(brk.v)}), a ${X.ratingFor(brk.up)}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is the problem, and it is not fixed yet', p: `Revenue fell from US$163.9 m a quarter (Q4FY24) to US$${Q1.usdRevM} m (Q1FY27). Manufacturing (the largest vertical) and ERP shrank, a MedTech client stumbled in Q4FY26, and management cut ~2% of revenue it judged unprofitable. In May-2026 it said leaders hired earlier "have not delivered" and the firm was at "the bottom of the pit". Bookings have improved (US$579 m of deals in Q3FY26-Q1FY27) but AI price give-backs mean bookings convert to less revenue. Most mid-cap peers grew 8-36% in rupees in FY26; Birlasoft fell ${n1(Math.abs(PG.BSOFT.fy26))}%.` },
    { h: 'Margins and cash are the strength', p: `EBITDA margin was ${Q1.ebitdaPct}% in Q1FY27 even after the Q4 one-offs fell away, and operating cash flow ran at 108% of EBITDA. Management guides "15%-plus" through the Jul-2026 wage hike. Cash and investments of ₹${n0(Q1.cashCr)} cr (US$${Q1.cashUsdM} m) are ₹${n0(cashPerSh)} a share, ${Math.round(cashPct)}% of the price; strip them out and the stock trades at ~${n1(exCashPe)}x FY28E operating earnings.` },
    { h: 'Concentration has risen as the tail was cut', p: `Active clients fell from 296 (Q4FY22) to ${Q1.activeClients}; the top five now give ${X.qq('Q1FY27').top5Pct}% of revenue (29.9% in FY22). That makes revenue stickier with the top accounts but more exposed to any one of them, as the Invacare bankruptcy (FY23, ₹151 cr written off) showed.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${n1(pxSep28)}x`, p: `At ₹${n0(price)} the stock is ${n1(pxSep28)}x our Sep-28E EPS. Its trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median while the nine IT peers are ${Math.abs(F5.pe).toFixed(1)}% below theirs; the rule credits back the part of the de-rating that is Birlasoft-specific. That is the bet, and it is a thin one: on the last six months' multiples or the post-break window the answer is a HOLD. The street's median target is ₹${n0(medTp)} at a median ${streetMult}x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due late October 2026): the wage-hike quarter. Does the margin hold near 15% and does revenue keep growing sequentially (+0.3% CC in Q1)?',
    'Capital allocation: the Board said it is "seized" of the ₹2,879 cr cash pile; a buyback or special dividend would lift EPS and the payout.',
    'Conversion of the Q3FY26-Q1FY27 bookings (US$579 m TCV) into revenue as the 30-40% larger sales team ramps up.',
    'Manufacturing and E&U: management expects E&U to turn from Q3FY27; it calls Manufacturing\'s weakness partly "structural", and that vertical is the biggest swing factor.',
    'AI pricing: whether productivity give-backs on renewals ease over the 3-4 quarters management expects.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const vk = ['mfg', 'bfsi', 'eu', 'lss'], vl = vk.map(k => X.SN[k]), q3 = ['Q1FY25', 'Q1FY26', 'Q1FY27'].map(X.qq);
const long = chartLong.filter(x => x[0] >= '2019-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: US$159-163 m in H1FY25, US$${Q1.usdRevM} m now`, unit: 'Revenue per quarter (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.usdRevM), fmt: 'n1' }], labels: 'all', source: 'Company investor updates' },
      { type: 'line', title: `EBITDA margin: 12.0% (Q3FY25) to 18.5% (Q4FY26, incl. one-offs), ${Q1.ebitdaPct}% now`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaPct), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'Company investor updates' },
    ] },
    { pair: [
      { type: 'column', title: 'Manufacturing and LSS shrank most; BFSI held up', unit: 'Quarterly revenue (US$ m)', x: vl, series: q3.map(q => ({ name: q.q, values: vk.map(k => q[k + 'UsdM']), fmt: 'n1' })), labels: 'none', source: 'Company investor updates (share x US$ revenue)' },
      { type: 'line', title: `Fewer clients, more concentration: top-5 at ${X.qq('Q1FY27').top5Pct}% of revenue`, unit: 'Top-5 share of LTM revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Top 5', values: SQ.map(q => q.top5Pct), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Company investor updates' },
    ] },
    { pair: [
      { type: 'column', title: 'Deal wins: US$200 m+ in Q3-Q4FY26, US$169 m in Q1FY27', unit: 'Total contract value signed (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'Total', values: SQ.map(q => q.tcvUsdM), fmt: 'num' }, { name: 'New deals', values: SQ.map(q => q.tcvNewUsdM), fmt: 'num' }], labels: 'none', source: 'Company investor updates' },
      { type: 'column', title: 'US$ revenue: back above FY26 only in FY28E', unit: 'Revenue (US$ m)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'USD revenue', values: [X.FY22.usdRevM, X.FY23.usdRevM, FY24.usdRevM, X.FY25.usdRevM, FY26.usdRevM, ...usd.map(u => Math.round(u.tot))], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since FY20: ~${Math.round(Math.max(...long.map(x => x[1])))}x at the FY24 peak, ${n1(long.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x; before one-offs)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week); actual EPS before one-offs, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Jul-Aug 2026); * research-report listing, note not read; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.ai, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

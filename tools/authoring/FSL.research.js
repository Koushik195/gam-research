// FSL report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and tailwinds,
// verticals, AI, people, moat, guidance record, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in FSL.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that
// follow assumptions.json. As of 30-Sep-2026.
const X = require('./FSL.ctx');
const { V, A, n0, n1, pc1, SQ, Q1, FY26, FY25, PR, GD, price, eps, epsSep28, peMult, HB, F5, FHC, OWN, rating, medTp, chartLong, withTp, stEps, streetMult, buyBelow, sellAbove, EPS26ADJ, PRE, BUILD, FX, cr, SENSV } = X;
const P2 = require('./FSL.part2'), P3 = require('./FSL.part3'), P4 = require('./FSL.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28;
const SQU = SQ.filter(q => q.usdM != null), ex26 = -cr(FY26.exceptionalMn), exQ1 = -cr(Q1.exceptionalMn), SHC = SENSV.find(s => /Healthcare/.test(s.k));

const cover = {
  headline: `Firstsource is growing ~12% in constant currency and widening its margin, but one-off charges keep arriving; at ${peMult}x Sep-28E earnings the house rule puts its value at about today's price: ${rating}`,
  lead: `Firstsource Solutions runs collections, mortgage, health-insurance, hospital-billing and customer-service processes for US and UK companies (US$${n0(FY26.usdRevM)}m of revenue in FY26, ${n0(PR.headcountJun26)} people). Under CEO Ritesh Idnani it grew ${FY25.ccGrowthPct}% and ${FY26.ccGrowthPct}% in constant currency in FY25-26 and lifted its EBIT margin from ${FY25.ebitPct}% to ${Q1.ebitPct}% (Q1FY27). The blemishes: ₹${n0(ex26 + exQ1)} cr of exceptional charges in five quarters, a healthcare vertical that shrank ${pc1(Q1.healthcareCcQoqPct)} QoQ in Q1FY27 after a large programme was cancelled, and a business sold by the hour that AI could compress. At ₹${price} the stock trades at ${n1(pxSep28)}x our Sep-28E EPS. The house rule (own median ${n1(HB.med)}x less the IT sector's ${pc1(F5.pe)} de-rating) gives ${peMult}x and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}, about ₹${n0(sellAbove - price)} from the SELL line. The street's median target is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'Growth: broad, but healthcare stumbled in Q1FY27', p: `US$ revenue rose from US$${SQU[0].usdM}m (Q4FY25) to US$${Q1.usdRevM}m (Q1FY27), with constant-currency growth of ${pc1(Q1.ccYoyPct)} YoY in Q1. Banking and collections (+${Q1.bfsCcYoyPct}% CC) are carrying it; healthcare grew ${pc1(Q1.healthcareCcYoyPct)} YoY but fell QoQ as Medicare Advantage clients cut scope and a large BPaaS programme is wound down (management: ${Q1.bpaasWindDownImpactPct}). Guidance of ${GD.fy27CcGrowthPct.join('-')}% was held. We model US$${n0(BUILD[0].usd)}m for FY27E (${pc1(BUILD[0].usdGrowth)}) and 10% a year after.` },
    { h: 'Margins: on plan; earnings quality: amber', p: `EBIT margin went ${FY25.ebitPct}% → ${FY26.ebitPct}% → ${Q1.ebitPct}%, in line with the 50-75 bp a year the CEO promised; guidance is ${GD.fy27EbitPct.join('-')}% for FY27 and 14-15% in two to three years. But exceptional items cost ₹${n0(ex26)} cr in FY26 (mostly the Labour Codes) and ₹${n0(exQ1)} cr in Q1FY27, two of them from healthcare service failures (a terminated programme and an indemnity for a customer's regulatory penalty). Governance: AMBER.` },
    { h: 'Our EPS is above the street, mostly on the rupee', p: `We forecast EPS of ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} for FY27-29E (FY26 ₹${n1(EPS26ADJ)} before exceptional items). Our FY28E is ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the median of the three notes we read; the main difference is our rupee path (₹${FX.q2q4Fy27} → ₹${FX.fy29} per US$), as our US$ revenue is close to ICICI Direct's. A 1% stronger rupee costs about 1.4% of EPS (our approximation).` },
    { h: `Valuation: the rule gives ${peMult}x; the street pays ${streetMult}x`, p: `Firstsource's forward P/E has a ${n1(HB.med)}x median since Apr-2021 (${n1(PRE.med)}x before); the nine IT peers trade ${Math.abs(F5.pe).toFixed(1)}% below their own five-year medians, so the rule gives ${n1(HB.med)}x × ${(1 + F5.pe / 100).toFixed(3)} = ${peMult}x on Sep-28E EPS of ₹${n1(epsSep28)}. The stock itself has moved only ${pc1(OWN.move)} and its healthcare/BPM peers ${pc1(FHC.pe)}: on that discount it would be a BUY at ₹${n0(SHC.v)}. The rating is not firm: a BUY below ~₹${n0(buyBelow)}, a SELL above ~₹${n0(sellAbove)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): healthcare QoQ growth after the BPaaS wind-down, and whether the quarter is free of exceptional charges.',
    'Ramp-up of the four large deals signed in Q1FY27, and US$ revenue against our ~2.5% a quarter.',
    'Recovery of the Q1FY27 charges through insurance and the client, as management says it is pursuing.',
    'Net debt and working capital: Q1FY27 operating cash flow was ₹98 cr after a ₹348 cr working-capital build.',
    'The rupee against the US dollar and sterling, and any acquisition (management targets 2-2.5 points of growth a year from them).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const long = chartLong.filter(x => x[0] >= '2016-04-01');
const ey = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ei = ey.map(y => A.labels.indexOf(y));
const epsRep = ei.map(i => A.eps[i]), epsAdj = epsRep.map((v, j) => (ey[j] === 'FY26' ? Math.round(EPS26ADJ * 100) / 100 : v));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `US$ revenue: US$${SQU[0].usdM}m (Q4FY25) to US$${Q1.usdRevM}m (Q1FY27); US$${n0(BUILD[0].usd)}m in FY27E on our numbers`, unit: 'Revenue per quarter (US$ m)', x: SQU.map(q => q.q), series: [{ name: 'Revenue', values: SQU.map(q => q.usdM), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: `EBIT margin (company): ${SQU[0].ebitPct}% to ${Q1.ebitPct}% in five quarters`, unit: 'EBIT margin (%)', x: SQU.map(q => q.q), series: [{ name: 'EBIT margin', values: SQU.map(q => q.ebitPct), fmt: 'pct' }], labels: 'all', min: 10, max: 14, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Revenue by vertical: banking and collections lead; healthcare flat in Q1FY27', unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'BFS', values: SQ.map(q => q.bfsCr), fmt: 'num' }, { name: 'Healthcare', values: SQ.map(q => q.hcCr), fmt: 'num' }, { name: 'CMT', values: SQ.map(q => q.cmtCr), fmt: 'num' }, { name: 'Diverse', values: SQ.map(q => q.divCr), fmt: 'num' }], labels: 'none', source: 'Company presentations (vertical shares); Screener.in (revenue); GAM arithmetic' },
      { type: 'column', title: `Exceptional charges: ₹${n0(ex26)} cr in FY26, ₹${n0(exQ1)} cr in Q1FY27`, unit: 'Pre-tax exceptional items (₹ crore; charges positive)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Exceptional charges (net)', values: [Math.round(-cr(FY25.exceptionalMn)), Math.round(ex26), Math.round(exQ1)], fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 results. FY25 was a small net gain.' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(epsRep[0])} (FY22) to ₹${n1(epsRep[4])} (FY26); ₹${n1(eps[2])} in FY29E on our numbers`, unit: 'EPS (₹)', x: [...ey, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [...epsRep, ...eps], fmt: 'n1' }, { name: 'Before exceptional items', values: [...epsAdj, ...eps], fmt: 'n1' }], labels: 'all', source: 'Screener.in; company normalised profit (FY26); GAM estimates FY27-29E' },
      { type: 'column', title: 'Net debt (company basis, excl. leases): ₹1,320 cr (Mar-25) to ₹1,715 cr (Jun-26)', unit: '₹ crore', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [1320, Math.round(cr(Q1.netDebtMar26Mn)), Math.round(cr(Q1.netDebtMn))], fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since FY17: ${n1(PRE.med)}x median before Apr-2021, ${n1(HB.med)}x since; ${n1(long.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; company EPS (FY26 before exceptional items); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (May-Sep 2026); * not verified against the note' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.verticals, P2.ai, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

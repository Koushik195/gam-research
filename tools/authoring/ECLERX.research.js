// ECLERX report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and AI, moat, latest
// quarter and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in ECLERX.ctx.js / ECLERX.mult.js. Forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./ECLERX.ctx');
const { F, A, MX, SG, C, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, Q1, Y26, BM26, BUILD, fwdNow, EPSX, mv, UNDER, PR, b, altMin, altMax } = X;
const P2 = require('./ECLERX.part2'), P2b = require('./ECLERX.part2b'), P3 = require('./ECLERX.part3'), P3b = require('./ECLERX.part3b'), P4 = require('./ECLERX.part4');
const SQ = SG.quarterly, VQ = PR.verticalsQ1Fy27, uv = UNDER.v;
const oi26 = Y26.otherIncomeCr * (1 - Y26.taxCr / Y26.pbtCr) / F.shares;

const cover = {
  headline: `A steady grower priced above its brokers: our rule gives {{dcf.tp|inr}}, the multiple we would underwrite ~₹${n0(Math.round(uv / 10) * 10)}; ${rating} on both`,
  lead: `eClerx runs data, operations and content processes for banks, telecom and media companies and retailers, mostly from India (FY26 revenue ₹${n0(Y26.operatingRevenueCr)} cr, US$${Y26.usdRevenueM} m, +${Y26.usdGrowthPct}%; ~${n0(PR.employees.jun26)} people; no debt and ₹${n0(BM26.treasuryOurBasis)} cr of treasury). Q1FY27 grew ${n1(Q1.usdQoQPct)}% QoQ in US$, the 13th rise in a row, but the margin fell to ${Q1.opgEbitdaPct}% and BFSI was flat again; all three dated brokers moved to Hold or Reduce (median target ₹${n0(medTp)}). At ₹${n2(price)} the stock is ${n1(fwdNow)}x our FY28E EPS. Our rule (own forward P/E since Apr-2021, ${n1(MX.HB.med)}x, × the IT sector's five-year de-rating) gives ${peMult}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}). We flag that eClerx never had the IT sector's 2021-22 premium, so the factor overstates its de-rating; alternative readings run ₹${n0(altMin)}-${n0(altMax)}, and the ~${UNDER.m}x we would underwrite gives ₹${n0(uv)}, still a SELL.`,
  arguments: [
    { h: 'The business: steady, diversified, cash-generative', p: `BFSI ${VQ.BFSI}%, communications and media ${VQ.CMT}%, hi-tech ${VQ.HiTechMD}%, retail ${VQ.FashionLuxuryRetail}%, emerging accounts ${VQ.Emerging}%; top ten clients ${PR.concentrationQ1Fy27.top10}%. US$ revenue grew from US$${SQ[0].usdM} m to US$${SQ.at(-1).usdM} m a quarter in two years, and free cash flow was ₹${n0(Y26.fcfCompanyCr)} cr in FY26, returned by buyback.` },
    { h: 'AI: the work is exactly what the tools are aimed at', p: 'Reconciliation, reference data, catalogue tagging and content production are structured and repetitive, and most revenue is billed by effort. Management\'s answer is domain depth and "AI-led operations"; so far new deals (ACV +25% TTM) have outrun any deflation, and revenue per employee is still rising; the risk shows first in renewal pricing, not yet in the numbers.' },
    { h: `Earnings: +${n0(X.epsCagrFwd)}% a year to FY29E, helped by the rupee`, p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E, close to Emkay. The realised rate rises from ₹${n2(Y26.realisedInrPerUsd)} (FY26) to ~₹${n2(BUILD[0].fx)} (FY27E) and ~₹${n2(BUILD[1].fx)} (FY28E) as old hedges run off, worth several points of rupee growth. Treasury income is ${n0(EPSX[1].share)}% of FY28E EPS.` },
    { h: 'Valuation: the rule borrows a de-rating eClerx did not have', p: `The nine IT peers trade ${Math.abs(MX.REF.f5.pe).toFixed(1)}% below their five-year median P/E; eClerx trades ${n1(Math.abs(MX.OWN.move))}% above its own. Applying the sector's fall gives ${peMult}x; the BPM set gives ${MX.SENS[1].m}x, the brokers use 16-17.6x. We would underwrite ~${UNDER.m}x (₹${n0(uv)}). The DCF (₹${n0(mv('dcf').value)}) is the only reading well above the price, and it assumes no AI deflation for 15 years.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management expects sequential growth despite European holidays; we assume +2.0% QoQ in US$.',
    'BFSI: management expects recovery from the second half of FY27 after two flat quarters.',
    'Margin: where FY27 lands in the 24-28% band (incl. forex) after wage hikes and the new centres in Cairo, Lima and Manila.',
    `Capital return: another buyback from ₹${n0(BM26.treasuryOurBasis)} cr of treasury (₹300 cr tender in FY26).`,
    'The rupee: hedges cover about 40% of Q2-Q4 FY27 revenue at ₹90-92; spot ~₹95.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsU = ['FY24', 'FY25', 'FY26', ...BUILD.map(r => r.y)], usdA = [...SG.annual.filter(r => r.usdM).map(r => r.usdM), ...BUILD.map(r => +r.usd.toFixed(1))];
const yrsE = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], epsE = [...A.eps.slice(A.labels.indexOf('FY21')), ...F.eps];
const qx = SQ.map(q => q.q);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly US$ revenue: US$${SQ[0].usdM} m to US$${SQ.at(-1).usdM} m, up every quarter`, unit: 'Revenue (US$ m)', x: qx, series: [{ name: 'US$ revenue', values: SQ.map(q => q.usdM), fmt: 'n1' }], labels: 'all', source: 'eClerx Investor Day (2-Sep-2026) and quarterly presentations' },
      { type: 'line', title: `Operating EBITDA margin: ${SQ.at(-2).opgEbitdaPct}% in Q4FY26, ${SQ.at(-1).opgEbitdaPct}% in Q1FY27 after wage hikes`, unit: 'EBITDA margin before forex gains (%)', x: qx, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opgEbitdaPct), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'eClerx presentations. The company\'s own 24-28% band includes forex gains.' },
    ] },
    { pair: [
      { type: 'column', title: `Dollar revenue: US$${n0(usdA[0])} m (FY24) to US$${n0(usdA.at(-1))} m (FY29E)`, unit: 'US$ m', x: yrsU, series: [{ name: 'US$ revenue', values: usdA, fmt: 'num' }], labels: 'all', source: 'eClerx (FY24-26); GAM estimates (FY27-29E). The company aspires to US$1 bn, with no date.' },
      { type: 'line', title: `BFSI share of revenue: ${SQ[1].bfsiPct}% (Q2FY25) to ${SQ.at(-1).bfsiPct}%`, unit: '% of revenue', x: qx, series: [{ name: 'BFSI', values: SQ.map(q => q.bfsiPct), fmt: 'pct' }, { name: 'Emerging accounts', values: SQ.map(q => q.emPct), fmt: 'pct' }], labels: 'last', source: 'eClerx Investor Day and quarterly presentations' },
    ] },
    { pair: [
      { type: 'column', title: `Treasury income is about ${n0(EPSX[1].share)}% of EPS`, unit: '₹ per share', x: ['FY26', ...EPSX.map(e => e.y)], series: [{ name: 'EPS from the business', values: [+(A.eps[b] - oi26).toFixed(2), ...EPSX.map(e => +e.ex.toFixed(2))], fmt: 'n2' }, { name: 'EPS from other income (after tax)', values: [+oi26.toFixed(2), ...EPSX.map(e => +e.oi.toFixed(2))], fmt: 'n2' }], labels: 'all', source: 'AR FY26; GAM. FY26 other income includes ₹32 cr of forex gains; forecasts are treasury income only.' },
      { type: 'column', title: `EPS: ₹${n2(epsE[0])} (FY21) to ₹${n2(F.eps[2])} (FY29E)`, unit: '₹ per share (restated for the 2026 bonus)', x: yrsE, series: [{ name: 'EPS', values: epsE, fmt: 'n2' }], labels: 'all', source: 'Screener.in (FY21-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; rule ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Rule ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS (actuals, then GAM FY27E and FY28E)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), `Street median (${ST.length})`, `GAM: ~${UNDER.m}x we would underwrite`, 'GAM (rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, Math.round(uv), X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (rule)', source: 'Broker notes to 30-Sep-2026; GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.aiq, P2b.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

// IGIL report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and moat, latest quarter and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs
// in IGIL.ctx.js / IGIL.mult.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
// As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { F, A, MX, SQ, SA, C, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, Q1, fwdNow, peSepNow, buyBelow, sellAbove } = X;
const P2 = require('./IGIL.part2'), P2b = require('./IGIL.part2b'), P3 = require('./IGIL.part3'), P3b = require('./IGIL.part3b'), P4 = require('./IGIL.part4');
const q = SQ.map(r => r.q), lgdShare = SQ.map(r => Math.round((r.lgd + r.lgdj) / r.rev * 1000) / 10);

const cover = {
  headline: `The diamond trade's referee, priced as the market now prices growth: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}; we start at ${rating}`,
  lead: `IGI grades and certifies diamonds, jewellery and gemstones for a fee per report and owns no stones. It issued ${SA[2].reports} m reports in FY26 (Apr-Mar), earns a ~60% EBITDA margin, holds ~₹800 cr of cash and no debt, and is the leading certifier of laboratory-grown diamonds, which now make up ~${n0(lgdShare.at(-1))}% of revenue. Blackstone owns 76.55% after the Dec-2024 IPO at ₹417. Q1FY27 revenue rose ${Q1.revenueYoY}% and profit ${Q1.patYoY}%; management guides 15% revenue growth (plus ~2 points from the AGL purchase) and 20% EBITDA growth. At ₹${n2(price)} the stock trades at ${n1(fwdNow)}x our FY28E EPS, below its own post-listing median (${n1(MX.HB.med)}x), but consumer and fee-franchise stocks have de-rated as much. Our ${peMult}x target multiple gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The two press-reported broker targets are ₹466 and ₹489.`,
  arguments: [
    { h: 'The business: a toll on the diamond trade', p: `A buyer cannot check a diamond's weight, colour, clarity, cut or origin by eye, so stones trade on a certificate. IGI is one of the few certifiers whose reports the trade accepts worldwide and claims about half of certification in India, which processes 60-70% of the world's diamonds (Annual Report 2025-26). It is paid per report (₹${n0(C.q1fy27.arpRs)} on average in Q1FY27), not by the stone's value.` },
    { h: 'The paradox: cheap lab-grown stones help it', p: `Lab-grown diamonds are deflating in price, which hurts their makers, but each stone still needs a report. IGI's lab-grown revenue (loose + jewellery) rose from ₹${n0(SA[0].lgd + SA[0].lgdj)} cr in CY2024 to ₹${n0(SA[2].lgd + SA[2].lgdj)} cr in FY26. The risk is the fee: IGI cut lab-grown prices ~25% in Apr-May 2024 and its 8-10 largest customers are 40-50% of revenue.` },
    { h: `Earnings: +${n0(X.epsCagrFwd)}% a year to FY29E`, p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E (FY26 ₹${n2(A.eps[X.b])}): revenue +${F.salesGrowth.map(v => n0(v)).join('% / +')}%, margin ${F.ebitdaMargin.map(n1).join('% / ')}%, and growing interest income on the cash. We are above guidance for FY27E but assume no rise in the price per report.` },
    { h: 'Valuation: cheaper than its history, as are its peers', p: `IGI's one-year-forward P/E since six months after listing has a median of ${n1(MX.HB.med)}x. Over the same months the consumer/jewellery set (Titan, Kalyan, DMart, Trent, Metro, Bata, Page) de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% against its own history, giving ${peMult}x. Capital-market franchises (${n1(MX.FCAP.pe)}%) and rating agencies (${n1(MX.FRAT.pe)}%) moved the same way. Every peer set gives ₹${Math.min(...MX.SENS.slice(0, 4).map(r => r.tp))}-${Math.max(...MX.SENS.slice(0, 4).map(r => r.tp))}; only removing the sector move (₹${MX.SENS.at(-1).tp}) makes it a BUY.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['DPS (₹)', 'dps', 'n2']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter of Investor Day targets; watch reports, price per report and the India standalone margin.',
    'Blackstone sell-down: 76.55% held; a block sale adds supply but would widen the free float and index weights.',
    'Lab-grown capacity: growers plan to double their business in three years (management); the risk is another fee cut by large growers.',
    'AGL outside the US (Jaipur collection window first): the test of the coloured-stone growth story.',
    'Use of cash: ~₹800 cr at Mar-2026 and rising; a higher payout, a buyback or more acquisitions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsE = ['CY2023', 'CY2024', 'FY26', ...F.years], epsE = [...A.eps, ...F.eps];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹${n0(SQ[0].rev)} cr to ₹${n0(SQ.at(-1).rev)} cr in eight quarters`, unit: 'Revenue (₹ crore)', x: q, series: [{ name: 'Revenue', values: SQ.map(r => r.rev), fmt: 'num' }], labels: 'all', source: 'Company presentations (calendar quarters re-labelled to April-March years). AGL from 10-Feb-2026.' },
      { type: 'line', title: 'EBITDA margin: 49% to 60-64% as volume grew on a fixed cost base', unit: 'EBITDA margin (%), excl. other income', x: q, series: [{ name: 'EBITDA margin', values: SQ.map(r => Math.round(r.ebitda / r.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: 'Company presentations; Jan-Mar is the seasonally strongest quarter' },
    ] },
    { pair: [
      { type: 'column', title: `Reports issued: ${SQ[0].reports} m to ${SQ.at(-1).reports} m a quarter`, unit: 'Reports (million)', x: q, series: [{ name: 'Reports', values: SQ.map(r => r.reports), fmt: 'n2' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: `Price per report: ₹${n0(SQ[0].arp)} → ₹${n0(SQ[2].arp)} → ₹${n0(SQ.at(-1).arp)}`, unit: '₹ per report (average realised price)', x: q, series: [{ name: 'Average price per report', values: SQ.map(r => r.arp), fmt: 'num' }], labels: 'all', min: 700, max: 1100, source: 'Company presentations. Lab-grown fees cut ~25% in Apr-May 2024; AGL adds ~3% from Q1FY27.' },
    ] },
    { pair: [
      { type: 'stacked', title: `Mix: lab-grown (loose + jewellery) ~${n0(lgdShare.at(-1))}% of revenue`, unit: '₹ crore', x: q, series: [{ name: 'Lab-grown loose', values: SQ.map(r => r.lgd), fmt: 'num' }, { name: 'Natural loose', values: SQ.map(r => r.nd), fmt: 'num' }, { name: 'Natural jewellery', values: SQ.map(r => r.ndj), fmt: 'num' }, { name: 'Lab-grown jewellery', values: SQ.map(r => r.lgdj), fmt: 'num' }, { name: 'Gemstones and other', values: SQ.map(r => r.gem + r.ooi), fmt: 'num', color: '#9a9a9a' }], labels: 'none', source: 'Company presentations; gemstones include other operating income here' },
      { type: 'column', title: `EPS: ₹${n2(epsE[0])} (CY2023) to ₹${n2(F.eps[2])} (FY29E)`, unit: '₹ per share', x: yrsE, series: [{ name: 'EPS', values: epsE, fmt: 'n2' }], labels: 'all', source: 'Company / Screener.in (CY2023 on pre-IPO shares); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(MX.HB.med)}x after the IPO months, now ${n1(MX.chart.at(-1)[1])}x; our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; FY26 actual, GAM FY27E and FY28E EPS' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...ST.map(s => s.broker), `Street median (${ST.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Press reports of broker targets to 30-Sep-2026 (see the street chapter for caveats); GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
  _unused: { peSepNow, buyBelow, sellAbove },
};

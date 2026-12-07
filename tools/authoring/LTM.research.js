// LTM report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry, the AI
// question, tailwind test, segments, deals, people, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in LTM.ctx.js / LTM.ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./LTM.ctx2');
const { V, n0, n1, SA, SQ, QL, Q1, FY26, price, eps, mv, epsSep28, peMult, FA, FW, fwdAdj, rating, ST, medTp, usd, usdGrowth, EPS26ADJ, avgEps, ebitM, OI_BUILD, hedge12m, MERGER, at } = X;
const P2 = require('./LTM.part2'), P3 = require('./LTM.part3'), P4 = require('./LTM.part4');
const gapFy27 = (eps[0] / avgEps('FY27E') - 1) * 100;

const cover = {
  headline: 'Still a share-gainer, now priced like a laggard: hedge losses dent FY27, but 17x Sep-28E earnings is too cheap',
  lead: `LTM (LTIMindtree) is India's sixth-largest IT-services company (FY26 revenue ₹${n0(FY26.revenueCr)} cr / US$${n0(FY26.usdRevenueM)} m; EBIT margin ${FY26.ebitMarginPct}%), 68.5% owned by Larsen & Toubro and formed by the Nov-2022 merger of LTI and Mindtree. It grew ${FY26.usdGrowthPct.toFixed(1)}% in dollars in FY26, faster than TCS, Infosys or Wipro, and booked US$${FY26.orderInflowBn} bn of orders, yet the stock fell 33% in 2026 to ₹${n0(price)} as AI fears hit the sector and Q1FY27 growth slowed to +${Q1.ccQoQPct}% QoQ in constant currency. Our view: growth holds (USD +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E) and margins inch up (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%), but **FY27 earnings barely grow**: the rupee's fall lifts EBIT while ~₹${n0(Math.abs(X.OI_PARTS.fx[0]))} cr of hedge losses come back through other income, a hit the street does not show. Our EPS of ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} is ${n1(Math.abs(gapFy27))}% below consensus for FY27E. The street values LTM on **P/E**; LTM's ${n1(FA.med)}x median forward P/E since the merger, cut by the IT sector's ${Math.abs(FW.pe).toFixed(1)}% de-rating over the same window, gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth: slower, but still ahead of the big four', p: `USD revenue +${FY26.usdGrowthPct.toFixed(1)}% in FY26 and +${Q1.ccYoYPct}% YoY CC in Q1FY27, led by Consumer (+18% YoY) and Technology & Services (+10%) while Financial Services (34% of revenue) shrank 2.5% as its largest clients took AI savings. Order inflow US$1.6-1.7 bn a quarter; large deals doubled in FY26. We model ${usdGrowth.map(g => n1(g)).join(' / ')}% USD growth, below management's Lakshya 2031 path (~13% organic) and close to the street.` },
    { h: 'Margins: recovering from a three-year slide', p: `EBIT margin fell from 17.8% (FY22) to 14.5% (FY25), then rose to 15.4% in FY26 and 15.5% in Q1FY27 (New Horizons +40 bp, the rupee offsetting a ~100 bp wage hike). We model ${ebitM.map(m => n1(m)).join(' / ')}%: up, but still 5-9 points below TCS, Infosys and HCLTech, so LTM has less room to absorb AI price cuts.` },
    { h: 'The hedge book: what the street is missing', p: `LTM books hedge results in other income. Its cash-flow hedge reserve swung to a ₹1,746 cr loss after tax at Mar-26 (~₹${n0(X.hedgePreTax)} cr pre-tax; ~₹${n0(hedge12m)} cr of it on contracts maturing within a year), and Q1FY27 carried a ₹${n0(Q1.fxLossCr)} cr FX loss with the rupee flat. We put FY27E other income at ~₹${n0(OI_BUILD[0].total)} cr vs ₹1,094 cr in FY26; brokers still show ~₹1,000 cr+. So FY27E EPS is only +${n1((eps[0] / EPS26ADJ - 1) * 100)}% on FY26's ₹${n1(EPS26ADJ)} before one-offs; growth resumes in FY28E (+${n1((eps[1] / eps[0] - 1) * 100)}%) as the hedges roll off.` },
    { h: 'Valuation: the sector de-rating alone leaves upside', p: `At ₹${n0(price)} LTM trades at ${n1(price / epsSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E, against ${n1(FA.med)}x median forward P/E since the merger. Applying the peers' ${Math.abs(FW.pe).toFixed(1)}% move gives ${peMult}x. The market has de-rated LTM more (${Math.abs(FW.own.move).toFixed(0)}% below its own median), which would give ${X.SENS[4].m}x (₹${n0(X.SENS[4].v)}); even that is above today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): whether growth is "better than Q1" as guided, and how big the FX line is in other income.',
    'Randstad 360: closing (expected end-Q2 or early Q3FY27), its margin effect and the five-year services contract that comes with it.',
    'Financial Services: a return to growth now that the top-client pass-through is "behind us"; the CBDT ramp in Production.',
    'The rupee: a weaker rupee lifts EBIT but adds hedge losses below it; LTM\'s net exposure is smaller than its EBIT sensitivity suggests.',
    'AI model launches: the February 2026 sell-off (Nifty IT −19.5%) showed how each new agentic-AI release moves IT stocks.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const usdLabels = [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], usdVals = [...SA.map(a => a.usdRevM), ...usd.map(u => Math.round(u.tot))];
const OIQ = [['Q1FY26', 392], ['Q2FY26', 300], ['Q3FY26', -363 + 590], ['Q4FY26', 237 - 62], ['Q1FY27', 255 - 198]]; // Screener net other income, ex exceptional items and the Voicing.AI gain
const sincePe = fwdAdj.filter(x => x[0] >= MERGER);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Constant-currency growth: 4-7% YoY, but Q1FY27 was +0.3% QoQ', unit: 'CC revenue growth, YoY (%)', x: SQ.filter(q => q.ccYoYPct != null).map(q => q.q), series: [{ name: 'CC growth', values: SQ.filter(q => q.ccYoYPct != null).map(q => q.ccYoYPct), fmt: 'pct' }], labels: 'all', source: 'LTM fact sheets' },
      { type: 'column', title: 'US dollar revenue: US$3.5 bn to US$4.8 bn since FY22; ~6-7% a year in our forecasts', unit: 'Revenue (US$ m)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'ends', source: 'LTM fact sheets (FY22 restated combined); GAM estimates FY27-29E (organic)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: from 13.8% to 15.5% in five quarters', unit: 'EBIT margin (%)', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitMarginPct), fmt: 'pct' }], labels: 'all', min: 12, max: 18, source: 'LTM fact sheets' },
      { type: 'column', title: 'Other income is draining away as hedge losses rise', unit: 'Other income net of FX, ex one-offs (₹ crore)', x: OIQ.map(x => x[0]), series: [{ name: 'Other income', values: OIQ.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in quarterly other income; Labour Codes (Q3-Q4FY26) and Voicing.AI gain (Q1FY27) removed; GAM calculation' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 by segment: Consumer and Technology up, Financial Services down', unit: 'Constant-currency growth, Q1FY27 YoY (%)', x: X.SEGS.map(k => X.SN[k]), series: [{ name: 'CC growth', values: X.SEGS.map(k => SQ.at(-1)[k + 'CcYoY']), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 fact sheet' },
      { type: 'column', title: `EPS: ₹${n1(EPS26ADJ)} in FY26 before one-offs; FY27E held back by hedges`, unit: 'EPS (₹; FY23-26 reported)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(price / eps[1])}x now vs ${n1(FA.med)}x median since the merger`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: sincePe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sincePe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: FA.med, text: `Median since Nov-2022: ${n1(FA.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before the FY26 one-off; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker), `Street median (${X.tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (12-29 Jul 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.aiq, P2.tailwind, P2.verticals, P2.deals, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

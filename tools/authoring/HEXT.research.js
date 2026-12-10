// HEXT report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and the AI question,
// tailwind test, verticals and clients, deals and AI, people, moat, latest quarter and guidance, earnings quality, ownership,
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in HEXT.ctx.js / HEXT.mult.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HEXT.ctx');
const { F, V, A, MX, SG, n0, n1, n2, b, price, epsSep28, peMult, mv, usd, usdGrowth, ebitM, OI, rating, ST, medTp, tps, nPos, mosl, Q2, H1, Y25, fwdNow, peSepNow, qcy, Q } = X;
const P2 = require('./HEXT.part2'), P3 = require('./HEXT.part3'), P4 = require('./HEXT.part4');
const gap27 = (F.eps[1] / mosl.eps.CY27E - 1) * 100;

const cover = {
  headline: 'A steady compounder with an AI story the market already pays for: 17x Sep-28E earnings gives {{dcf.tp|inr}}; we start at HOLD',
  lead: `Hexaware is a mid-sized Indian IT-services firm (CY25 revenue US$${n0(Y25.usdRevenueM)} m / ₹${n0(Y25.revenueCr)} cr, ~34,500 people), relisted in Feb-2025 when Carlyle sold ₹8,750 cr of shares (no new money for the company); Carlyle still owns 74.3%, all of it pledged. It has grown dollar revenue 7-8% a year with no debt and a 50-70% payout, and talks a convincing AI game (Tensai, RapidX, Agentverse; 900+ agents in production). But 2026 has gone badly: growth guidance slid from "better than 7.6%" to 6-7% in constant currency, four large ramps slipped, hedge losses turned other income negative and the CEO of 12 years is leaving on 28-Oct-2026. The stock fell from ₹706 (1-Feb) to ₹${n0(price)}. We model US$ growth of ${usdGrowth.map(n1).join(' / ')}% (CY26-28E, below guidance and the street) and EBIT margin of ${ebitM.map(n1).join(' / ')}%, giving EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} (CY27E ${n1(Math.abs(gap27))}% below Motilal Oswal). The street values Hexaware on **P/E**; its own ${n1(MX.HB.med)}x median forward P/E since Aug-2025, cut by the IT sector's ${Math.abs(MX.FW.pe).toFixed(1)}% de-rating over the same window, gives **${peMult}x Sep-28E EPS of ₹${n2(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): HOLD.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth: steady, not special', p: `US$ revenue +7.6% in CY25 and +6.1% YoY in Q2CY26 (+4.4% QoQ, a good quarter after a flat one). Healthcare & Insurance (+18.9% YoY) and Manufacturing & Consumer (+17.9%) are growing; Financial Services, the largest vertical (28.7%), grew 1.4% after a large US government-sponsored-enterprise client cut Hexaware's work by ~40-45%, and Travel shrank 14.5%. We model ${usdGrowth.map(n1).join(' / ')}%: below the 6-7% CC guide for CY26 and below the street for CY27.` },
    { h: 'Margins: guided 13-14%, below where they were', p: `EBIT was 13.3% in Q1CY26 and 13.6% in Q2CY26, against 14.3% for CY25 before one-offs. We model ${ebitM.map(n1).join(' / ')}% for CY26-28E. Below EBIT, hedge losses (~US$8 m in Q2, ~US$8 m more guided for H2) take CY26E other income to −₹${n0(Math.abs(OI[0].total))} cr, so CY26E EPS (₹${n2(F.eps[0])}) grows only ${n1((F.eps[0] / A.eps[b] - 1) * 100)}% on CY25's ₹${n2(A.eps[b])}, which itself included a ₹382 cr earn-out write-back.` },
    { h: 'AI: a real capability, priced in', p: 'Hexaware was early to sell "AI-first" services: its Zero License offer replaces SaaS products with AI-built code, Tensai runs IT operations on a small language model, and it is testing per-outcome ("tokenomics") pricing. The AI Day (21-Aug-2026) was well received (+7.7% intraday). But AI also shrinks the work: the same platforms that win consolidation deals cut the billable hours inside them. Two "strategic AI partner" wins so far are small (US$0.3-2 m).' },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x our CY27E and ${n1(peSepNow)}x Sep-28E EPS. Its own forward P/E since Aug-2025 has a median of ${n1(MX.HB.med)}x; the nine IT peers have de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% over the same window, which gives ${peMult}x. The street's 20-25x CY27E (MOSL, ICICI Securities) assumes a re-rating we do not apply; at those multiples on our EPS the stock is worth ₹550-690.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q3CY26 results (late October 2026): whether the four delayed ramps started, and whether 6-7% CC for CY26 still holds.',
    'The new CEO, Vivek Jetley (from EXL), takes over on 28-Oct-2026: his first guidance for CY27 (due with Q4CY26 results, Feb-2027).',
    'Carlyle\'s exit: any block sale by CA Magnum (74.3%, fully pledged) would add free float but weigh on the price.',
    'Hedge losses: ~US$5 m guided for Q3 and ~US$3 m for Q4; a stronger rupee would cut them, a weaker one adds to EBIT but not below it.',
    'AI pricing: whether per-outcome deals and the Zero License offer turn into large contracts, or stay pilots.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QU = SG.quarterlyUsd, ql = Q.labels.slice(-6).map(qcy), ebq = Q.labels.slice(-6).map((_, j) => { const i = Q.labels.length - 6 + j; return Math.round((Q.ebitda[i] - Q.dep[i]) / Q.sales[i] * 1000) / 10; });
const oiq = [['Q1CY25', 4], ['Q2CY25', 1], ['Q3CY25', 10], ['Q4CY25', -9], ['Q1CY26', -4.7], ['Q2CY26', -50.1]];
const usdLab = ['CY23', 'CY24', 'CY25', 'CY26E', 'CY27E', 'CY28E'], usdVal = [...SG.annualUsd.total, ...usd.map(u => Math.round(u.tot))];
const vk = SG.verticalsNew, epsX = X.fin('eps', 'CY21');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Quarterly US$ revenue: flat for three quarters, then +4.4% in Q2CY26', unit: 'Revenue (US$ m)', x: QU.q, series: [{ name: 'Revenue', values: QU.revenue, fmt: 'n1' }], labels: 'all', source: 'Hexaware presentations; Q1CY25 and Q3CY25 derived (see segments file)' },
      { type: 'column', title: `US$ revenue: US$1,256 m (CY23) to US$${n0(usd[2].tot)} m (CY28E)`, unit: 'Revenue (US$ m)', x: usdLab, series: [{ name: 'US$ revenue', values: usdVal, fmt: 'num' }], labels: 'all', source: 'Hexaware AR CY25; GAM estimates CY26-28E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: one-offs in Q2 and Q4CY25; 13.3-13.6% in 2026', unit: 'EBIT margin (%), revenue less costs and D&A', x: ql, series: [{ name: 'EBIT margin', values: ebq, fmt: 'pct' }], labels: 'all', min: 5, max: 17, source: 'Screener.in quarterly results (consolidated); GAM calculation' },
      { type: 'column', title: 'Other income turned negative on hedge losses', unit: 'Other income excl. earn-out changes and exceptional items (₹ crore)', x: oiq.map(x => x[0]), series: [{ name: 'Other income', values: oiq.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in; earn-out write-backs (Q2CY25 ₹159 cr, Q4CY25 ~₹223 cr, Q1CY26 ₹26 cr) and the Q4CY25 Labour Codes charge removed; GAM' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q2CY26 by vertical: Healthcare and Manufacturing up, Travel and Professional Services down', unit: 'US$ revenue growth, Q2CY26 YoY (%)', x: vk.names, series: [{ name: 'YoY', values: vk.usdYoYPctQ2CY26, fmt: 'pct' }], labels: 'all', source: 'Q2CY26 presentation' },
      { type: 'column', title: `EPS: ₹${n2(A.eps[b])} in CY25 (incl. one-offs); ₹${n2(F.eps[2])} by CY28E`, unit: 'EPS (₹, ₹1 shares)', x: epsX.x, series: [{ name: 'EPS', values: epsX.v, fmt: 'n1' }], labels: 'all', source: 'Screener.in (restated for the 2024 split); GAM estimates CY26-28E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Aug-2025: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(MX.HB.med * 10) / 10, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; GAM CY26-27E EPS' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), `Street median (${tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (31-Jul to 3-Sep-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.aiq, P2.tailwind, P2.verticals, P2.deals, P2.people, P2.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

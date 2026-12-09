// COFORGE report, part B: cover, story in charts, and the merger of part2-4b. Shared inputs in COFORGE.ctx.js /
// COFORGE.ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./COFORGE.ctx2');
const { V, n0, n1, SA, SQ, QL, Q1, FY26, ENCO, price, eps, epsSep28, peMult, F5A, F5, K5, fwdAdj, rating, medTp, usd, usdGrowth, EPS26ADJ, avgEps, ebitM, SG, W5, CONS } = X;
const P2 = require('./COFORGE.part2'), P2B = require('./COFORGE.part2b'), P3 = require('./COFORGE.part3'), P3B = require('./COFORGE.part3b'), P4 = require('./COFORGE.part4'), P4B = require('./COFORGE.part4b');

const cover = {
  headline: 'Best-in-class growth, already in the price: Encora adds scale and debt, and 20.5x Sep-28E earnings leaves no room',
  lead: `Coforge is the fastest-growing Indian IT-services company of size (FY26 revenue ₹${n0(FY26.revenueCr)} cr / US$${n0(FY26.usdRevenueM)} m, +${FY26.usdGrowthPct}% in dollars; Q1FY27 EBITDA ${Q1.ebitdaMarginPct}%), now ~US$2.4 bn a year after buying Encora for 9.38 cr shares and a US$550 m loan. Execution is excellent: a record US$${n0(Q1.executableUsdM)} m executable order book, margins at the top of the tier-2 pack. But at ₹${n0(price)} the stock trades at ${n1(price / eps[1])}x our FY28E EPS while its peers have de-rated by a third; on the house rule (own five-year median ${n1(F5A.med)}x × the sector's ${Math.abs(F5.pe).toFixed(2)}% de-rating = ${peMult}x Sep-28E) our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}). The September exit of the chairman and the NRC chair over a board-evaluation review, and a ~21% seller block that can be sold from October, add risk the price does not discount.`,
  arguments: [
    { h: 'Growth: the best in the sector, but Q1 showed the cost of exits', p: `USD revenue +${FY26.usdGrowthPct}% in FY26 (Cigniti, Sabre ramp) and US$${Q1.usdRevenueM} m in Q1FY27 with two months of Encora. Organic growth was +${Q1.organicCcQoQPct}% QoQ CC (+${Q1.organicCcQoQExExitsPct}% before US$19 m of exits). We model USD growth of ${usdGrowth.map(g => n1(g)).join(' / ')}% (organic ${X.UB.organicGrowthPct.join(' / ')}%), in line with BOBCAPS and ICICI Direct, below the ~15% organic pace management's US$5 bn FY30 ambition needs.` },
    { h: 'Margins: guided up, and Encora helps', p: `FY27 guidance is EBITDA 20.5-21% and consolidated EBIT 15.5%+ after ~₹380 cr a year of Encora amortisation; Encora ran at a 20.3% EBITDA margin in its first two months. Hedge losses (₹${n0(Q1.hedgeLossCr)} cr in Q1, ~US$14 m more due in Q2-Q3) end in Q3. Our Screener-basis EBIT margin: ${ebitM.map(m => n1(m)).join(' / ')}%.` },
    { h: 'Per share, the deals dilute more than they look', p: `FY26 reported EPS was ₹${FY26.epsReported}; before one-offs ₹${n1(EPS26ADJ)}; on today's 44.25 cr shares only ₹${n1(X.EPS26PF)}. Our EPS: ₹${eps.map(e => n1(e)).join(' / ')} for FY27-29E, close to the street (consensus ₹${CONS.epsFY27E} / ${CONS.epsFY28E} for FY27-28E). Interest on the loan (~₹215 cr in FY27E) and amortisation take ~₹13 a share before tax off FY27E.` },
    { h: 'Valuation: the sector de-rated, Coforge did not', p: `Coforge trades only ${Math.abs(F5.own.move).toFixed(1)}% below its own five-year median trailing P/E; the eight peers are ${Math.abs(F5.pe).toFixed(1)}% below theirs. Applying the sector's move to Coforge's own ${n1(F5A.med)}x median gives ${peMult}x our Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}}. EV/EBITDA and DCF cross-checks (₹${n0(X.mv('ev').value)} and ₹${n0(X.mv('dcf').value)}) are lower still. The street median target is ₹${n0(medTp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (October 2026): organic growth after the exits, Encora\'s first full quarter and the hedge loss in FX.',
    'Encora lock-up: half of the sellers\' ~9.4 cr shares can be sold from October 2026 and all from April 2027.',
    'Board reconstitution: a new independent chair and NRC chair after the September resignations; the Advent-linked nominees\' role.',
    'Large deals: the US$230 m+ European award (July 2026) ramps; Sabre renewal and scope.',
    'AI pricing: new agentic coding and testing releases that cut effort on modernisation and quality-engineering work.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const usdLabels = [...SG.usdHistory.map(x => x[0]), 'FY27E', 'FY28E', 'FY29E'], usdVals = [...SG.usdHistory.map(x => x[1]), ...usd.map(u => Math.round(u.tot))];
const fx = fwdAdj;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'US dollar revenue: US$628 m (FY21) to US$1.87 bn (FY26); ~US$2.6 bn in FY27E with Encora', unit: 'Revenue (US$ m)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'ends', source: 'Investor Day (Dec-2025), Q4FY26 fact sheet; GAM estimates FY27-29E incl. Encora' },
      { type: 'column', title: 'Executable order book: US$1.5 bn to US$2.2 bn in a year', unit: 'Next-12-month executable order book (US$ m)', x: QL, series: [{ name: 'Executable book', values: SQ.map(q => q.executable), fmt: 'num' }], labels: 'all', source: 'Coforge fact sheets' },
    ] },
    { pair: [
      { type: 'line', title: 'Reported EBIT margin: 11.8% to 16.0% in four quarters', unit: 'EBIT margin, company basis (%)', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitMarginPct), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'Coforge fact sheets' },
      { type: 'hbar', title: 'Q1FY27 mix: Encora doubled Healthcare & Hi-Tech', unit: 'Share of Q1FY27 revenue (%)', x: Object.values(SG.names), series: [{ name: 'Share', values: Object.keys(SG.names).map(k => SQ.at(-1)[k]), fmt: 'pct' }], labels: 'all', highlight: SG.names.hct, source: 'Q1FY27 fact sheet' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 INR revenue growth YoY: Coforge far ahead (acquisitions included)', unit: 'Revenue growth, Jun-26 quarter YoY (%)', x: X.PEER_SYMS.filter(s => s !== 'TECHM').map(X.shortName), series: [{ name: 'YoY', values: X.PEER_SYMS.filter(s => s !== 'TECHM').map(s => Math.round(X.PG[s].q1yoy * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Coforge', source: 'Screener.in quarterly results (rupee revenue; Coforge includes Cigniti and two months of Encora)' },
      { type: 'column', title: `EPS: ₹${n1(EPS26ADJ)} in FY26 before one-offs (₹${n1(X.EPS26PF)} on post-deal shares)`, unit: 'EPS (₹; FY26 pro forma on 44.25 cr shares)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(price / eps[1])}x FY28E now vs ${n1(F5A.med)}x five-year median`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fx.map(x => x[0]), series: [{ name: 'Forward P/E', values: fx.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: F5A.med, text: `Five-year median: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker), `Street median (${X.tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (28-29 Jul 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.verticals, P2B.deals, P2B.people, P2B.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3B.forecasts, P4.street, P4.valuation, P4B.risks, p.statements, P4B.glossary],
  statementNotes: P4B.statementNotes,
};

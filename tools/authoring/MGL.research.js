// Mahanagar Gas report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, CNG, piped gas, gas sourcing and margins, new businesses, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in MGL.ctx.js; forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MGL.ctx');
const { SG, F, n0, n1, pc, price, mv, MULT, FM, peMove, epsSep, rating, at, fwdWeekly, fwdNow, sepNow, perScm, perScmQ, AS, stMed, cashPs } = X;
const P2 = require('./MGL.part2'), P3 = require('./MGL.part3'), P4 = require('./MGL.part4'), P5 = require('./MGL.part5'), P6 = require('./MGL.part6');
const A5 = SG.annual;
const PX = [...X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d < X.ASOF), [X.ASOF, price]]; // weekly closes + the 30-Sep close

const cover = {
  headline: 'Mumbai\'s gas monopoly at a fair price: volumes grow, the margin is set by Delhi and Doha',
  lead: `Mahanagar Gas sells CNG and piped gas in Mumbai, Thane and Raigad (plus three smaller GAs). Volumes grow 7-9% a year, but EBITDA per scm has fallen from ₹13.5 (FY24) to ₹7.9 (Q1FY27) as cheap Government-allocated gas was cut and the West Asia crisis raised LNG costs; EPS fell from ₹130 to ₹85. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, below the street on margins. The street values city gas on forward P/E (12-13x). The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' ${pc(peMove)}) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule.** Street median ₹${n0(stMed)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A licence in a dense, growing market', p: `Gas sales rose from ${A5[0].mmscmd.toFixed(2)} mmscmd (FY22) to ${A5[4].mmscmd} (FY26) and +7% in Q1FY27 (CNG +9.7%, homes +9.1%). Thane, Raigad and the ex-Unison GAs grow 20-35%; PNG Drive 2.0 brought a record 97,461 home connections in Q1. Management guides 8-9% volume growth.` },
    { h: 'The margin is the problem', p: `EBITDA per scm: ₹13.5 (FY24), ₹${n1(perScm[4].v)} (FY26), ₹${n1(perScmQ[perScmQ.length - 2].v)} (Q4FY26), ₹${n1(perScmQ[perScmQ.length - 1].v)} (Q1FY27). The pool gas was withdrawn in July and Henry Hub cargoes are under force majeure. We assume ₹${AS.build.ebitdaPerScm.join(' / ₹')} for FY27-29E, below management's ₹8-9 "endeavour" and the street's ₹8.0-8.3 for FY27E.` },
    { h: 'Strong balance sheet, rising capex', p: `No borrowings, ~₹${Math.round(cashPs)} a share of liquid funds, a ₹30 dividend (~2.8% yield) and ICRA AAA. Capex rises to ₹1,500-1,800 cr in FY27 to lay pipe while permissions are easy; the cash pile shrinks and modest borrowing is possible. Small diversification bets (battery cells, e-3Ws) have not paid off.` },
    { h: 'Fairly valued on our numbers', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS, close to our ${MULT.base}x. The upside the street sees (median ₹${n0(stMed)}) comes from higher earnings forecasts, not a higher multiple. Two quarters above ₹9 per scm would move us; another APM cut would not.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA per scm after the pool gas was withdrawn.',
    'LNG supply through Hormuz and release of Henry Hub cargoes from force majeure; any return of the gas pool.',
    'Restoration of industrial and commercial gas supply from ~80% to 100%.',
    'APM allocation for CNG in the next revision; CNG price changes.',
    'Pace of home connections under PNG Drive 2.0 and FY27 capex delivery; any first borrowing.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Gas volume: ${A5[0].mmscmd.toFixed(2)} mmscmd in FY22, ~${n1(X.bld[2].mmscmd)} in FY29E`, unit: 'Gas sales (mmscmd)', x: [...A5.map(a => a.fy), ...F.years], series: [{ name: 'Volume', values: [...A5.map(a => a.mmscmd), ...X.bld.map(r => Math.round(r.mmscmd * 100) / 100)], fmt: 'n2' }], labels: 'all', source: 'Annual reports; presentations; GAM estimates FY27-29E. FY24 onwards includes the ex-Unison GAs.' },
      { type: 'column', title: 'EBITDA per scm: ₹13.5 in FY24, falling since', unit: 'EBITDA ÷ volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in; company volumes; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per scm: ₹6.1 in Q4FY26, ₹7.9 in Q1FY27', unit: '₹ per scm', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company presentations (Q1FY26 includes a one-off OMC reversal)' },
      { type: 'column', title: 'EPS: ₹130 in FY24, ₹85 in FY26; a slow recovery', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `The share price: ₹1,947 in Sep-2024, ₹${n0(price)} on 30-Sep-2026`, unit: 'Share price (₹)', x: PX.map(x => x[0]), series: [{ name: 'Price', values: PX.map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly closes; NSE close 30-Sep-2026' },
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Rule multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Trailing P/E at 30-Sep-2026: MGL vs gas peers (ex ATGL)', unit: 'P/E (x)', x: X.PEERS.filter(p => !['GUJENERGY', 'ATGL'].includes(p.symbol)).map(p => X.shortName(p.symbol)), series: [{ name: 'P/E', values: X.PEERS.filter(p => !['GUJENERGY', 'ATGL'].includes(p.symbol)).map(p => p.pe), fmt: 'x' }], labels: 'all', highlight: 'Mahanagar Gas', source: 'Screener.in; NSE close 30-Sep-2026. ATGL (~103x) left off the scale.' },
      { type: 'hbar', title: 'Our target vs the street and the cross-checks', unit: '₹ per share', x: ['GAM target (P/E)', 'Street median', 'DCF', 'EV/EBITDA', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), stMed, Math.round(mv('dcf').value), Math.round(mv('ev').value), price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target (P/E)', source: 'GAM Research; broker notes' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cng, P3.png, P3.margins, P3.newbiz, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
